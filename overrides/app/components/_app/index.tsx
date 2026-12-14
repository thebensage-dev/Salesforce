/*
 * Adapted from Salesforce's PWA Kit Retail React App template (app/components/_app/index.jsx).
 * Copyright (c) 2021, Salesforce, Inc. SPDX-License-Identifier: BSD-3-Clause (LICENSE-SALESFORCE)
 */
import React, {useEffect, useState} from 'react'
import Helmet from 'react-helmet'
import {IntlProvider} from 'react-intl'
import {SkipNavContent, SkipNavLink} from '@chakra-ui/skip-nav'
import {useShopperBasketsMutation, useUsid} from '@salesforce/commerce-sdk-react'
import {PageDesignerProvider} from '@salesforce/commerce-sdk-react/page-designer'
import {getAssetUrl} from '@salesforce/pwa-kit-react-sdk/ssr/universal/utils'
import {useServerContext} from '@salesforce/pwa-kit-react-sdk/ssr/universal/hooks'
import {getConfig} from '@salesforce/pwa-kit-runtime/utils/ssr-config'
import {Box} from '@salesforce/retail-react-app/app/components/shared/ui'
import {CurrencyProvider} from '@salesforce/retail-react-app/app/contexts'
import Seo from '@salesforce/retail-react-app/app/components/seo'
import ScrollToTop from '@salesforce/retail-react-app/app/components/scroll-to-top'
import {AddToCartModalProvider} from '@salesforce/retail-react-app/app/hooks/use-add-to-cart-modal'
import {BonusProductSelectionModalProvider} from '@salesforce/retail-react-app/app/hooks/use-bonus-product-selection-modal'
import {useCurrentBasket} from '@salesforce/retail-react-app/app/hooks/use-current-basket'
import useMultiSite from '@salesforce/retail-react-app/app/hooks/use-multi-site'
// The store has one locale (config/default.js), so its messages are bundled.
import messages from '@salesforce/retail-react-app/app/static/translations/compiled/en-US.json'
import {initializeRegistry} from '@salesforce/retail-react-app/app/page-designer/registry'
import {DEFAULT_LOCALE, THEME_COLOR} from '@salesforce/retail-react-app/app/constants'
import {DEFAULT_SITE_TITLE} from '../../constants'
import SiteHeader from '../site-header'
import {ThemeContext} from '../theme-toggle'
import {
    preferenceCookieDomain,
    readTheme,
    saveTheme,
    THEME_HEADER,
    themeClass,
    themeFromCookies,
    type Theme
} from '../../theme/mode'
import Footer from '../footer'

initializeRegistry()

// Salesforce's shell plus its login modal, store locator, Page Designer header, shopper agent
// and tracking hooks; this one keeps only what a guest shopper needs.
const App = ({children}: {children?: React.ReactNode}) => {
    const {req} = useServerContext()
    const [theme, setTheme] = useState<Theme>(() =>
        typeof document === 'undefined'
            ? readTheme(req?.get(THEME_HEADER) ?? themeFromCookies(req?.headers.cookie))
            : themeFromCookies(document.cookie)
    )
    const chooseTheme = (next: Theme) => {
        saveTheme(next, preferenceCookieDomain(getConfig().app.mainSiteUrl))
        setTheme(next)
    }
    const {usid} = useUsid()
    const {site, locale} = useMultiSite()
    const currency = locale.preferredCurrency || site.l10n.defaultCurrency

    const {data: basket} = useCurrentBasket()
    const updateBasket = useShopperBasketsMutation('updateBasket')
    useEffect(() => {
        if (basket?.currency && basket.currency !== currency) {
            updateBasket.mutate({parameters: {basketId: basket.basketId}, body: {currency}})
        }
    }, [basket?.currency])

    return (
        <IntlProvider
            locale={DEFAULT_LOCALE}
            messages={messages}
            defaultLocale={DEFAULT_LOCALE}
            onError={() => {}}
        >
            <ThemeContext.Provider value={{theme, setTheme: chooseTheme}}>
                <CurrencyProvider currency={currency}>
                    <Helmet htmlAttributes={{class: themeClass(theme) ?? ''}} />
                    <Seo>
                        <meta name="theme-color" content={THEME_COLOR} />
                        <meta name="apple-mobile-web-app-title" content={DEFAULT_SITE_TITLE} />
                        <link
                            rel="apple-touch-icon"
                            href={getAssetUrl('static/img/global/apple-touch-icon.png')}
                        />
                        <link rel="manifest" href={getAssetUrl('static/manifest.json')} />
                    </Seo>
                    <ScrollToTop />
                    <Box id="app" display="flex" flexDirection="column" flex={1}>
                        <SkipNavLink zIndex="skipLink">Skip to content</SkipNavLink>
                        <SiteHeader />
                        <AddToCartModalProvider>
                            <BonusProductSelectionModalProvider>
                                <SkipNavContent
                                    style={{display: 'flex', flexDirection: 'column', flex: 1}}
                                >
                                    <Box
                                        as="main"
                                        id="app-main"
                                        display="flex"
                                        flexDirection="column"
                                        flex="1"
                                    >
                                        <PageDesignerProvider
                                            clientId="pwa-kit-client"
                                            targetOrigin="*"
                                            usid={usid}
                                        >
                                            {children}
                                        </PageDesignerProvider>
                                    </Box>
                                </SkipNavContent>
                                <Footer />
                            </BonusProductSelectionModalProvider>
                        </AddToCartModalProvider>
                    </Box>
                </CurrencyProvider>
            </ThemeContext.Provider>
        </IntlProvider>
    )
}

export default App
