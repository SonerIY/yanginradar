import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/ui/Navbar'
import AdLeaderboard from '@/components/ads/AdLeaderboard'
import AdInArticle from '@/components/ads/AdInArticle'
import MonthlyTrendChart from '@/components/charts/MonthlyTrendChart'
import { AYLAR, AY_TAM, OlayIller, YontemNotu, aralik, sayi } from '@/components/yil-ozeti/UyduBolumu'
import { arsivYili } from '@/lib/data/arsiv-yillari'
import { YIL_OZETLERI } from '@/lib/data/yil-ozetleri'
import { KAYNAK_DERNEK, KAYNAK_TMMOB, RESMI_ISTATISTIK, resmiYil } from '@/lib/data/resmi-yangin-istatistikleri'

const SITE = 'https://yanginradar.com'
const yilUrl = (yil: number) => `/orman-yanginlari-${yil}`

/** Yıl özeti sayfası olan yıllar (2025 ve 2026 elle yazılmış ayrı sayfalar). */
export const OZET_YILLARI = Object.keys(YIL_OZETLERI).map(Number).sort((a, b) => a - b)

export function arsivMetadata(yil: number): Metadata {
  const icerik = arsivYili(yil)!
  const url = `${SITE}${yilUrl(yil)}`
  const baslik = `${yil}'${yilEki(yil)} Türkiye'de Orman Yangınları: ${icerik.baslikEki}`
  return {
    title: `${baslik} | YangınRadar`,
    description: icerik.aciklama,
    alternates: { canonical: url },
    openGraph: { title: baslik, description: icerik.aciklama, type: 'article', locale: 'tr_TR', url },
  }
}

