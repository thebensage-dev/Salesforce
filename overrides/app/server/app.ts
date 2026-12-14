/*
 * Adapted from Salesforce's PWA Kit Retail React App template (app/ssr.js).
 * Copyright (c) 2023, Salesforce, Inc. SPDX-License-Identifier: BSD-3-Clause (LICENSE-SALESFORCE)
 */
import path from 'path'
import express from 'express'
import helmet from 'helmet'
import {getRuntime} from '@salesforce/pwa-kit-runtime/ssr/server/express'
import {defaultPwaKitSecurityHeaders} from '@salesforce/pwa-kit-runtime/utils/middleware'
import {getConfig} from '@salesforce/pwa-kit-runtime/utils/ssr-config'
import {createSelfHostedRuntime, type Runtime} from './self-hosted'
import {port, siteUrl} from './env'
import {contentSecurityPolicyHeader, strictTransportSecurity} from './security'
import {commerceHealth} from './health'

const config = getConfig()
const {commerceAPI} = config.app

// server.mts (npm start and the Docker image) sets SELF_HOSTED; npm run dev uses PWA Kit's dev server.
const runtime: Runtime =
    process.env.SELF_HOSTED === 'true'
        ? createSelfHostedRuntime({
              siteUrl,
              registeredRedirectURI: commerceAPI.registeredRedirectURI
          })
        : getRuntime()

const options = {
    buildDir: path.resolve(process.cwd(), 'build'),
    defaultCacheTimeSeconds: 600,
    mobify: config,
    port: port(),
    protocol: 'http',
    useSLASPrivateClient: false,
    encodeNonAsciiHttpHeaders: true,
    // Development only: lets the theme cookie reach the render (production: keepThemeChoice).
    localAllowCookies: true
}

export const {handler, app} = runtime.createHandler(options, (app) => {
    app.use(express.json())
    app.use(express.urlencoded({extended: true}))
    // HSTS goes first: PWA Kit's headers middleware drops it outside Managed Runtime.
    app.use(strictTransportSecurity(() => siteUrl().startsWith('https:')))
    app.use(defaultPwaKitSecurityHeaders)
    app.use(contentSecurityPolicyHeader(() => process.env.NODE_ENV !== 'production'))
    app.use(helmet({contentSecurityPolicy: false, hsts: false}))

    app.get('/health/live', (req, res) => {
        res.set('Cache-Control', 'no-store').json({status: 'ok'})
    })
    app.get('/health', (req, res, next) => {
        commerceHealth(commerceAPI.parameters)
            .then((ok) => {
                res.set('Cache-Control', 'no-store')
                    .status(ok ? 200 : 503)
                    .json(
                        ok
                            ? {status: 'ok', commerce: 'ok'}
                            : {status: 'degraded', commerce: 'unreachable'}
                    )
            })
            .catch(next)
    })

    // The guest session's redirect lands here; the SDK reads the code from the URL.
    app.get('/callback', (req, res) => {
        res.set('Cache-Control', 'no-store').send()
    })

    app.get('/robots.txt', runtime.serveStaticFile('static/robots.txt'))
    app.get('/favicon.ico', runtime.serveStaticFile('static/ico/favicon.ico'))
    app.get('*', runtime.render)
})
