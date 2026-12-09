import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/ui/Navbar'
import AdLeaderboard from '@/components/ads/AdLeaderboard'
import AdInArticle from '@/components/ads/AdInArticle'
import { sayi } from '@/components/yil-ozeti/UyduBolumu'
import { yilEki } from '@/components/yil-ozeti/ArsivYili'
import { YIL_OZETLERI } from '@/lib/data/yil-ozetleri'
import { KAYNAK_DERNEK, KAYNAK_TMMOB, RESMI_ISTATISTIK } from '@/lib/data/resmi-yangin-istatistikleri'

const URL_ = 'https://yanginradar.com/orman-yanginlari'
const ILK = RESMI_ISTATISTIK[0].yil
const SON = RESMI_ISTATISTIK[RESMI_ISTATISTIK.length - 1].yil

export const metadata: Metadata = {
  title: `Yıllara Göre Türkiye'de Orman Yangınları (${ILK}–${SON}): Sayılar, Yanan Alan ve Uydu Verisi | YangınRadar`,
  description: `Türkiye'de ${ILK}'den ${SON}'ya kadar her yıl kaç orman yangını çıktı, kaç hektar orman yandı? OGM verileri, NASA uydu tespitleri ve her yılın büyük yangınları tek sayfada.`,
  alternates: { canonical: URL_ },
  openGraph: {
    title: `Yıllara Göre Türkiye'de Orman Yangınları (${ILK}–${SON})`,
    description: 'Resmî yangın sayıları, yanan alan ve uydu verisiyle 15 yıllık karşılaştırma.',
    type: 'article',
    locale: 'tr_TR',
    url: URL_,
  },
}

