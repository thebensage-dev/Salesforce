/*
 * Adapted from Salesforce's PWA Kit Retail React App template (config/default.js).
 * Copyright (c) 2023, Salesforce, Inc. SPDX-License-Identifier: BSD-3-Clause (LICENSE-SALESFORCE)
 *
 * PWA Kit loads this file at runtime. The IDs are Salesforce's public demo instance and its
 * public SLAS client (pwa-kit-create-app's retail-react-app-demo preset): not secrets.
 */
module.exports = {
    app: {
        mainSiteUrl: (process.env.MAIN_SITE_URL || '').trim().replace(/\/+$/, ''),
        storeLocatorEnabled: false,
        // Checkout mounts Salesforce's one-time-code form, which reads this even with sign-in off.
        login: {tokenLength: 8},
        url: {
            site: 'none',
            locale: 'none',
            showDefaults: false,
            showBasePath: false,
            interpretPlusSignAsSpace: false
        },
        defaultSite: 'RefArch',
        sites: [
            {
                id: 'RefArch',
                l10n: {
                    supportedCurrencies: ['USD'],
                    defaultCurrency: 'USD',
                    defaultLocale: 'en-US',
                    supportedLocales: [{id: 'en-US', preferredCurrency: 'USD'}]
                }
            }
        ],
        commerceAPI: {
            // The only callback the demo client accepts; see overrides/app/server/slas.ts.
            registeredRedirectURI: 'http://localhost:3000/callback',
            proxyPath: '/mobify/proxy/api',
            parameters: {
                clientId: '44cfcf31-d64d-4227-9cce-1d9b0716c321',
                notifyClientId: '',
                organizationId: 'f_ecom_aaia_prd',
                shortCode: 'xfdy2axw',
                siteId: 'RefArch'
            }
        },
        // Sends nothing while Do Not Track is on (the default here).
        einsteinAPI: {
            host: 'https://api.cquotient.com',
            einsteinId: '1ea06c6e-c936-4324-bcf0-fada93f83bb1',
            siteId: 'aaij-MobileFirst',
            isProduction: false
        },
        pages: {
            cart: {groupBonusProductsWithQualifyingProduct: true}
        }
    },
    externals: [],
    pageNotFoundURL: '/page-not-found',
    ssrEnabled: true,
    ssrOnly: ['ssr.js', 'ssr.js.map', 'node_modules/**/*.*'],
    ssrShared: [
        'static/ico/favicon.ico',
        'static/robots.txt',
        '**/*.js',
        '**/*.js.map',
        '**/*.json'
    ],
    ssrParameters: {
        enableHttpOnlySessionCookies: false,
        proxyConfigs: [{host: 'xfdy2axw.api.commercecloud.salesforce.com', path: 'api'}]
    }
}
