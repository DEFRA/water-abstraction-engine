/**
 * Plugin to set Content Security Policy headers on responses. This is a security measure to help prevent cross-site
 * scripting (XSS) and other code injection attacks.
 *
 * This replaces the now unmaintained `blankie` package, and sends the same policy it generated for us. The only
 * deliberate differences are that the nonce is generated in `onRequest` rather than `onPreHandler` (so error pages for
 * requests that never reach a handler get a valid nonce), no legacy browser specific headers such as `X-WebKit-CSP` are
 * sent, and the policy cannot be configured per route.
 *
 * A unique nonce is generated for every request in `onRequest`, so it is available whatever the outcome of the request.
 * This includes requests that never reach a handler, for example, a request for a route that does not exist. The nonce
 * is exposed at `request.plugins.csp.nonce`, and the `ViewsPlugin` adds it to the view context as `cspNonce`.
 *
 * The `cspNonce` view variable is consumed by `govuk/template.njk`, which uses it to add `nonce` attributes to the
 * template's inline script tags. Our `layout.njk` extends that template and also applies `cspNonce` to its inline
 * script that calls `window.GOVUKFrontend.initAll()`.
 *
 * In `onPreResponse` the nonce is added to the `script-src` directive of the `Content-Security-Policy` header for HTML
 * responses. This allows those specific inline scripts to run only when their nonce matches the value in the CSP header
 * for the current response. Any other inline script without the correct nonce is blocked by the browser.
 *
 * @module ContentSecurityPolicyPlugin
 */

import crypto from 'node:crypto'

const DIRECTIVES = {
  'base-uri': ["'self'"],
  'connect-src': ["'self'"],
  'default-src': ["'none'"],
  'font-src': ["'self'"],
  'img-src': ["'self'"],
  'script-src': ["'self'"],
  'style-src': ["'self'"],
  'worker-src': ["'self'"]
}

const NONCE_BYTES = 16

export default {
  plugin: {
    name: 'contentSecurityPolicy',
    register: (server, _options) => {
      server.ext('onRequest', (request, h) => {
        request.plugins.csp = { nonce: crypto.randomBytes(NONCE_BYTES).toString('hex') }

        return h.continue
      })

      server.ext('onPreResponse', (request, h) => {
        const { response } = request
        const headers = response.isBoom ? response.output.headers : response.headers

        if (request.method !== 'options' && _isHtml(headers)) {
          headers['Content-Security-Policy'] = _policy(request.plugins.csp.nonce)
        }

        return h.continue
      })
    }
  }
}

/**
 * A response with no content type at this point (for example, a view) is treated as HTML
 *
 * @private
 */
function _isHtml(headers) {
  const contentType = headers['content-type']

  return !contentType || contentType === 'text/html'
}

/**
 * @private
 */
function _policy(nonce) {
  const directives = Object.entries(DIRECTIVES).map(([name, sources]) => {
    if (name === 'script-src') {
      return `${name} ${[...sources, `'nonce-${nonce}'`].join(' ')}`
    }

    return `${name} ${sources.join(' ')}`
  })

  return directives.join(';')
}
