/**
 * Supabase egress'ini düşürmek için sunucu tarafı veri önbelleği.
 *
 * OpenNext'te incremental cache kurulu olmadığı için `export const revalidate` sayfaları
 * önbelleğe almıyor; her istek Supabase'e gidiyordu. Bu yardımcı sorgu sonucunu
 * Cloudflare Cache API'de (ücretsiz, yazma limiti yok, veri merkezi başına) ve
 * aynı Worker örneğinin belleğinde `saniye` kadar tutar.
 *
 * Yerelde (next dev / build) `caches.default` yoksa yalnızca bellek kullanılır.
 * Hata fırlatan sonuçlar önbelleğe alınmaz.
 */

const bellek = new Map<string, { bitis: number; veri: unknown }>()
const BELLEK_SINIRI = 300

function cfCache(): Cache | undefined {
  const c = (globalThis as unknown as { caches?: { default?: Cache } }).caches
  return c?.default
}

export async function onbellekli<T>(anahtar: string, saniye: number, fn: () => Promise<T>): Promise<T> {
  const simdi = Date.now()
  const b = bellek.get(anahtar)
  if (b && b.bitis > simdi) return b.veri as T

  const cache = cfCache()
  const istek = new Request(`https://yanginradar.com/__onbellek/${encodeURIComponent(anahtar)}`)
  if (cache) {
    try {
      const hit = await cache.match(istek)
      if (hit) {
        const veri = (await hit.json()) as T
        bellegeYaz(anahtar, veri, simdi + saniye * 1000)
        return veri
      }
    } catch {
      /* önbellek okunamadıysa doğrudan sorguya düş */
    }
  }

  const veri = await fn()
  bellegeYaz(anahtar, veri, simdi + saniye * 1000)
  if (cache) {
    try {
      await cache.put(
        istek,
        new Response(JSON.stringify(veri), {
          headers: { 'Content-Type': 'application/json', 'Cache-Control': `public, max-age=${saniye}` },
        }),
      )
    } catch {
      /* yazılamazsa sorun değil */
    }
  }
  return veri
}

function bellegeYaz(anahtar: string, veri: unknown, bitis: number) {
  if (bellek.size >= BELLEK_SINIRI) {
    const ilk = bellek.keys().next().value
    if (ilk !== undefined) bellek.delete(ilk)
  }
  bellek.set(anahtar, { bitis, veri })
}
