// Test framework
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

// Test helpers
import Boom from '@hapi/boom'
import Hapi from '@hapi/hapi'
import http2 from 'node:http2'

// Things we need to stub
import crypto from 'node:crypto'

// Thing under test
import ContentSecurityPolicyPlugin from '../../src/plugins/content-security-policy.plugin.js'

const { HTTP_STATUS_NOT_FOUND, HTTP_STATUS_OK } = http2.constants

describe('Content Security Policy Plugin', () => {
  let expectedPolicy
  let nonce
  let server

  beforeEach(async () => {
    vi.spyOn(crypto, 'randomBytes').mockReturnValue(Buffer.alloc(16, 1))

    nonce = '01'.repeat(16)

    expectedPolicy =
      "base-uri 'self';connect-src 'self';default-src 'none';font-src 'self';img-src 'self';" +
      `script-src 'self' 'nonce-${nonce}';style-src 'self';worker-src 'self'`

    // This setup exercises our plugin on its own instance of a Hapi server. This means we can isolate the setup and
    // focusing on testing it.
    server = Hapi.server()

    await server.register(ContentSecurityPolicyPlugin)

    server.route({
      handler: (request, h) => {
        return h.response(`<p>${request.plugins.csp.nonce}</p>`).type('text/html')
      },
      method: 'GET',
      path: '/html'
    })

    server.route({
      handler: (_request, h) => {
        return h.response('<p>options</p>').type('text/html')
      },
      method: 'OPTIONS',
      path: '/html'
    })

    server.route({
      handler: (_request, _h) => {
        return 'no content type set'
      },
      method: 'GET',
      path: '/untyped'
    })

    server.route({
      handler: (_request, h) => {
        return h.response({ ok: true }).type('application/json')
      },
      method: 'GET',
      path: '/json'
    })

    server.route({
      handler: (_request, _h) => {
        return Boom.notFound()
      },
      method: 'GET',
      path: '/boom'
    })
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('registers successfully', () => {
    expect(server.registrations.contentSecurityPolicy).toBeDefined()
  })

  describe('when the response is HTML', () => {
    it('sets the Content-Security-Policy header with the request nonce', async () => {
      const response = await server.inject('/html')

      expect(response.statusCode).toEqual(HTTP_STATUS_OK)
      expect(response.headers['content-security-policy']).toEqual(expectedPolicy)
    })

    it('makes the same nonce available to the request', async () => {
      const response = await server.inject('/html')

      expect(response.payload).toEqual(`<p>${nonce}</p>`)
    })
  })

  describe('when the response does not yet have a content type', () => {
    it('sets the Content-Security-Policy header', async () => {
      const response = await server.inject('/untyped')

      expect(response.statusCode).toEqual(HTTP_STATUS_OK)
      expect(response.headers['content-security-policy']).toEqual(expectedPolicy)
    })
  })

  describe('when the response is not HTML', () => {
    it('does not set the Content-Security-Policy header', async () => {
      const response = await server.inject('/json')

      expect(response.statusCode).toEqual(HTTP_STATUS_OK)
      expect(response.headers['content-security-policy']).toBeUndefined()
    })
  })

  describe('when the request is an OPTIONS request', () => {
    it('does not set the Content-Security-Policy header', async () => {
      const response = await server.inject({ method: 'OPTIONS', url: '/html' })

      expect(response.statusCode).toEqual(HTTP_STATUS_OK)
      expect(response.headers['content-security-policy']).toBeUndefined()
    })
  })

  describe('when the handler returns a Boom error', () => {
    it('sets the Content-Security-Policy header', async () => {
      const response = await server.inject('/boom')

      expect(response.statusCode).toEqual(HTTP_STATUS_NOT_FOUND)
      expect(response.headers['content-security-policy']).toEqual(expectedPolicy)
    })
  })

  describe('when the request does not match a route', () => {
    it('sets the Content-Security-Policy header with the request nonce', async () => {
      const response = await server.inject('/does-not-exist')

      expect(response.statusCode).toEqual(HTTP_STATUS_NOT_FOUND)
      expect(response.headers['content-security-policy']).toEqual(expectedPolicy)
    })
  })

  describe('when called for different requests', () => {
    beforeEach(() => {
      vi.restoreAllMocks()
    })

    it('generates a different nonce for each request', async () => {
      const firstResponse = await server.inject('/html')
      const secondResponse = await server.inject('/html')

      expect(firstResponse.payload).not.toEqual(secondResponse.payload)
    })
  })
})
