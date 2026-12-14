// The Docker image's entry point: serves the built app (build/ssr.js) as a plain Node server.
import {createRequire} from 'node:module'
import type {Express} from 'express'

const port = Number(process.env.PORT) || 3005
const host = process.env.HOSTNAME || '0.0.0.0'
const siteUrl = process.env.SITE_URL?.trim().replace(/\/+$/, '') || `http://localhost:${port}`

process.env.SELF_HOSTED = 'true'
process.env.NODE_ENV ||= 'production'
process.env.EXTERNAL_DOMAIN_NAME = new URL(siteUrl).host
process.env.SSR_PROXY_ORIGIN = `http://127.0.0.1:${port}`

const {app} = createRequire(import.meta.url)('./build/ssr.js') as {app: Express}

const server = app.listen(port, host, () =>
    console.log(`Listening on ${host}:${port} as ${siteUrl}`)
)

for (const signal of ['SIGTERM', 'SIGINT'] as const) {
    process.on(signal, () => server.close(() => process.exit(0)))
}