/** "2012'de", "2013'te" gibi ek (Türkçe ses uyumu, yıl okunuşunun son hecesine göre). */
export function yilEki(yil: number, tip: 'de' | 'den' = 'de'): string {
  const son = yil % 10
  const onlar = yil % 100
  // Son okunan kelime: birler basamağı varsa o, yoksa onlar basamağı (yirmi, on...) ya da "bin"
  const kelime =
    son !== 0
      ? ['', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz'][son]
      : onlar !== 0
        ? ['', 'on', 'yirmi', 'otuz', 'kırk', 'elli', 'altmış', 'yetmiş', 'seksen', 'doksan'][onlar / 10]
        : yil % 1000 === 0
          ? 'bin'
          : 'yüz'
  const sesli = [...kelime].reverse().find((c) => 'aeıioöuü'.includes(c))!
  const kalin = 'aıou'.includes(sesli)
  const sert = /[çfhkpsşt]$/.test(kelime)
  const d = sert ? 't' : 'd'
  const e = kalin ? 'a' : 'e'
  return tip === 'de' ? `${d}${e}` : `${d}${e}n`
}

export default function ArsivYili({ yil }: { yil: number }) {
  const icerik = arsivYili(yil)!
  const ozet = YIL_OZETLERI[yil]
  const resmi = resmiYil(yil)!
  const td = ozet.tarimDisi!
  const de = yilEki(yil)

  const siraAlan = [...RESMI_ISTATISTIK].sort((a, b) => b.hektar - a.hektar).findIndex((r) => r.yil === yil) + 1
  const siraSayi = [...RESMI_ISTATISTIK].sort((a, b) => b.yangin - a.yangin).findIndex((r) => r.yil === yil) + 1
  const yilSayisi = RESMI_ISTATISTIK.length
  const ilkYil = RESMI_ISTATISTIK[0].yil
  const sonYil = RESMI_ISTATISTIK[RESMI_ISTATISTIK.length - 1].yil
  const yanginBasina = resmi.hektar / resmi.yangin

  const aylik = td.aylik.map((count, i) => ({ month: AYLAR[i], count }))
  const enYogunAy = td.aylik.indexOf(Math.max(...td.aylik))
  const tarimPay = Math.round(((ozet.tespit - td.tespit) / ozet.tespit) * 100)
  const olaylar = td.olaylar.slice(0, 10)
  const iller = td.iller.slice(0, 10)
  const ilMax = iller[0]?.tespit ?? 1

  const onceki = OZET_YILLARI.includes(yil - 1) ? yil - 1 : null
  const sonraki = OZET_YILLARI.includes(yil + 1) ? yil + 1 : null

  const kaynaklar = [
    KAYNAK_TMMOB,
    KAYNAK_DERNEK,
    ...icerik.kaynaklar,
    { ad: 'NASA FIRMS — VIIRS aktif yangın verisi (Suomi NPP, standart arşiv)', url: 'https://firms.modaps.eosdis.nasa.gov/' },
  ]
  const url = `${SITE}${yilUrl(yil)}`
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: `${yil}'${de} Türkiye'de Orman Yangınları: ${icerik.baslikEki}`,
    datePublished: '2026-12-07',
    dateModified: ozet.uretildi,
    inLanguage: 'tr-TR',
    mainEntityOfPage: url,
    publisher: { '@type': 'Organization', name: 'YangınRadar', url: SITE },
    citation: kaynaklar.map((k) => k.url),
  }

  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />
      <AdLeaderboard />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article className="max-w-3xl w-full mx-auto px-4 py-8 text-sm leading-relaxed text-[#a3a09a]">
        <nav className="text-xs mb-3">
          <Link href="/" className="hover:text-[#f4f2ec]">Ana sayfa</Link>
          <span className="mx-2">/</span>
          <Link href="/orman-yanginlari" className="hover:text-[#f4f2ec]">Yıllara göre yangınlar</Link>
          <span className="mx-2">/</span>
          <span className="text-[#f4f2ec]">{yil}</span>
        </nav>

        <h1 className="text-3xl md:text-4xl font-extrabold text-[#f4f2ec] mb-3">
          {yil}&apos;{de}{' '}Türkiye&apos;de Orman Yangınları
        </h1>
        <p className="mb-6">{icerik.giris}</p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {[
            ['Orman yangını', sayi(resmi.yangin), 'text-[#f4f2ec]'],
            ['Yanan alan', `${sayi(resmi.hektar)} ha`, 'text-[#E24B4A]'],
            [`${ilkYil}–${sonYil} sırası`, `${siraAlan}. / ${yilSayisi}`, 'text-[#EF9F27]'],
            ['Uydu tespiti*', sayi(td.tespit), 'text-[#f4f2ec]'],
          ].map(([e, d, c]) => (
            <div key={e} className="bg-[#262624] border border-[#3f3f3c] rounded-lg p-4">
              <div className="text-[11px] font-extrabold uppercase">{e}</div>
              <div className={`text-2xl font-bold mt-1 ${c}`}>{d}</div>
            </div>
          ))}
        </div>

        <h2 className="text-xl font-bold text-[#f4f2ec] mt-8 mb-3">Resmî bilanço</h2>
        <p className="mb-3">
          Orman Genel Müdürlüğü verilerine göre {yil}&apos;{de} Türkiye&apos;de{' '}
          <strong className="text-[#f4f2ec]">{sayi(resmi.yangin)} orman yangını</strong>{' '}çıktı ve{' '}
          <strong className="text-[#f4f2ec]">{sayi(resmi.hektar)} hektar</strong>{' '}alan yandı. Yangın başına düşen
          ortalama alan {yanginBasina.toLocaleString('tr-TR', { maximumFractionDigits: 1 })} hektar. {ilkYil}–{sonYil}{' '}
          arasındaki {yilSayisi} yıl içinde {yil}, yanan alan bakımından {siraAlan}., yangın sayısı bakımından{' '}
          {siraSayi}. sırada.
        </p>
        <p className="mb-3">
          Tüm yılların karşılaştırması için{' '}
          <Link href="/orman-yanginlari" className="text-[#EF9F27] underline">yıllara göre orman yangınları</Link>{' '}
          sayfasına bakabilirsiniz.
        </p>

        {icerik.olaylar.length > 0 && (
          <>
            <h2 className="text-xl font-bold text-[#f4f2ec] mt-8 mb-3">Yılın öne çıkan yangınları</h2>
            <div className="space-y-4 mb-3">
              {icerik.olaylar.map((o) => (
                <div key={o.baslik}>
                  <h3 className="font-bold text-[#EF9F27] mb-1">{o.baslik}</h3>
                  <p>{o.metin}</p>
                </div>
              ))}
            </div>
          </>
        )}

        <h2 className="text-xl font-bold text-[#f4f2ec] mt-8 mb-3">Uydunun gözünden {yil}</h2>
        <p className="mb-3">
          NASA&apos;nın VIIRS uydusu {yil} boyunca Türkiye sınırları içinde{' '}
          <strong className="text-[#f4f2ec]">{sayi(ozet.tumTespit)}</strong>{' '}orta ve yüksek güvenli ısı noktası gördü.
          Haftalarca aynı yerde ısı veren {ozet.sabitKaynakNokta} sabit kaynağı (sanayi tesisleri, santraller)
          çıkardığımızda geriye {sayi(ozet.tespit)} tespit kalıyor. Bunların %{tarimPay} kadarı Güneydoğu Anadolu
          ovaları, Çukurova, Konya ovası ve Trakya gibi hasat sonrası anız yakmanın yaygın olduğu tarım havzalarında.
          Orman yangınlarını daha iyi görebilmek için aşağıdaki grafik ve listelerde bu havzaları dışarıda bıraktık:
          geriye kalan <strong className="text-[#f4f2ec]">{sayi(td.tespit)} tespit</strong>{' '}en çok {AY_TAM[enYogunAy]}{' '}
          ayında görüldü.
        </p>
        <section className="bg-[#262624] border border-[#3f3f3c] rounded-lg p-4 mb-3">
          <h3 className="text-sm font-extrabold text-[#f4f2ec] uppercase mb-3">
            Aylara göre uydu tespitleri (tarım havzaları hariç)
          </h3>
          <MonthlyTrendChart data={aylik} />
        </section>
        {icerik.uyduNotu && <p className="mb-3">{icerik.uyduNotu}</p>}

        <AdInArticle />

        <h3 className="text-lg font-bold text-[#f4f2ec] mt-6 mb-2">Tarım havzaları dışındaki en büyük 10 yangın kümesi</h3>
        <p className="mb-3">
          Birbirine 3 km&apos;den yakın ve en fazla 2 gün arayla görülen tespitleri tek küme saydık ve kümeleri
          kapladıkları alana (farklı uydu pikseli sayısı) göre sıraladık. Kısa ve yoğun kümeler genellikle orman
          yangınıdır; haftalarca süren kümeler ise çoğunlukla tarla ya da mera yakmasıdır. &quot;Görüldüğü gün&quot;
          resmî söndürme süresi değildir.
        </p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-left border border-[#3f3f3c] text-xs">
            <thead className="bg-[#262624] text-[#f4f2ec]">
              <tr>
                <th className="p-2">İl</th>
                <th className="p-2">Tarih</th>
                <th className="p-2">Görüldüğü gün</th>
                <th className="p-2">Piksel</th>
                <th className="p-2">En yüksek FRP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#3f3f3c]">
              {olaylar.map((o) => (
                <tr key={`${o.lat},${o.lon},${o.baslangic}`}>
                  <td className="p-2"><OlayIller o={o} /></td>
                  <td className="p-2 whitespace-nowrap">{aralik(o.baslangic, o.bitis)}</td>
                  <td className="p-2">{o.gorulenGun}</td>
                  <td className="p-2">{sayi(o.piksel)}</td>
                  <td className="p-2">{o.enYuksekFrp} MW</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="text-lg font-bold text-[#f4f2ec] mt-6 mb-2">En çok tespit görülen iller (tarım havzaları hariç)</h3>
        <ol className="space-y-1.5 mb-3">
          {iller.map((il, i) => (
            <li key={il.slug}>
              <Link href={`/il/${il.slug}`} className="flex items-center gap-3 hover:bg-[#30302d] rounded px-2 py-1.5">
                <span className="text-xs font-bold text-[#64645f] w-6 text-right">{i + 1}.</span>
                <span className="text-[#f4f2ec] font-bold w-28 truncate">{il.ad}</span>
                <span className="flex-1 h-2 bg-[#1a1a18] rounded-full overflow-hidden">
                  <span className="block h-full bg-[#EF9F27] rounded-full" style={{ width: `${(il.tespit / ilMax) * 100}%` }} />
                </span>
                <span className="text-[#E24B4A] font-bold w-14 text-right">{sayi(il.tespit)}</span>
              </Link>
            </li>
          ))}
        </ol>
        <p className="mb-3">
          Tarım havzaları dahil edildiğinde {yil}&apos;{de} en çok tespit görülen iller{' '}
          {ozet.iller.slice(0, 3).map((il, i) => (
            <span key={il.slug}>
              {i > 0 && (i === 2 ? ' ve ' : ', ')}
              <Link href={`/il/${il.slug}`} className="text-[#EF9F27] underline">{il.ad}</Link>
            </span>
          ))}{' '}
          oldu; bu tespitlerin büyük bölümü tarla yangınıdır. Uydu ısıyı görür, ama yanan şeyin orman mı tarla mı
          olduğunu ayırt edemez. Ayrıntısı{' '}
          <Link href="/rehber/uydu-yangin-tespiti-nasil-calisir" className="text-[#EF9F27] underline">
            uydu tespitleri nasıl okunur
          </Link>{' '}
          yazımızda.
        </p>

        <section className="mt-8 p-4 bg-[#3a1f1d] border border-[#7b3531] rounded-lg">
          <p className="text-[#f4f2ec]">
            Orman yangınlarının çoğu insan kaynaklı. Ormana yakın yerde ateş yakmayın, anız yakmayın; duman ya da alev
            gördüğünüzde beklemeden <strong>112</strong>&apos;yi arayın.
          </p>
        </section>

        <nav className="flex justify-between gap-3 mt-8 text-sm">
          {onceki ? (
            <Link href={yilUrl(onceki)} className="text-[#EF9F27] underline">← {onceki} yıl özeti</Link>
          ) : <span />}
          {sonraki ? (
            <Link href={yilUrl(sonraki)} className="text-[#EF9F27] underline">{sonraki} yıl özeti →</Link>
          ) : <span />}
        </nav>

        <YontemNotu ozet={ozet} />
        <p className="text-xs">
          * Uydu tespiti: sabit kaynaklar ve şu tarım havzaları çıkarıldıktan sonra kalan tespitler: Güneydoğu Anadolu
          ovaları, Çukurova, Konya ovası, Meriç–Ergene (Trakya), Muş ovası; ayrıca her yıl aynı yerde sonbaharda
          günlerce süren yakmaların görüldüğü Beyşehir gölü çevresi, Kahramanmaraş ve Elbistan ovaları, Adapazarı ve
          Gediz ovaları. Bu ayrım kaba bir yaklaşımdır: havzalardaki bazı orman yangınları dışarıda kalabilir,
          havzalar dışındaki bazı tarla yangınları listede görünebilir.
        </p>

        <section className="mt-8">
          <h2 className="text-lg font-bold text-[#f4f2ec] mb-2">Kaynaklar</h2>
          <ol className="list-decimal pl-5 space-y-1 text-xs">
            {kaynaklar.map((k) => (
              <li key={k.url}>
                <a href={k.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-[#f4f2ec]">
                  {k.ad}
                </a>
              </li>
            ))}
          </ol>
        </section>
      </article>
    </main>
  )
}
