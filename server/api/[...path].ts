import {
  createError,
  defineEventHandler,
  getRequestHeaders,
  getRouterParam,
  readRawBody,
} from 'h3'

const WEB_ONLY_ROUTES = new Set([
  'GET /api/organizations',
  'POST /api/organizations',
])

const FORWARDED_HEADERS = [
  'authorization',
  'content-type',
  'idempotency-key',
]

export default defineEventHandler(async (event) => {
  const path = getRouterParam(event, 'path')
  const apiPath = `/api/${path}`
  const method = event.method.toUpperCase()

  if (!path || path.includes('/') || !WEB_ONLY_ROUTES.has(`${method} ${apiPath}`)) {
    throw createError({ statusCode: 404, statusMessage: 'Not found' })
  }

  const config = useRuntimeConfig(event)
  if (!config.glassSquidApiProxyKey || !config.glassSquidWebProxyKey) {
    throw createError({ statusCode: 503, statusMessage: 'Web API proxy is not configured' })
  }

  const incomingHeaders = getRequestHeaders(event)
  const headers = new Headers({
    'X-Glass-Squid-Api-Proxy-Key': config.glassSquidApiProxyKey,
    'X-Glass-Squid-Web-Proxy-Key': config.glassSquidWebProxyKey,
  })
  for (const name of FORWARDED_HEADERS) {
    const value = incomingHeaders[name]
    if (value) headers.set(name, value)
  }

  const rawBody = method === 'GET' || method === 'HEAD' ? undefined : await readRawBody(event, false)
  const body = rawBody ? new Uint8Array(rawBody) : undefined
  const target = new URL(apiPath, `${config.glassSquidApiBase.replace(/\/$/, '')}/`)
  target.search = event.node.req.url?.split('?')[1] || ''

  const response = await fetch(target, { method, headers, body, signal: AbortSignal.timeout(8000) })
  return new Response(response.body, {
    status: response.status,
    headers: {
      'content-type': response.headers.get('content-type') || 'application/json',
    },
  })
})
