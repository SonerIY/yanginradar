import type { SupabaseClient } from '@supabase/supabase-js'

/** Gün bazlı özet satırı: t = tarih (YYYY-AA-GG), h = yüksek, n = orta güven, f = en yüksek FRP */
export interface GunlukOzet {
  t: string
  h: number
  n: number
  f: number
}

export interface IlOzet {
  slug: string
  name: string
  adet: number
}

export interface YanginOzet {
  gunluk: GunlukOzet[]
  iller: IlOzet[]
}

/**
 * `yangin_gunluk_ozet` Postgres fonksiyonunu çağırır (bkz.
 * supabase/migrations/20261222000000_yangin_gunluk_ozet.sql). Binlerce satır
 * yerine gün + il bazlı sayımları döndürür; yalnızca yüksek/orta güven.
 *
 * Fonksiyon henüz yoksa veya hata olursa `null` döner; çağıran eski
 * (satır indiren) yönteme düşmeli.
 */
export async function yanginOzet(
  supabase: SupabaseClient,
  args: { baslangic: string; bitis?: string; ilSlug?: string },
): Promise<YanginOzet | null> {
  const params: Record<string, string> = { p_baslangic: args.baslangic }
  if (args.bitis) params.p_bitis = args.bitis
  if (args.ilSlug) params.p_il_slug = args.ilSlug

  try {
    const { data, error } = await supabase.rpc('yangin_gunluk_ozet', params, { get: true })
    if (error || !data) return null
    const raw = data as { gunluk?: unknown[]; iller?: unknown[] }
    return {
      gunluk: (raw.gunluk ?? []).map((g) => {
        const r = g as Record<string, unknown>
        return {
          t: String(r.t).slice(0, 10),
          h: Number(r.h) || 0,
          n: Number(r.n) || 0,
          f: Number(r.f) || 0,
        }
      }),
      iller: (raw.iller ?? []).map((i) => {
        const r = i as Record<string, unknown>
        return { slug: String(r.slug), name: String(r.name), adet: Number(r.adet) || 0 }
      }),
    }
  } catch {
    return null
  }
}
