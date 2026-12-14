// Salesforce's PWA Kit packages ship JavaScript without types: what this app uses of them.
declare module '@salesforce/pwa-kit-runtime/utils/ssr-config' {
    export function getConfig(): {
        app: {
            mainSiteUrl: string
            commerceAPI: {
                proxyPath: string
                registeredRedirectURI: string
                parameters: {
                    clientId: string
                    organizationId: string
                    shortCode: string
                    siteId: string
                }
            }
            einsteinAPI: Record<string, unknown>
            [key: string]: unknown
        }
        [key: string]: unknown
    }
}

declare module '@salesforce/pwa-kit-runtime/ssr/server/express' {
    export function getRuntime(): import('../overrides/app/server/self-hosted').Runtime
}

declare module '@salesforce/pwa-kit-runtime/ssr/server/build-remote-server' {
    export const RemoteServerFactory: Record<string, unknown>
}

declare module '@salesforce/pwa-kit-runtime/utils/ssr-shared' {
    import type {RequestHandler} from 'express'
    export const proxyConfigs: {
        proxyPath: string
        cachingPath: string
        proxy: RequestHandler
        cachingProxy: RequestHandler
    }[]
}

declare module '@salesforce/pwa-kit-runtime/utils/ssr-namespace-paths' {
    export const bundleBasePath: string
    export const proxyBasePath: string
    export const slasPublicProxyPath: string
    export function getEnvBasePath(): string
}

declare module '@salesforce/pwa-kit-runtime/utils/middleware' {
    export const defaultPwaKitSecurityHeaders: import('express').RequestHandler
}

declare module '@salesforce/pwa-kit-react-sdk/ssr/universal/utils' {
    export function getAssetUrl(path: string): string
}

declare module '@salesforce/pwa-kit-react-sdk/ssr/universal/hooks' {
    export function useServerContext(): {
        req?: import('express').Request
        res?: import('express').Response
    }
    export function useCorrelationId(): {correlationId: string}
}

declare module '@salesforce/pwa-kit-react-sdk/utils/url' {
    export function getAppOrigin(): string
}

// The UI kit is Chakra UI re-exported.
declare module '@salesforce/retail-react-app/app/components/shared/ui' {
    export * from '@chakra-ui/react'
}

// Everything else used from the Retail React App and PWA Kit is typed loosely.
declare module '@salesforce/retail-react-app/*'
declare module '@salesforce/pwa-kit-runtime/*'
declare module '@salesforce/pwa-kit-react-sdk/*'
declare module '@loadable/component'
declare module '*.svg'

declare module 'react-router-dom' {
    export function useLocation(): {pathname: string; search: string}
    export function useParams<T extends Record<string, string>>(): T
}

declare module 'react-helmet' {
    import type {ComponentType, ReactNode} from 'react'
    const Helmet: ComponentType<{htmlAttributes?: Record<string, string>; children?: ReactNode}>
    export default Helmet
}
