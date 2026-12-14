// The theme choice the other TheBensage sites share: a `theme` cookie on the main domain.
export type Theme = 'light' | 'system' | 'dark'

export const THEME_COOKIE = 'theme'
// Where the self-hosted server keeps the choice once PWA Kit has stripped the cookies.
export const THEME_HEADER = 'x-theme'
const THEMES: Theme[] = ['light', 'system', 'dark']

export const readTheme = (value: string | undefined | null): Theme =>
    THEMES.includes(value as Theme) ? (value as Theme) : 'system'

export const themeFromCookies = (cookieHeader: string | undefined | null): Theme =>
    readTheme(
        cookieHeader
            ?.split(';')
            .map((part) => part.trim().split('='))
            .find(([name]) => name === THEME_COOKIE)?.[1]
    )

export const themeClass = (theme: Theme) => (theme === 'system' ? undefined : theme)

// The main site's domain, so the choice follows the visitor across subdomains; none locally.
export const preferenceCookieDomain = (siteUrl: string | undefined) => {
    if (!siteUrl) return undefined
    try {
        const host = new URL(siteUrl).hostname
        const local = host === 'localhost' || host.endsWith('.localhost')
        if (local || /^[\d.]+$/.test(host) || host.includes(':') || !host.includes('.')) {
            return undefined
        }
        return host.replace(/^www\./, '')
    } catch {
        return undefined
    }
}

export const saveTheme = (theme: Theme, domain?: string) => {
    const host = location.hostname
    const shared = domain && (host === domain || host.endsWith(`.${domain}`)) ? domain : undefined
    if (shared) document.cookie = `${THEME_COOKIE}=; path=/; max-age=0; samesite=lax`
    document.cookie = `${THEME_COOKIE}=${theme}; path=/; max-age=31536000; samesite=lax${
        shared ? `; domain=${shared}` : ''
    }`
}
