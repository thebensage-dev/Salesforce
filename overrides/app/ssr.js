// PWA Kit's build entry point (it must be ssr.js): the server is in ./server/app.ts.
import {handler, app} from './server/app'

export const get = handler
export {app}
