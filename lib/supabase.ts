import { createClient, type SupabaseClient } from '@supabase/supabase-js'

let serverClient: SupabaseClient | null = null
let browserClient: SupabaseClient | null = null
const cachedServerClients = new Map<number, SupabaseClient>()

export function createServerSupabaseClient(): SupabaseClient {
  if (serverClient) return serverClient

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!url || !key) {
    throw new Error(
      'Supabase server client requires NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY env vars',
    )
  }

  serverClient = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  })
  return serverClient
}

/**
 * Okuma sorgularını Cloudflare'in edge önbelleğinde (Workers Cache API)
 * `ttlSeconds` boyunca tutan sunucu istemcisi.
 *
 * Neden: OpenNext'te incremental cache olmadığı için `revalidate` sayfaları her
 * istekte yeniden render ediliyor ve her seferinde Supabase'e gidiliyordu
 * (Supabase egress kotası aşıldı). Bu istemci aynı sorguyu TTL içinde tekrar
 * Supabase'e göndermez. R2 / ek binding gerektirmez.
 *
 * - Yalnızca GET (select / rpc `{ get: true }`) önbelleğe alınır; yazma, HEAD
 *   (count) ve hata yanıtları her zaman doğrudan gider.
 * - Önbellek veri merkezi başınadır. `next dev` / build'de (Node) `caches`
 *   olmadığı için normal fetch'e düşer.
 * - Cron, push ve abonelik gibi taze veri gereken yerlerde
 *   `createServerSupabaseClient()` kullanın.
 */
export function createCachedServerSupabaseClient(ttlSeconds: number): SupabaseClient {
  const existing = cachedServerClients.get(ttlSeconds)
  if (existing) return existing

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!url || !key) {
    throw new Error(
      'Supabase server client requires NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY env vars',
    )
  }

  const client = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: edgeCachedFetch(ttlSeconds) },
  })
  cachedServerClients.set(ttlSeconds, client)
  return client
}

function edgeCache(): Cache | null {
  const storage = (globalThis as { caches?: CacheStorage & { default?: Cache } }).caches
  return storage?.default ?? null
}

/** Yanıtı değiştiren başlıklar önbellek anahtarına eklenir. */
const KEY_HEADERS = ['accept', 'accept-profile', 'prefer', 'range'] as const
/** Önbellekteki yanıtta korunan başlıklar (supabase-js bunları okur). */
const KEEP_HEADERS = ['content-type', 'content-range', 'preference-applied'] as const

function edgeCachedFetch(ttlSeconds: number): typeof fetch {
  return (async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    const cache = edgeCache()
    const req = input instanceof Request ? input : null
    const method = (init?.method ?? req?.method ?? 'GET').toUpperCase()
    if (!cache || method !== 'GET') return fetch(input, init)

    const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url
    const headers = new Headers(init?.headers ?? req?.headers)
    const keyUrl = new URL(url)
    keyUrl.searchParams.set(
      '__yr_cache',
      [`ttl=${ttlSeconds}`, ...KEY_HEADERS.map((h) => `${h}=${headers.get(h) ?? ''}`)].join('|'),
    )
    const cacheKey = new Request(keyUrl.toString(), { method: 'GET' })

    try {
      const hit = await cache.match(cacheKey)
      if (hit) return hit
    } catch {
      // önbellek okunamazsa doğrudan Supabase'e git
    }

    const res = await fetch(input, init)
    if (res.status !== 200) return res

    const body = await res.arrayBuffer()
    const outHeaders = new Headers()
    for (const h of KEEP_HEADERS) {
      const v = res.headers.get(h)
      if (v) outHeaders.set(h, v)
    }
    outHeaders.set('cache-control', `public, max-age=${ttlSeconds}`)
    const fresh = new Response(body, { status: 200, headers: outHeaders })

    try {
      await cache.put(cacheKey, fresh.clone())
    } catch {
      // yazılamazsa sorun değil, sonraki istek yine Supabase'e gider
    }
    return fresh
  }) as typeof fetch
}

export function createClientSupabaseClient(): SupabaseClient {
  if (browserClient) return browserClient

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!url || !key) {
    throw new Error(
      'Supabase browser client requires NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY env vars',
    )
  }

  browserClient = createClient(url, key)
  return browserClient
}
