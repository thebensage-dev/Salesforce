/*
 * Salesforce's public demo SLAS client only accepts http://localhost login callbacks. Off
 * localhost the app sends the registered callback and the server rewrites SLAS's redirect to
 * <SITE_URL>/callback; the token request then repeats the registered URI, as SLAS requires.
 */
const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]'])

export const isLocalOrigin = (origin: string) => {
    try {
        return LOCAL_HOSTS.has(new URL(origin).hostname)
    } catch {
        return false
    }
}

export const slasRedirectURI = (appOrigin: string, registered?: string) =>
    isLocalOrigin(appOrigin) || !registered ? `${appOrigin}/callback` : registered

export const rewriteSlasLocation = <T>(location: T, registered?: string, siteUrl?: string) => {
    if (typeof location !== 'string' || !registered || !siteUrl) return location
    if (isLocalOrigin(siteUrl)) return location
    const rest = location.slice(registered.length)
    if (!location.startsWith(registered) || (rest && !/^[?#]/.test(rest))) return location
    return `${siteUrl}/callback${rest}`
}
