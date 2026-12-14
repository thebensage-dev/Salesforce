/**
 * @jest-environment node
 */
import {DEFAULT_PORT, port, siteUrl} from '../overrides/app/server/env'
import {commerceHealth} from '../overrides/app/server/health'
import {
    contentSecurityPolicy,
    contentSecurityPolicyHeader,
    strictTransportSecurity
} from '../overrides/app/server/security'
import {isLocalOrigin, rewriteSlasLocation, slasRedirectURI} from '../overrides/app/server/slas'
import type {RequestHandler, Response} from 'express'

const REGISTERED = 'http://localhost:3000/callback'
const SITE = 'https://salesforce.example.com'

describe('slas', () => {
    test('treats only this machine as local', () => {
        expect(isLocalOrigin('http://localhost:3005')).toBe(true)
        expect(isLocalOrigin('http://127.0.0.1:3000')).toBe(true)
        expect(isLocalOrigin('http://salesforce.localhost:8080')).toBe(false)
        expect(isLocalOrigin(SITE)).toBe(false)
        expect(isLocalOrigin('not a url')).toBe(false)
    })

    test('uses its own callback on localhost and the registered one elsewhere', () => {
        expect(slasRedirectURI('http://localhost:3005', REGISTERED)).toBe(
            'http://localhost:3005/callback'
        )
        expect(slasRedirectURI(SITE, REGISTERED)).toBe(REGISTERED)
        expect(slasRedirectURI(SITE, '')).toBe(`${SITE}/callback`)
    })

    test("points SLAS's redirect at the site, keeping its query", () => {
        expect(rewriteSlasLocation(`${REGISTERED}?usid=u1&code=c1`, REGISTERED, SITE)).toBe(
            `${SITE}/callback?usid=u1&code=c1`
        )
    })

    test('leaves other locations alone', () => {
        expect(rewriteSlasLocation('https://elsewhere.test/x', REGISTERED, SITE)).toBe(
            'https://elsewhere.test/x'
        )
        expect(rewriteSlasLocation(`${REGISTERED}s/evil`, REGISTERED, SITE)).toBe(
            `${REGISTERED}s/evil`
        )
        expect(rewriteSlasLocation(undefined, REGISTERED, SITE)).toBeUndefined()
        expect(
            rewriteSlasLocation(`${REGISTERED}?code=c`, REGISTERED, 'http://localhost:3000')
        ).toBe(`${REGISTERED}?code=c`)
    })
})

describe('env', () => {
    test('reads settings with defaults', () => {
        expect(port({})).toBe(DEFAULT_PORT)
        expect(port({PORT: '3000'})).toBe(3000)
        expect(siteUrl({PORT: '3000'})).toBe('http://localhost:3000')
        expect(siteUrl({SITE_URL: ` ${SITE}/ `})).toBe(SITE)
    })
})

describe('security', () => {
    const run = (middleware: RequestHandler) => {
        const headers: Record<string, unknown> = {}
        const res = {setHeader: (name: string, value: unknown) => (headers[name] = value)}
        const next = jest.fn()
        middleware({} as never, res as unknown as Response, next)
        expect(next).toHaveBeenCalled()
        return headers
    }

    test('locks the policy down and only allows websockets in development', () => {
        const policy = contentSecurityPolicy()
        expect(policy).toContain("default-src 'self'")
        expect(policy).toContain("object-src 'none'")
        expect(policy).toContain("form-action 'self'")
        expect(policy).not.toContain('unsafe-eval')
        expect(policy).not.toContain('ws:')
        expect(contentSecurityPolicy({dev: true})).toContain('ws:')
    })

    test('sets the policy on each response', () => {
        expect(run(contentSecurityPolicyHeader(() => false))['Content-Security-Policy']).toBe(
            contentSecurityPolicy()
        )
    })

    test('sends HSTS only over https', () => {
        expect(run(strictTransportSecurity(() => true))['Strict-Transport-Security']).toMatch(
            /max-age=\d+/
        )
        expect(run(strictTransportSecurity(() => false))).toEqual({})
    })
})

describe('health', () => {
    const params = {shortCode: 'abc', organizationId: 'f_ecom_x'}
    const reply = (value: Partial<globalThis.Response> | Error) =>
        jest.fn(() =>
            value instanceof Error ? Promise.reject(value) : Promise.resolve(value)
        ) as unknown as typeof fetch

    test('asks the Commerce API for its public keys', async () => {
        const fetchImpl = reply({ok: true})
        expect(await commerceHealth(params, fetchImpl)).toBe(true)
        expect(fetchImpl).toHaveBeenCalledWith(
            'https://abc.api.commercecloud.salesforce.com/shopper/auth/v1/organizations/f_ecom_x/oauth2/jwks',
            expect.anything()
        )
    })

    test('reports errors and failed requests as down', async () => {
        expect(await commerceHealth(params, reply({ok: false}))).toBe(false)
        expect(await commerceHealth(params, reply(new Error('offline')))).toBe(false)
    })
})
