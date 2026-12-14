/*
 * Adapted from Salesforce's PWA Kit Retail React App template (app/components/_app-config).
 * Copyright (c) 2021, Salesforce, Inc. SPDX-License-Identifier: BSD-3-Clause (LICENSE-SALESFORCE)
 */
import React from 'react'
import 'focus-visible/dist/focus-visible'
import {ChakraProvider, Flex} from '@salesforce/retail-react-app/app/components/shared/ui'
import {MultiSiteProvider, StoreLocatorProvider} from '@salesforce/retail-react-app/app/contexts'
import {
    resolveSiteFromUrl,
    resolveLocaleFromUrl
} from '@salesforce/retail-react-app/app/utils/site-utils'
import {createUrlTemplate} from '@salesforce/retail-react-app/app/utils/url'
import {generateSfdcUserAgent} from '@salesforce/retail-react-app/app/utils/sfdc-user-agent-utils'
import {
    DEFAULT_DNT_STATE,
    STORE_LOCATOR_RADIUS,
    STORE_LOCATOR_RADIUS_UNIT,
    STORE_LOCATOR_DEFAULT_COUNTRY,
    STORE_LOCATOR_DEFAULT_COUNTRY_CODE,
    STORE_LOCATOR_DEFAULT_POSTAL_CODE,
    STORE_LOCATOR_DEFAULT_PAGE_SIZE,
    STORE_LOCATOR_SUPPORTED_COUNTRIES
} from '@salesforce/retail-react-app/app/constants'
import {getConfig} from '@salesforce/pwa-kit-runtime/utils/ssr-config'
import {
    getEnvBasePath,
    slasPublicProxyPath
} from '@salesforce/pwa-kit-runtime/utils/ssr-namespace-paths'
import createLogger from '@salesforce/pwa-kit-runtime/utils/logger-factory'
import {CommerceApiProvider} from '@salesforce/commerce-sdk-react'
import {withReactQuery} from '@salesforce/pwa-kit-react-sdk/ssr/universal/components/with-react-query'
import {useCorrelationId} from '@salesforce/pwa-kit-react-sdk/ssr/universal/hooks'
import {getAppOrigin} from '@salesforce/pwa-kit-react-sdk/utils/url'
// Relative: from overrides/, the package path gives Salesforce's theme, not this one.
import theme from '../../theme'
import GlobalStyles from '../../theme/global-styles'
import DemoBanner from '../demo-banner'
import {slasRedirectURI} from '../../server/slas'

type AppConfig = ReturnType<typeof getConfig>['app']
type Locals = {
    originalUrl?: string
    site?: {id: string; alias?: string}
    locale?: {id: string; preferredCurrency: string}
    buildUrl?: unknown
    appConfig?: AppConfig
}

const sfdcUserAgent = generateSfdcUserAgent()

const storeLocatorConfig = {
    radius: STORE_LOCATOR_RADIUS,
    radiusUnit: STORE_LOCATOR_RADIUS_UNIT,
    defaultCountry: STORE_LOCATOR_DEFAULT_COUNTRY,
    defaultCountryCode: STORE_LOCATOR_DEFAULT_COUNTRY_CODE,
    defaultPostalCode: STORE_LOCATOR_DEFAULT_POSTAL_CODE,
    defaultPageSize: STORE_LOCATOR_DEFAULT_PAGE_SIZE,
    supportedCountries: STORE_LOCATOR_SUPPORTED_COUNTRIES
}

const AppConfig = ({children, locals = {}}: {children?: React.ReactNode; locals?: Locals}) => {
    const {correlationId} = useCorrelationId()
    // restore() has set them before the first render.
    const {site, locale} = locals as Required<Locals>
    const appConfig = locals.appConfig ?? getConfig().app
    const {commerceAPI} = appConfig
    const appOrigin = getAppOrigin()
    const base = `${appOrigin}${getEnvBasePath()}`
    // Server-side renders reach the API proxy on this container directly (server.mts sets it).
    const proxyOrigin = (typeof window === 'undefined' && process.env.SSR_PROXY_ORIGIN) || appOrigin

    return (
        <CommerceApiProvider
            shortCode={commerceAPI.parameters.shortCode}
            clientId={commerceAPI.parameters.clientId}
            organizationId={commerceAPI.parameters.organizationId}
            siteId={site.id}
            locale={locale.id}
            currency={locale.preferredCurrency}
            redirectURI={slasRedirectURI(base, commerceAPI.registeredRedirectURI)}
            proxy={`${proxyOrigin}${getEnvBasePath()}${commerceAPI.proxyPath}`}
            headers={{
                'correlation-id': correlationId,
                sfdc_user_agent: sfdcUserAgent,
                'x-site-id': site.id
            }}
            defaultDnt={DEFAULT_DNT_STATE}
            logger={createLogger({packageName: 'commerce-sdk-react'})}
            publicClientProxyEndpoint={`${base}${slasPublicProxyPath}`}
            enableHttpOnlySessionCookies={false}
        >
            <MultiSiteProvider site={site} locale={locale} buildUrl={locals.buildUrl}>
                <StoreLocatorProvider config={storeLocatorConfig}>
                    <ChakraProvider theme={theme}>
                        <GlobalStyles />
                        {/* The page wrapper is a flex row: this column keeps the banner on top. */}
                        <Flex direction="column" flex="1" minWidth={0}>
                            <DemoBanner />
                            {children}
                        </Flex>
                    </ChakraProvider>
                </StoreLocatorProvider>
            </MultiSiteProvider>
        </CommerceApiProvider>
    )
}

AppConfig.restore = (locals: Locals = {}) => {
    const path =
        typeof window === 'undefined'
            ? locals.originalUrl
            : `${window.location.pathname}${window.location.search}`
    const site = resolveSiteFromUrl(path)
    const locale = resolveLocaleFromUrl(path)
    const {app: appConfig} = getConfig()
    appConfig.commerceAPI.parameters.siteId = site.id
    locals.buildUrl = createUrlTemplate(appConfig, site.alias || site.id, locale.id)
    locals.site = site
    locals.locale = locale
    locals.appConfig = appConfig
}

AppConfig.freeze = () => undefined

AppConfig.extraGetPropsArgs = (locals: Locals = {}) => ({
    buildUrl: locals.buildUrl,
    site: locals.site,
    locale: locals.locale
})

const isServerSide = typeof window === 'undefined'

export default withReactQuery(AppConfig, {
    queryClientConfig: {
        defaultOptions: {
            queries: {
                retry: false,
                refetchOnWindowFocus: false,
                staleTime: 10 * 1000,
                ...(isServerSide ? {retryOnMount: false} : {})
            },
            mutations: {retry: false}
        }
    }
})
