/*
 * PWA Kit's RemoteServerFactory, made for Salesforce's Managed Runtime (Lambda behind a CDN),
 * with the CDN's jobs done in Express so the app runs as a plain Node server.
 */
import path from 'path'
import {randomUUID} from 'crypto'
import express, {type Express, type RequestHandler} from 'express'
import compression from 'compression'
import {RemoteServerFactory} from '@salesforce/pwa-kit-runtime/ssr/server/build-remote-server'
import {proxyConfigs} from '@salesforce/pwa-kit-runtime/utils/ssr-shared'
import {bundleBasePath, proxyBasePath} from '@salesforce/pwa-kit-runtime/utils/ssr-namespace-paths'
import {rewriteSlasLocation} from './slas'
import {THEME_HEADER, themeFromCookies} from '../theme/mode'

export const keepThemeChoice: RequestHandler = (req, res, next) => {
    req.headers[THEME_HEADER] = themeFromCookies(req.headers.cookie)
    res.vary('Cookie')
    next()
}

export const SERVER_ONLY =
    /^\/(ssr|server-renderer)\.js(\.map|\.LICENSE\.txt)?$|^\/(config|package\.json)/

export const slasRedirectRewrite =
    (registered: string, siteUrl: () => string): RequestHandler =>
    (req, res, next) => {
        const setHeader = res.setHeader.bind(res)
        res.setHeader = (name: string, value: number | string | readonly string[]) =>
            setHeader(
                name,
                name.toLowerCase() === 'location'
                    ? rewriteSlasLocation(value, registered, siteUrl())
                    : value
            )
        next()
    }

export const createSelfHostedRuntime = ({
    siteUrl,
    registeredRedirectURI
}: {
    siteUrl: () => string
    registeredRedirectURI: string
}) => {
    const factory: Record<string, unknown> = {
        ...RemoteServerFactory,

        _getProtocol() {
            return new URL(siteUrl()).protocol.replace(':', '')
        },

        _setRequestId(app: Express) {
            app.use((req, res, next) => {
                res.locals.requestId = randomUUID()
                next()
            })
        },

        _setCompression(app: Express) {
            app.use(compression())
        },

        _setupProxying(app: Express) {
            // PWA Kit strips page requests' cookies next; keep the theme choice for the render.
            app.use(keepThemeChoice)
            app.use(
                `${proxyBasePath}/api/shopper/auth`,
                slasRedirectRewrite(registeredRedirectURI, siteUrl)
            )
            for (const config of proxyConfigs) {
                app.use(config.proxyPath, config.proxy)
                app.use(config.cachingPath, config.cachingProxy)
            }
        },

        _addStaticAssetServing(app: Express) {
            app.use(
                `${bundleBasePath}/development`,
                (req, res, next) => (SERVER_ONLY.test(req.path) ? res.sendStatus(404) : next()),
                express.static(path.resolve(process.cwd(), 'build'), {
                    index: false,
                    dotfiles: 'deny',
                    maxAge: 0
                })
            )
        },

        _createHandler(app: Express) {
            return {handler: undefined, server: null, app}
        }
    }

    // As getRuntime() does: the methods are also used as bare middleware.
    for (const [key, value] of Object.entries(factory)) {
        if (typeof value === 'function') factory[key] = value.bind(factory)
    }
    return factory as unknown as Runtime
}

export type Runtime = {
    createHandler: (
        options: Record<string, unknown>,
        setup: (app: Express) => void
    ) => {handler: unknown; app: Express}
    serveStaticFile: (file: string) => RequestHandler
    render: RequestHandler
}
