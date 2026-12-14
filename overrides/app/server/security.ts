import type {RequestHandler} from 'express'

// PWA Kit's defaultPwaKitSecurityHeaders merges what its runtime needs into this policy.
export const contentSecurityPolicy = ({dev = false} = {}) =>
    [
        "default-src 'self'",
        "script-src 'self'",
        "style-src 'self' 'unsafe-inline'",
        "img-src 'self' data: blob: *.commercecloud.salesforce.com *.demandware.net",
        "font-src 'self'",
        `connect-src 'self'${dev ? ' ws: wss:' : ''}`,
        "frame-src 'self'",
        "worker-src 'none'",
        "manifest-src 'self'",
        "form-action 'self'",
        "frame-ancestors 'self'",
        "base-uri 'self'",
        "object-src 'none'"
    ].join('; ')

export const contentSecurityPolicyHeader =
    (isDev: () => boolean): RequestHandler =>
    (req, res, next) => {
        res.setHeader('Content-Security-Policy', contentSecurityPolicy({dev: isDev()}))
        next()
    }

export const strictTransportSecurity =
    (isHttps: () => boolean): RequestHandler =>
    (req, res, next) => {
        if (isHttps()) {
            res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains')
        }
        next()
    }
