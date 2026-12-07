import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/ui/Navbar'
import AdLeaderboard from '@/components/ads/AdLeaderboard'
import UyduBolumu, { YontemNotu, type Donem, type YilOzeti } from '@/components/yil-ozeti/UyduBolumu'
import ozetJson from '@/lib/data/yil-ozeti-2026.json'

const ozet = ozetJson as YilOzeti

const URL_ = 'https://yanginradar.com/orman-yanginlari-2026'

export const metadata: Metadata = {
  title: "2026'da Türkiye'de Orman Yangınları: Yıl Özeti, İller ve 2025 ile Karşılaştırma | YangınRadar",
  description:
    "2026'da Türkiye'de 2.111 orman yangını çıktı, 24.527 hektar orman etkilendi. En yoğun günler, uydunun gördüğü en büyük yangınlar, en çok etkilenen iller, 2025 ile karşılaştırma ve yangınların yaban hayatına etkisi.",
  alternates: { canonical: URL_ },
  openGraph: {
    title: "2026'da Türkiye'de Orman Yangınları: Yıl Özeti",
    description: 'Resmî bilanço, uydu verisi, iller, 2025 ile karşılaştırma ve yaban hayatına etkiler.',
    type: 'article',
    locale: 'tr_TR',
    url: URL_,
  },
}

// Bakanlığın açıkladığı iki yoğun dönem (5 Kasım 2026)
const YOGUN_DONEMLER: Donem[] = [
  { ad: '29–31 Temmuz', bas: '2026-07-28', bit: '2026-08-01' },
  { ad: '7–8 Eylül', bas: '2026-09-06', bit: '2026-09-09' },
]

const KAYNAKLAR = [
  {
    ad: "A Haber (5 Kasım 2026) — Bakan Yumaklı 2026 yılı orman yangını verilerini açıkladı",
    url: 'https://www.ahaber.com.tr/gundem/2026/11/05/2026-yili-orman-yangini-verileri-aciklandi-yangin-sayisi-yuzde-35-azaldi',
  },
  {
    ad: "Habertürk (5 Kasım 2026) — Bakan Yumaklı, Türkiye'de orman yangınlarının yüzde 35 azaldığını açıkladı",
    url: 'https://www.haberturk.com/gundem/bakan-yumakli-turkiye-de-orman-yanginlarinin-yuzde-35-azaldigini-acikladi-3925222',
  },
  {
    ad: 'Orman Genel Müdürlüğü — 2025 Yılı Faaliyet Raporu',
    url: 'https://www.ogm.gov.tr/tr/e-kutuphane-sitesi/FaaliyetRaporu/2025%20-%20Orman%20Genel%20M%C3%BCd%C3%BCrl%C3%BC%C4%9F%C3%BC%20Faaliyet%20Raporu.pdf',
  },
  {
    ad: 'Gündoğdu, E. ve Sarı, A. (2021). Orman Yangınlarının Yaban Hayatına Etkileri ve Yangın Sonrası Habitat Restorasyonu. TÜBA, Orman Yangınları. DOI: 10.53478/TUBA.2021.051',
    url: 'https://tuba.gov.tr/files/yayinlar/bilim-ve-dusun/TUBA-978-605-2249-79-6_ch13.pdf',
  },
  {
    ad: "bianet / AA (12 Aralık 2022) — Muğla'daki orman yangınları karakulakların yaşam alanlarını daralttı",
    url: 'https://bianet.org/haber/mugla-daki-orman-yanginlari-karakulaklarin-yasam-alanlarini-daraltti-271289',
  },
  { ad: 'NASA FIRMS — VIIRS aktif yangın verisi (NOAA-20, NOAA-21)', url: 'https://firms.modaps.eosdis.nasa.gov/' },
]

