// Read at request time, never at build time, so one image works on any domain.
type Env = Record<string, string | undefined>

export const DEFAULT_PORT = 3005

export const port = (env: Env = process.env) => Number(env.PORT) || DEFAULT_PORT

export const siteUrl = (env: Env = process.env) =>
    env.SITE_URL?.trim().replace(/\/+$/, '') || `http://localhost:${port(env)}`