export default function OrmanYanginlariYillar() {
  const toplamYangin = RESMI_ISTATISTIK.reduce((s, r) => s + r.yangin, 0)
  const toplamAlan = RESMI_ISTATISTIK.reduce((s, r) => s + r.hektar, 0)
  const y2021 = RESMI_ISTATISTIK.find((r) => r.yil === 2021)!
  const y2025 = RESMI_ISTATISTIK.find((r) => r.yil === 2025)!
  const ikiYilPay = Math.round(((y2021.hektar + y2025.hektar) / toplamAlan) * 100)
  const alanlar = RESMI_ISTATISTIK.map((r) => r.hektar).sort((a, b) => a - b)
  const medyan = alanlar[Math.floor(alanlar.length / 2)]
  const maxAlan = Math.max(...alanlar)
  const enAz = RESMI_ISTATISTIK.reduce((a, b) => (b.hektar < a.hektar ? b : a))
  const enCokSayi = RESMI_ISTATISTIK.reduce((a, b) => (b.yangin > a.yangin ? b : a))
  const enAzSayi = RESMI_ISTATISTIK.reduce((a, b) => (b.yangin < a.yangin ? b : a))

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: `Türkiye orman yangını istatistikleri ${ILK}–${SON}`,
    description: 'Yıllık orman yangını sayısı, yanan alan (hektar) ve NASA VIIRS uydu tespit sayıları.',
    url: URL_,
    inLanguage: 'tr-TR',
    temporalCoverage: `${ILK}/${SON}`,
    spatialCoverage: 'Türkiye',
    creator: { '@type': 'Organization', name: 'YangınRadar', url: 'https://yanginradar.com' },
    // Derlenen tablo için açık lisans; NASA FIRMS verisi kısıtlamasız açık veridir.
    license: 'https://creativecommons.org/licenses/by/4.0/',
    isAccessibleForFree: true,
    citation: [KAYNAK_TMMOB.url, KAYNAK_DERNEK.url, 'https://firms.modaps.eosdis.nasa.gov/'],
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
          <span className="text-[#f4f2ec]">Yıllara göre yangınlar</span>
        </nav>

        <h1 className="text-3xl md:text-4xl font-extrabold text-[#f4f2ec] mb-3">
          Yıllara Göre Türkiye&apos;de Orman Yangınları ({ILK}–{SON})
        </h1>
        <p className="mb-6">
          Türkiye&apos;de her yıl ortalama iki ila üç bin orman yangını çıkıyor, ama yanan alan yıldan yıla kırk kattan fazla
          değişebiliyor. Bu sayfada {ILK}&apos;den bu yana her yılın resmî bilançosunu ve NASA uydusunun Türkiye
          üzerinde gördüklerini karşılaştırdık. Her yılın ayrıntılı özetine tablodaki bağlantılardan ulaşabilirsiniz.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {[
            ['Toplam yangın', sayi(toplamYangin), 'text-[#f4f2ec]'],
            ['Toplam yanan alan', `${sayi(toplamAlan)} ha`, 'text-[#E24B4A]'],
            ['En ağır yıl', `${y2021.yil}`, 'text-[#EF9F27]'],
            ['Tipik yıl (medyan)', `${sayi(medyan)} ha`, 'text-[#f4f2ec]'],
          ].map(([e, d, c]) => (
            <div key={e} className="bg-[#262624] border border-[#3f3f3c] rounded-lg p-4">
              <div className="text-[11px] font-extrabold uppercase">{e}</div>
              <div className={`text-2xl font-bold mt-1 ${c}`}>{d}</div>
            </div>
          ))}
        </div>

        <h2 className="text-xl font-bold text-[#f4f2ec] mt-8 mb-3">Yıl yıl orman yangınları</h2>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-left border border-[#3f3f3c] text-xs">
            <thead className="bg-[#262624] text-[#f4f2ec]">
              <tr>
                <th className="p-2">Yıl</th>
                <th className="p-2">Yangın</th>
                <th className="p-2">Yanan alan (ha)</th>
                <th className="p-2 w-1/3">Yanan alan</th>
                <th className="p-2">Uydu tespiti*</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#3f3f3c]">
              {RESMI_ISTATISTIK.map((r) => (
                <tr key={r.yil}>
                  <td className="p-2">
                    <Link href={`/orman-yanginlari-${r.yil}`} className="text-[#EF9F27] underline font-bold">{r.yil}</Link>
                  </td>
                  <td className="p-2">{sayi(r.yangin)}</td>
                  <td className="p-2">{sayi(r.hektar)}</td>
                  <td className="p-2">
                    <span className="block h-2 bg-[#1a1a18] rounded-full overflow-hidden">
                      <span
                        className="block h-full bg-[#E24B4A] rounded-full"
                        style={{ width: `${Math.max((r.hektar / maxAlan) * 100, 1)}%` }}
                      />
                    </span>
                  </td>
                  <td className="p-2">{YIL_OZETLERI[r.yil]?.tarimDisi ? sayi(YIL_OZETLERI[r.yil].tarimDisi!.tespit) : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs mb-3">
          {SON} rakamları 5 Kasım {SON}{' '}itibarıyla Tarım ve Orman Bakanlığı&apos;nın açıkladığı geçici verilerdir. *
          Uydu tespiti: NASA VIIRS uydusunun gördüğü ısı noktalarından sabit sanayi kaynakları ve anız yakmanın yaygın
          olduğu tarım havzaları çıkarıldıktan sonra kalan tespitler.
        </p>

        <h2 className="text-xl font-bold text-[#f4f2ec] mt-8 mb-3">15 yılın gösterdikleri</h2>
        <h3 className="font-bold text-[#f4f2ec] mb-1">Yanan alanı birkaç uç yıl belirliyor</h3>
        <p className="mb-3">
          {ILK}–{SON} arasında yanan {sayi(toplamAlan)} hektarın yarısından fazlası (%{ikiYilPay}) yalnızca iki yılda,{' '}
          <Link href="/orman-yanginlari-2021" className="text-[#EF9F27] underline">2021</Link>{' '}ve{' '}
          <Link href="/orman-yanginlari-2025" className="text-[#EF9F27] underline">2025</Link>&apos;te yandı. Tipik bir
          yılda yanan alan {sayi(medyan)} hektar civarında; en sakin yıl olan {enAz.yil}&apos;{yilEki(enAz.yil)} yalnızca{' '}
          {sayi(enAz.hektar)} hektar yandı. Yangın sayısı ise çok daha istikrarlı: en çok yangın çıkan {enCokSayi.yil} ile en az yangın çıkan{' '}
          {enAzSayi.yil} arasında yalnızca {(enCokSayi.yangin / enAzSayi.yangin).toLocaleString('tr-TR', { maximumFractionDigits: 1 })}{' '}
          kat fark var. Yani bir yılı ağır yapan, yangınların sayısından çok
          aşırı sıcak, kuru ve rüzgârlı birkaç günde aynı anda çıkan büyük yangınlar.
        </p>
        <h3 className="font-bold text-[#f4f2ec] mb-1">Büyük yangınlar Temmuz ve Ağustos&apos;ta</h3>
        <p className="mb-3">
          Uydu verisinde tarım havzaları dışındaki tespitler her yıl Temmuz–Ekim arasında yoğunlaşıyor. Arşivimizdeki
          en büyük kümelerin neredeyse tamamı Haziran sonu ile Ağustos sonu arasında başladı: 2021&apos;de
          Manavgat ve Muğla, 2019&apos;da İzmir, 2023&apos;te Çanakkale, 2024&apos;te İzmir, Bolu, Aydın ve Manisa,
          2026&apos;da Muğla. Sonbahar aylarındaki tespitlerin büyük kısmı ise tarla ve mera yakmasından geliyor.
        </p>
        <h3 className="font-bold text-[#f4f2ec] mb-1">En çok yanan bölgeler: Antalya, Muğla, İzmir</h3>
        <p className="mb-3">
          Türkiye Ormancılar Derneği&apos;nin OGM verilerinden derlediği tabloya göre 2015–2024 arasında en çok alan
          yanan orman bölge müdürlükleri Antalya (67.512 ha), Muğla (52.686 ha) ve İzmir (17.751 ha) oldu. Yangın
          sayısında ise Muğla (3.120) ve İzmir (2.817) başı çekiyor. Kızılçam ormanlarıyla kaplı Akdeniz ve Ege
          kıyıları, uzun ve kuru yazlarıyla Türkiye&apos;nin en yüksek yangın riskini taşıyor. İl bazında güncel durum
          için <Link href="/" className="text-[#EF9F27] underline">canlı yangın haritasına</Link>{' '}ve il sayfalarına
          bakabilirsiniz.
        </p>
        <h3 className="font-bold text-[#f4f2ec] mb-1">En büyük tek yangınlar 2021&apos;de</h3>
        <p className="mb-3">
          OGM kayıtlarındaki en büyük orman yangını 29 Temmuz 2021&apos;de başlayan Antalya Manavgat yangını (26.903
          ha). İlk on listesinde 2021&apos;den yedi yangın var: Milas–Karacahisar (12.764 ha), Köyceğiz (10.737 ha),
          Marmaris (9.052 ha), Gündoğmuş (8.667 ha), Taşağıl (6.571 ha) ve Gülnar (6.397 ha). Uydu verisinde de
          Manavgat kümesi, 15 yıllık arşivimizdeki en büyük tek küme.
        </p>

        <AdInArticle />

        <h2 className="text-xl font-bold text-[#f4f2ec] mt-8 mb-3">Yıl özetleri</h2>
        <ul className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-3">
          {[...RESMI_ISTATISTIK].reverse().map((r) => (
            <li key={r.yil}>
              <Link
                href={`/orman-yanginlari-${r.yil}`}
                className="block bg-[#262624] border border-[#3f3f3c] rounded-lg p-3 hover:border-[#EF9F27]"
              >
                <span className="text-[#f4f2ec] font-bold">{r.yil} yıl özeti</span>
                <span className="block text-xs">{sayi(r.hektar)} ha yandı</span>
              </Link>
            </li>
          ))}
        </ul>

        <section className="mt-8 p-4 bg-[#3a1f1d] border border-[#7b3531] rounded-lg">
          <p className="text-[#f4f2ec]">
            Orman yangınlarının büyük çoğunluğu insan kaynaklı. Ormana yakın yerde ateş yakmayın, anız yakmayın; duman
            ya da alev gördüğünüzde beklemeden <strong>112</strong>&apos;yi arayın.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-lg font-bold text-[#f4f2ec] mb-2">Kaynaklar ve yöntem</h2>
          <p className="mb-2 text-xs">
            Yangın sayısı ve yanan alan Orman Genel Müdürlüğü verileridir; farklı tarihli yayınlarda küçük farklar
            görülebilir. Uydu tespitleri NASA FIRMS&apos;in Suomi NPP (2 Kasım 2026 sonrasında NOAA-20 ve NOAA-21)
            VIIRS verisinden YangınRadar tarafından üretildi. Yanan alan uydu tespitlerinden hesaplanamaz.
          </p>
          <ol className="list-decimal pl-5 space-y-1 text-xs">
            {[
              KAYNAK_TMMOB,
              KAYNAK_DERNEK,
              { ad: 'Habertürk (5 Kasım 2026) — Bakan Yumaklı 2026 orman yangını rakamları', url: 'https://www.haberturk.com/gundem/bakan-yumakli-turkiye-de-orman-yanginlarinin-yuzde-35-azaldigini-acikladi-3925222' },
              { ad: 'NASA FIRMS — VIIRS aktif yangın verisi', url: 'https://firms.modaps.eosdis.nasa.gov/' },
            ].map((k) => (
              <li key={k.url}>
                <a href={k.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-[#f4f2ec]">{k.ad}</a>
              </li>
            ))}
          </ol>
        </section>
      </article>
    </main>
  )
}
