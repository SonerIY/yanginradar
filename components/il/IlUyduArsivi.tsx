import Link from 'next/link'
import ilYillik from '@/lib/data/il-yillik.json'
import { YIL_OZETLERI } from '@/lib/data/yil-ozetleri'
import { AY_TAM, aralik, sayi, type Olay } from '@/components/yil-ozeti/UyduBolumu'

type IlYil = { tespit: number; yuksek: number; enGuclu: number; aylar: number[] }
const VERI = (ilYillik as unknown as { iller: Record<string, Record<string, IlYil>> }).iller

/** Tamamlanmış yıllar (bu yıl hariç): mevsim ve eğilim hesapları bunlarla yapılır. */
const SON_TAM_YIL = new Date().getUTCFullYear() - 1
const ILK_YIL = 2012

function toplam(slug: string, bas: number, bit: number) {
  let t = 0
  for (let y = bas; y <= bit; y++) t += VERI[slug]?.[String(y)]?.tespit ?? 0
  return t
}

/** İlin tüm yıl özetlerindeki büyük kümeleri (tarım havzaları içi ve dışı) */
function ilKumeleri(slug: string): (Olay & { yil: number })[] {
  const gorulen = new Set<string>()
  const liste: (Olay & { yil: number })[] = []
  for (const [yil, oz] of Object.entries(YIL_OZETLERI)) {
    for (const o of [...oz.enBuyukOlaylar, ...(oz.tarimDisi?.olaylar ?? [])]) {
      if (!o.iller.some((i) => i.slug === slug)) continue
      const k = `${o.baslangic},${o.lat},${o.lon}`
      if (gorulen.has(k)) continue
      gorulen.add(k)
      liste.push({ ...o, yil: Number(yil) })
    }
  }
  return liste.sort((a, b) => b.piksel - a.piksel).slice(0, 5)
}

/**
 * İl sayfası için uydu arşivinden üretilen, ile özgü bölüm: mevsimsellik, uzun dönem eğilim, Türkiye sıralaması
 * ve ildeki en büyük yangın kümeleri (yıl özeti sayfalarına bağlantılı).
 */
