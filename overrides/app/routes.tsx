/*
 * Adapted from Salesforce's PWA Kit Retail React App template (app/routes.jsx).
 * Copyright (c) 2023, Salesforce, Inc. SPDX-License-Identifier: BSD-3-Clause (LICENSE-SALESFORCE)
 */
import loadable from '@loadable/component'
import {getConfig} from '@salesforce/pwa-kit-runtime/utils/ssr-config'
import {configureRoutes} from '@salesforce/retail-react-app/app/utils/routes-utils'
import {routes as baseRoutes} from '@salesforce/retail-react-app/app/routes'

// Salesforce imports these pages by relative paths, which no override can replace.
const Home = loadable(() => import('./pages/home'))
const Confirmation = loadable(() => import('./pages/confirmation'))
const PageNotFound = loadable(() => import('@salesforce/retail-react-app/app/pages/page-not-found'))

const PAGES: Record<string, unknown> = {'/': Home, '/checkout/confirmation/:orderNo': Confirmation}

// A guest-only store: no sign-in, accounts, wishlist, store locator or order lookup.
const KEEP = [
    '/',
    '/cart',
    '/checkout',
    '/checkout/confirmation/:orderNo',
    '/product/:productId',
    '/search',
    '/category/:categoryId'
]

const routes = baseRoutes
    .filter((route: {path: string}) => KEEP.includes(route.path))
    .map((route: {path: string}) =>
        PAGES[route.path] ? {...route, component: PAGES[route.path]} : route
    )

export default () => [
    ...configureRoutes(routes, getConfig(), {fuzzyPathMatching: true}),
    {path: '*', component: PageNotFound}
]