export default function YilOzeti2026() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: "2026'da Türkiye'de Orman Yangınları: Yıl Özeti",
    datePublished: '2026-12-06',
    dateModified: ozet.uretildi,
    inLanguage: 'tr-TR',
    mainEntityOfPage: URL_,
    publisher: { '@type': 'Organization', name: 'YangınRadar', url: 'https://yanginradar.com' },
    citation: KAYNAKLAR.map((k) => k.url),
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
          <span className="text-[#f4f2ec]">2026 yıl özeti</span>
        </nav>

        <h1 className="text-3xl md:text-4xl font-extrabold text-[#f4f2ec] mb-3">
          2026&apos;da Türkiye&apos;de Orman Yangınları: Yıl Özeti
        </h1>
        <p className="mb-6">
          2026 yangın sezonunu iki kaynaktan derledik: Tarım ve Orman Bakanlığı&apos;nın açıkladığı resmî bilanço ve
          YangınRadar veritabanındaki NASA uydu tespitleri. Karşılaştırma için 2025
          sezonunun resmî rakamlarını ve büyük yangınlarını da ekledik. Son bölümde yangınların yaban hayatını
          nasıl etkilediğini anlattık.
        </p>

        {/* Özet kartlar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {[
            ['Orman yangını', '2.111', 'text-[#f4f2ec]'],
            ['Etkilenen orman', '24.527 ha', 'text-[#E24B4A]'],
            ['10 ha altında söndürülen', '%96', 'text-[#EF9F27]'],
            ['İnsan kaynaklı', '%86', 'text-[#f4f2ec]'],
          ].map(([e, d, c]) => (
            <div key={e} className="bg-[#262624] border border-[#3f3f3c] rounded-lg p-4">
              <div className="text-[11px] font-extrabold uppercase">{e}</div>
              <div className={`text-2xl font-bold mt-1 ${c}`}>{d}</div>
            </div>
          ))}
        </div>

        <h2 className="text-xl font-bold text-[#f4f2ec] mt-8 mb-3">Resmî bilanço: 2026&apos;da neler oldu?</h2>
        <p className="mb-3">
          Tarım ve Orman Bakanı İbrahim Yumaklı&apos;nın 5 Kasım 2026&apos;da gazetecilerle paylaştığı verilere göre
          yıl boyunca <strong className="text-[#f4f2ec]">2.111 orman yangınına</strong>{' '}ve{' '}
          <strong className="text-[#f4f2ec]">4.108 kırsal alan yangınına</strong>, toplamda 6.219 yangına müdahale
          edildi. Yangınlardan etkilenen orman alanı <strong className="text-[#f4f2ec]">24.527 hektar</strong>{' '}oldu.
        </p>
        <ul className="list-disc pl-5 space-y-1 mb-3">
          <li>2.111 orman yangınından 1.766&apos;sı 1 hektara ulaşmadan, yüzde 96&apos;sı 10 hektara ulaşmadan kontrol altına alındı.</li>
          <li>
            Yangınların yüzde 86&apos;sı insan kaynaklıydı: yüzde 67 ihmal ve dikkatsizlik, yüzde 16 kaza, yüzde 3 kasıt.
            Yüzde 14&apos;ü yıldırımdan çıktı.
          </li>
          <li>
            Sezon iki dalgada ağırlaştı. <strong className="text-[#f4f2ec]">29–31 Temmuz</strong>&apos;da üç günde 260
            yangına müdahale edildi, 255&apos;i büyümeden söndürüldü. <strong className="text-[#f4f2ec]">7–8 Eylül</strong>
            &apos;de iki günde 147 yangın çıktı. Bakanlığa göre yıl boyunca yanan alanın yüzde 80&apos;i bu iki
            dönemde zarar gördü. Aynı açıklamada bu günlerde Balıkesir Gömeç&apos;te rüzgârın saatte 63 km&apos;ye çıktığı,
            Aydın Çine&apos;de nemin yüzde 12&apos;ye düştüğü belirtildi.
          </li>
        </ul>
        <p className="mb-3">
          Bakanlık bu açıklamada il bazında bir sıralama ya da tek tek yangınların söndürülme sürelerini paylaşmadı.
          Aşağıdaki uydu bölümü bu boşluğu kısmen dolduruyor.
        </p>

        <h2 className="text-xl font-bold text-[#f4f2ec] mt-8 mb-3">2025 ile karşılaştırma</h2>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-left border border-[#3f3f3c]">
            <thead className="bg-[#262624] text-[#f4f2ec]">
              <tr>
                <th className="p-2">&nbsp;</th>
                <th className="p-2">2025</th>
                <th className="p-2">2026</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#3f3f3c]">
              <tr><td className="p-2">Orman yangını</td><td className="p-2">3.224</td><td className="p-2">2.111</td></tr>
              <tr><td className="p-2">Kırsal alan yangını</td><td className="p-2">4.285</td><td className="p-2">4.108</td></tr>
              <tr><td className="p-2">Zarar gören orman alanı</td><td className="p-2">81.473 ha</td><td className="p-2">24.527 ha</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mb-3">
          Orman yangını sayısı yüzde 35 azaldı. Bakanlık yanan alandaki düşüşü yaklaşık yüzde 68 olarak açıkladı.
          2025 alan rakamı OGM&apos;nin 2025 faaliyet raporundan alındı; iki kaynağın alan tanımı birebir aynı
          olmayabileceği için yüzdeyi bakanlığın açıkladığı şekliyle verdik.
        </p>

        <UyduBolumu
          ozet={ozet}
          donemler={YOGUN_DONEMLER}
          donemGiris="Bakanlığın açıkladığı iki yoğun dönemde, uydu verisinde birbirine yakın tespitlerden oluşan büyük kümeler öne çıkıyor."
          ayNotu={
            <>
              Grafikte Eylül ve Ekim&apos;in Temmuz–Ağustos&apos;tan yüksek çıkması şaşırtabilir. Bunun nedeni hasat sonrası
              anız ve tarla artığı yakmalarıdır: Güneydoğu Anadolu ve Çukurova&apos;da bu dönemde binlerce küçük tarım
              yangını görülür.
            </>
          }
          ilNotu={
            <>
              Listenin başında Güneydoğu illerinin olması, buralarda büyük orman yangınları çıktığı anlamına gelmez; bu
              illerdeki tespitlerin çoğu tarım alanlarındadır. Orman yangını sayısı ve yanan alan için resmî rakamlar
              esas alınmalıdır.
            </>
          }
        />


        <h2 className="text-xl font-bold text-[#f4f2ec] mt-8 mb-3">Geçen yıl: 2025 yangın sezonu</h2>
        <p className="mb-3">
          2025, 2021&apos;den sonraki en ağır yangın yılıydı: 3.224 orman yangınında 81.473 hektar orman zarar gördü.
          İzmir, Bilecik ve Karabük&apos;teki büyük yangınları, uydunun gördüğü kümeleri ve il sıralamasını{' '}
          <Link href="/orman-yanginlari-2025" className="text-[#EF9F27] underline">
            2025 yıl özetinde
          </Link>{' '}
          ayrıntılı olarak anlattık.
        </p>


        <h2 className="text-xl font-bold text-[#f4f2ec] mt-8 mb-3">Yangınlar hangi canlıları tehdit ediyor?</h2>
        <p className="mb-3">
          Bir yangında yalnızca ağaçlar yanmaz; orman, içindeki hayvanlar, kuşlar, böcekler ve mantarlarla birlikte
          bir bütündür. TÜBA&apos;nın orman yangınları kitabındaki Gündoğdu ve Sarı (2021) çalışması, hangi canlıların
          daha çok zarar gördüğünü şöyle özetliyor:
        </p>
        <ul className="list-disc pl-5 space-y-1 mb-3">
          <li>
            <strong className="text-[#f4f2ec]">En çok zarar görenler:</strong>{' '}Hareket kabiliyeti sınırlı olanlar. Tavşan
            ve fare gibi küçük memeliler, sürüngenler ve bazı kuşlar. Bitkilerin üzerinde yaşayan küçük canlılar,
            toprak içinde yaşayanlardan daha çok etkilenir.
          </li>
          <li>
            <strong className="text-[#f4f2ec]">Kuşlarda en savunmasız olanlar:</strong>{' '}Yerde yuva yapan türler ve henüz
            uçamayan yavrular. Yangın yavru büyütme dönemine denk gelirse kayıp artar.
          </li>
          <li>
            <strong className="text-[#f4f2ec]">Daha az etkilenenler:</strong>{' '}Geyik, karaca, yaban domuzu ve ayı gibi
            büyük memeliler ile kuşların çoğu, yanmamış alanlara kaçabilir.
          </li>
          <li>
            <strong className="text-[#f4f2ec]">Asıl uzun vadeli zarar:</strong>{' '}Yaşam alanının yok olması. Çalışmaya göre
            yangının yol açtığı habitat değişikliği, hayvan topluluklarını yangın anından çok daha derinden etkiler.
            Yüksek şiddetli tepe yangınları, düşük şiddetli örtü yangınlarına göre çok daha büyük değişiklik yaratır.
          </li>
        </ul>
        <p className="mb-3">
          Türkiye&apos;den somut bir örnek <strong className="text-[#f4f2ec]">karakulak</strong>. Muğla Sıtkı Koçman
          Üniversitesi&apos;nden yaban hayatı uzmanı Dr. Yasin İlemin&apos;in Anadolu Ajansı&apos;na 2022&apos;de
          anlattığına göre Türkiye&apos;de yalnızca güneybatı Anadolu&apos;da yaşayan ve yaklaşık 3 bin bireylik bir
          popülasyonu olan karakulağın beslendiği ve ürediği kızılçam ve maki alanları büyük yangınlarda ağır hasar
          gördü. İlemin, Marmaris&apos;te karakulak habitatının neredeyse yüzde 40&apos;ının kaybedildiğini belirtti.
        </p>
        <p className="mb-3">
          Uzmanlar yangından sonra da yapılabilecekler olduğunu vurguluyor. Gündoğdu ve Sarı, yanan alanlarda hızla
          yapay suluklar kurulmasını, kovuklu yaşlı ağaçların ve devrik gövdelerin bir kısmının yuva için sahada
          bırakılmasını ve ağaçlandırmada meyveli çalıların desteklenmesini öneriyor.
        </p>

        <section className="mt-8 p-4 bg-[#3a1f1d] border border-[#7b3531] rounded-lg">
          <p className="text-[#f4f2ec]">
            Yangınların yüzde 86&apos;sı insan kaynaklı. Ormana yakın yerde ateş yakmayın, duman ya da alev gördüğünüzde
            beklemeden <strong>112</strong>&apos;yi arayın. Hazırlık için{' '}
            <Link href="/rehber/yangin-hazirlik-cantasi" className="underline">acil durum çantası</Link>{' '}ve{' '}
            <Link href="/rehber/evi-orman-yanginina-hazirlamak" className="underline">evi yangına hazırlama</Link>{' '}
            rehberlerimize bakın.
          </p>
        </section>

        <YontemNotu ozet={ozet} />

        <section className="mt-8">
          <h2 className="text-lg font-bold text-[#f4f2ec] mb-2">Kaynaklar</h2>
          <ol className="list-decimal pl-5 space-y-1 text-xs">
            {KAYNAKLAR.map((k) => (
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