export default function IlUyduArsivi({ slug, ad }: { slug: string; ad: string }) {
  const il = VERI[slug]
  if (!il) return null

  // Mevsim: tamamlanmış yılların aylık toplamı
  const aylar = Array(12).fill(0) as number[]
  for (let y = ILK_YIL; y <= SON_TAM_YIL; y++) il[String(y)]?.aylar.forEach((n, i) => (aylar[i] += n))
  const tum = aylar.reduce((a, b) => a + b, 0)
  if (tum < 10) return null
  const sirali = aylar.map((n, i) => ({ n, i })).sort((a, b) => b.n - a.n)
  const ilk3 = sirali.slice(0, 3).sort((a, b) => a.i - b.i)
  const ilk3Pay = Math.round((ilk3.reduce((t, a) => t + a.n, 0) / tum) * 100)
  const yaz = aylar.slice(5, 9).reduce((a, b) => a + b, 0) // Haziran–Eylül
  const sonbaharKis = [9, 10, 11, 0, 1, 2].reduce((t, i) => t + aylar[i], 0) // Ekim–Mart
  const yazPay = Math.round((yaz / tum) * 100)
  const kisPay = Math.round((sonbaharKis / tum) * 100)

  // Eğilim: ilk beş yıl ile son beş tamamlanmış yıl
  const ilkBesOrt = toplam(slug, ILK_YIL, ILK_YIL + 4) / 5
  const sonBesOrt = toplam(slug, SON_TAM_YIL - 4, SON_TAM_YIL) / 5
  const degisim = ilkBesOrt > 0 ? Math.round(((sonBesOrt - ilkBesOrt) / ilkBesOrt) * 100) : null

  // Türkiye sıralaması (tamamlanmış yılların toplamına göre)
  const siralama = Object.keys(VERI)
    .map((s) => ({ s, t: toplam(s, ILK_YIL, SON_TAM_YIL) }))
    .sort((a, b) => b.t - a.t)
  const sira = siralama.findIndex((x) => x.s === slug) + 1
  const yilSayisi = SON_TAM_YIL - ILK_YIL + 1

  // En sakin yıl
  let sakin = { yil: ILK_YIL, t: Infinity }
  for (let y = ILK_YIL; y <= SON_TAM_YIL; y++) {
    const t = il[String(y)]?.tespit ?? 0
    if (t < sakin.t) sakin = { yil: y, t }
  }

  const kumeler = ilKumeleri(slug)
  const ayListesi = `${AY_TAM[ilk3[0].i]}, ${AY_TAM[ilk3[1].i]} ve ${AY_TAM[ilk3[2].i]}`

  let mevsimYorum: string
  if (yazPay >= 60) {
    mevsimYorum =
      'Tespitlerin büyük çoğunluğu yaz aylarında. Bu dönem hem orman yangını riskinin en yüksek olduğu, hem de hasat sonrası anız yakmanın yaygınlaştığı dönem.'
  } else if (kisPay >= 45) {
    mevsimYorum =
      'Tespitlerin önemli bir bölümü sonbahar ve kış aylarında. Bu aylardaki ısı noktaları genellikle orman yangını değil; tarla, bahçe ve mera artıklarının yakılmasına işaret eder.'
  } else {
    mevsimYorum =
      'Tespitler yıl geneline yayılmış durumda. Yaz aylarındaki ısı noktaları orman ve anız yangınlarını, sonbahar ve kış aylarındakiler çoğunlukla tarla ve bahçe artığı yakmayı gösterir.'
  }

  return (
    <section className="mt-8 bg-[#262624] border border-[#3f3f3c] rounded-lg p-4 text-sm leading-relaxed text-[#a3a09a]">
      <h2 className="text-lg font-bold text-[#f4f2ec] mb-3">{ad} uydu arşivinden notlar</h2>
      <p className="mb-3">
        {ILK_YIL}–{SON_TAM_YIL} arasındaki {yilSayisi} yılda {ad} sınırları içinde görülen{' '}
        {sayi(tum)} uydu ısı tespitinin %{ilk3Pay} kadarı {ayListesi} aylarında kaydedildi. Haziran–Eylül döneminin
        payı %{yazPay}, Ekim–Mart döneminin payı %{kisPay}. {mevsimYorum}
      </p>
      <p className="mb-3">
        Toplam tespit sayısına göre {ad}, 81 il içinde{' '}
        <strong className="text-[#f4f2ec]">{sira}. sırada</strong>{' '}(bu sayıya sanayi tesisleri gibi sabit ısı
        kaynakları ve tarla yakmaları da dahil).{' '}
        {degisim !== null && ilkBesOrt >= 20 ? (
          <>
            Son beş yılda ({SON_TAM_YIL - 4}–{SON_TAM_YIL}) yıllık ortalama {sayi(Math.round(sonBesOrt))} tespit; bu,
            ilk beş yılın ({ILK_YIL}–{ILK_YIL + 4}) ortalamasından{' '}
            {Math.abs(degisim) < 10
              ? 'belirgin biçimde farklı değil.'
              : degisim > 0
                ? `%${degisim} daha fazla.`
                : `%${Math.abs(degisim)} daha az.`}{' '}
          </>
        ) : (
          <>Yılda ortalama {sayi(Math.round(tum / yilSayisi))} tespitle uydu verisinde sakin iller arasında. </>
        )}
        En sakin yıl {sakin.yil} oldu ({sayi(sakin.t)} tespit).
      </p>

      {kumeler.length > 0 && (
        <>
          <h3 className="text-base font-bold text-[#f4f2ec] mt-4 mb-2">Uydunun {ad} sınırları içinde gördüğü en büyük kümeler</h3>
          <ul className="list-disc pl-5 space-y-1 mb-3">
            {kumeler.map((o) => (
              <li key={`${o.yil},${o.baslangic},${o.lat}`}>
                <Link href={`/orman-yanginlari-${o.yil}`} className="text-[#EF9F27] underline">
                  {aralik(o.baslangic, o.bitis)} {o.yil}
                </Link>
                : {o.gorulenGun} gün boyunca görüldü, {sayi(o.piksel)} farklı uydu pikselinde ısı.
              </li>
            ))}
          </ul>
          <p className="mb-3 text-xs">
            Küme büyüklüğü, uydunun ısı gördüğü farklı piksellerin sayısıdır; yanan alanın resmî ölçümü değildir. Günlerce
            süren kümeler çoğunlukla tarla yakmasıdır. Ayrıntılar ilgili yılın özet sayfasında.
          </p>
        </>
      )}
      <p className="text-xs">
        Türkiye geneli için{' '}
        <Link href="/orman-yanginlari" className="text-[#EF9F27] underline">yıllara göre orman yangınları</Link>{' '}
        sayfasına bakabilirsiniz.
      </p>
    </section>
  )
}
