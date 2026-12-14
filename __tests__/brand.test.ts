import palette from '../overrides/app/theme/palette.json'
import {brandColors, cssVariables, mix, scale} from '../overrides/app/theme/brand'
import {siblingSite} from '../overrides/app/components/footer'
import {preferenceCookieDomain, themeClass, themeFromCookies} from '../overrides/app/theme/mode'

describe('brand', () => {
    test('mixes colours', () => {
        expect(mix('#000000', '#ffffff', 0.5)).toBe('#808080')
        expect(mix('#2f6ae0', '#ffffff', 0)).toBe('#2f6ae0')
        expect(() => mix('red', '#ffffff', 0.5)).toThrow()
    })

    test('builds a 50-900 scale around the action colour', () => {
        const blue = scale('#2f6ae0', '#2557c0')
        expect(Object.keys(blue)).toHaveLength(10)
        expect(blue[600]).toBe('#2f6ae0')
        expect(blue[700]).toBe('#2557c0')
        Object.values(blue).forEach((value) => expect(value).toMatch(/^#[0-9a-f]{6}$/))
    })

    test('gives every palette colour a light and a dark CSS variable', () => {
        const {light, dark} = cssVariables(palette)
        expect(light['--background']).toBe(palette.groups.Neutrals.background.light)
        expect(dark['--background']).toBe(palette.groups.Neutrals.background.dark)
        expect(light['--gray-50']).toBe(light['--background'])
        expect(dark['--gray-900']).toBe(dark['--foreground'])
        expect(Object.keys(dark)).toEqual(Object.keys(light))
    })

    test("points Salesforce's colours at the variables", () => {
        const colors = brandColors(palette)
        expect(colors.white).toBe('var(--surface)')
        expect(colors.gray[600]).toBe('var(--gray-600)')
        expect(colors.brand['primary-ink']).toBe('var(--primary-ink)')
        expect(colors.blue[600]).toBe(palette.groups.Brand.primary.light)
    })
})

describe('footer', () => {
    test("finds the other sites on the main site's subdomains", () => {
        expect(siblingSite('https://example.com', 'shopify')).toBe('https://shopify.example.com')
        expect(siblingSite('http://localhost:8080', 'shopify')).toBe(
            'http://shopify.localhost:8080'
        )
    })
})

describe('theme mode', () => {
    test('reads the shared theme cookie, defaulting to the system setting', () => {
        expect(themeFromCookies('usid=1; theme=dark; cc-at=x')).toBe('dark')
        expect(themeFromCookies('theme=light')).toBe('light')
        expect(themeFromCookies('theme=purple')).toBe('system')
        expect(themeFromCookies(undefined)).toBe('system')
        expect(themeClass('system')).toBeUndefined()
        expect(themeClass('dark')).toBe('dark')
    })

    test("shares the choice on the main site's domain, never on local hosts", () => {
        expect(preferenceCookieDomain('https://www.example.com')).toBe('example.com')
        expect(preferenceCookieDomain('https://example.com/')).toBe('example.com')
        expect(preferenceCookieDomain('http://localhost:8080')).toBeUndefined()
        expect(preferenceCookieDomain('http://127.0.0.1:3000')).toBeUndefined()
        expect(preferenceCookieDomain('')).toBeUndefined()
    })
})
