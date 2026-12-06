/**
 * Supabase (PostgREST) tek istekte en fazla 1000 satır döndürür; `.limit(50000)` bu sınırı aşmaz.
 * Bu yardımcı sorguyu 1000'erlik sayfalar hâlinde çekip birleştirir.
 * `sorgu(from, to)` her çağrıda yeni bir sorgu kurmalı ve `.range(from, to)` uygulamalıdır.
 */
export async function tumSatirlar<T>(
  sorgu: (from: number, to: number) => PromiseLike<{ data: T[] | null; error: unknown }>,
  maxSayfa = 40,
): Promise<T[]> {
  const SAYFA = 1000
  const sonuc: T[] = []
  for (let p = 0; p < maxSayfa; p++) {
    const { data, error } = await sorgu(p * SAYFA, p * SAYFA + SAYFA - 1)
    if (error) throw error
    const satirlar = data ?? []
    sonuc.push(...satirlar)
    if (satirlar.length < SAYFA) break
  }
  return sonuc
}
