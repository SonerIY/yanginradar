import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/ui/Navbar'
import AdLeaderboard from '@/components/ads/AdLeaderboard'
import UyduBolumu, { YontemNotu, type Donem, type YilOzeti } from '@/components/yil-ozeti/UyduBolumu'
import ozetJson from '@/lib/data/yil-ozeti-2025.json'

const ozet = ozetJson as YilOzeti
const URL_ = 'https://yanginradar.com/orman-yanginlari-2025'

export const metadata: Metadata = {
  title: "2025'te Türkiye'de Orman Yangınları: İzmir, Bilecik, Karabük ve Yıl Özeti | YangınRadar",
  description:
    "2025'te Türkiye'de 3.224 orman yangınında 81.473 hektar orman zarar gördü. İzmir Çeşme, Seferihisar ve Ödemiş, Bilecik ve Karabük yangınları; uydunun gördüğü en büyük yangınlar ve en çok etkilenen iller.",
  alternates: { canonical: URL_ },
  openGraph: {
    title: "2025'te Türkiye'de Orman Yangınları: Yıl Özeti",
    description: 'Resmî bilanço, büyük yangınlar, uydu verisi ve en çok etkilenen iller.',
    type: 'article',
    locale: 'tr_TR',
    url: URL_,
  },
}

// Olay kronolojisinden iki dalga (kümenin başlangıcı bu aralıkta olmalı)
const DALGALAR: Donem[] = [
  { ad: 'Haziran sonu – Temmuz başı: İzmir ve Bilecik', bas: '2025-06-25', bit: '2025-07-05' },
  { ad: 'Temmuz sonu: ikinci dalga', bas: '2025-07-20', bit: '2025-07-28' },
]

const KAYNAKLAR = [
  {
    ad: 'Orman Genel Müdürlüğü — 2025 Yılı Faaliyet Raporu',
    url: 'https://www.ogm.gov.tr/tr/e-kutuphane-sitesi/FaaliyetRaporu/2025%20-%20Orman%20Genel%20M%C3%BCd%C3%BCrl%C3%BC%C4%9F%C3%BC%20Faaliyet%20Raporu.pdf',
  },
  {
    ad: "Habertürk (5 Kasım 2026) — Bakan Yumaklı, Türkiye'de orman yangınlarının yüzde 35 azaldığını açıkladı (2025 karşılaştırma rakamları)",
    url: 'https://www.haberturk.com/gundem/bakan-yumakli-turkiye-de-orman-yanginlarinin-yuzde-35-azaldigini-acikladi-3925222',
  },
  {
    ad: 'Yayla Haber (30 Temmuz 2025) — OGM verilerine göre 1 Ocak–31 Temmuz 2025 il sıralaması',
    url: 'https://www.yaylahaber.com.tr/2025te-kac-hektar-orman-yandi-orman-genel-mudurlugu-son-verileri-acikladi',
  },
  {
    ad: "Anadolu Ajansı (2 Temmuz 2025) — Bakan Yumaklı: İzmir, Manisa, Hatay ve Bilecik'in 6 bölgesinde yangınlar kontrol altına alındı",
    url: 'https://www.aa.com.tr/tr/gundem/bakan-yumakli-izmir-manisa-hatay-ve-bilecikin-6-bolgesinde-yanginlar-tamamen-kontrol-altina-alindi/3619490',
  },
  {
    ad: 'TRT Haber — Bilecik ve İzmir afet bölgesi ilan edildi',
    url: 'https://www.trthaber.com/haber/gundem/bilecik-ve-izmir-afet-bolgesi-ilan-edildi-914902.html',
  },
  {
    ad: 'Vikipedi — 2025 Türkiye orman yangınları (olay tarihleri ve can kayıpları için derleme)',
    url: 'https://tr.wikipedia.org/wiki/2025_T%C3%BCrkiye_orman_yang%C4%B1nlar%C4%B1',
  },
  { ad: 'NASA FIRMS — VIIRS aktif yangın verisi (Suomi NPP, standart arşiv)', url: 'https://firms.modaps.eosdis.nasa.gov/' },
]

export default function YilOzeti2025() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: "2025'te Türkiye'de Orman Yangınları: Yıl Özeti",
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
          <span className="text-[#f4f2ec]">2025 yıl özeti</span>
        </nav>

        <h1 className="text-3xl md:text-4xl font-extrabold text-[#f4f2ec] mb-3">
          2025&apos;te Türkiye&apos;de Orman Yangınları: Yıl Özeti
        </h1>
        <p className="mb-6">
          2025, Türkiye&apos;de 2021&apos;den bu yana en çok orman alanının yandığı yıl oldu. Bu sayfada resmî bilançoyu,
          sezonun büyük yangınlarını ve NASA uydusunun o yıl Türkiye üzerinde gördüklerini bir araya getirdik.{' '}
          <Link href="/orman-yanginlari-2026" className="text-[#EF9F27] underline">2026 yıl özetinde</Link>{' '}iki yılı
          karşılaştırdık.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {[
            ['Orman yangını', '3.224', 'text-[#f4f2ec]'],
            ['Zarar gören orman', '81.473 ha', 'text-[#E24B4A]'],
            ['Kırsal alan yangını', '4.285', 'text-[#EF9F27]'],
            ['En çok yanan il', 'İzmir', 'text-[#f4f2ec]'],
          ].map(([e, d, c]) => (
            <div key={e} className="bg-[#262624] border border-[#3f3f3c] rounded-lg p-4">
              <div className="text-[11px] font-extrabold uppercase">{e}</div>
              <div className={`text-2xl font-bold mt-1 ${c}`}>{d}</div>
            </div>
          ))}
        </div>

        <h2 className="text-xl font-bold text-[#f4f2ec] mt-8 mb-3">Resmî bilanço</h2>
        <p className="mb-3">
          OGM&apos;nin 2025 faaliyet raporuna göre 2025&apos;te <strong className="text-[#f4f2ec]">3.224 orman yangını</strong>{' '}
          çıktı ve <strong className="text-[#f4f2ec]">81.473 hektar</strong>{' '}orman zarar gördü. Bu, 139.503 hektarın
          yandığı 2021&apos;den sonraki en ağır yıldı. Tarım ve Orman Bakanlığı&apos;nın 2026 karşılaştırmasına göre aynı
          yıl ayrıca 4.285 kırsal alan yangınına müdahale edildi.
        </p>
        <p className="mb-3">
          Rapora göre yangınların 1.774&apos;ü ihmal, dikkatsizlik ya da kazadan, 160&apos;ı kasıttan, 278&apos;i doğal
          nedenlerden çıktı; 1.012&apos;sinin nedeni belirlenemedi.
        </p>
        <p className="mb-2">
          OGM verilerini aktaran bir habere göre 1 Ocak–31 Temmuz 2025 arasında en çok orman alanı yanan iller şunlardı:
        </p>
        <ol className="list-decimal pl-5 space-y-0.5 mb-3">
          <li><Link href="/il/izmir" className="text-[#EF9F27] underline">İzmir</Link>: 10.854 ha</li>
          <li><Link href="/il/bilecik" className="text-[#EF9F27] underline">Bilecik</Link>: 8.268 ha</li>
          <li><Link href="/il/karabuk" className="text-[#EF9F27] underline">Karabük</Link>: 5.712 ha</li>
          <li><Link href="/il/manisa" className="text-[#EF9F27] underline">Manisa</Link>: 4.431 ha</li>
          <li><Link href="/il/bursa" className="text-[#EF9F27] underline">Bursa</Link>: 3.654 ha</li>
        </ol>

        <h2 className="text-xl font-bold text-[#f4f2ec] mt-8 mb-3">Sezonun büyük yangınları</h2>
        <ul className="list-disc pl-5 space-y-2 mb-3">
          <li>
            <strong className="text-[#f4f2ec]">Haziran sonu, İzmir:</strong>{' '}Seferihisar&apos;daki yangın 29 Haziran&apos;da
            Menderes sınırına ulaştı. 2 Temmuz&apos;da Çeşme&apos;de çıkan yangın ertesi gün, aynı gün başlayan Ödemiş
            yangını 5 Temmuz&apos;da kontrol altına alındı.
          </li>
          <li>
            <strong className="text-[#f4f2ec]">2 Temmuz:</strong>{' '}Bakan Yumaklı, İzmir, Manisa, Hatay ve Bilecik&apos;te 6
            bölgedeki yangınların tamamen kontrol altına alındığını açıkladı.
          </li>
          <li>
            <strong className="text-[#f4f2ec]">23 Temmuz, Eskişehir Seyitgazi:</strong>{' '}Rüzgârla yön değiştiren alevler
            arasında kalan 5 orman işçisi ve 5 AKUT gönüllüsü hayatını kaybetti.
          </li>
          <li>
            <strong className="text-[#f4f2ec]">Temmuz sonu:</strong>{' '}Karabük, Bursa ve Antalya&apos;da ikinci dalga
            yaşandı. İzmir ve Bilecik &quot;genel hayata etkili afet bölgesi&quot; ilan edildi.
          </li>
        </ul>

        <UyduBolumu
          ozet={ozet}
          donemler={DALGALAR}
          donemGiris="Uydu verisi, sezonun iki dalgasındaki büyük yangınları açıkça gösteriyor. İzmir'deki üç küme Seferihisar, Çeşme ve Ödemiş yangınlarının bölgelerine denk geliyor."
          ayNotu={
            <>
              Haziran ve Temmuz&apos;daki tepe, orman yangınlarının yoğunlaştığı döneme denk geliyor. Sonbahar ve kış
              aylarındaki tespitlerin büyük bölümü ise Güneydoğu Anadolu&apos;daki tarla artığı yakmalarından geliyor.
            </>
          }
          ilNotu={
            <>
              Şanlıurfa, Mardin ve Diyarbakır&apos;daki tespitlerin çoğu tarım alanlarındadır. Orman yangınlarının
              ağırlığını gösteren il sıralaması yukarıdaki resmî yanan alan listesidir; uydu listesinde İzmir&apos;in
              üst sıralarda olması bunu doğruluyor.
            </>
          }
        />

        <h2 className="text-xl font-bold text-[#f4f2ec] mt-8 mb-3">Yangınlar canlıları nasıl etkiliyor?</h2>
        <p className="mb-3">
          Yangınların yaban hayatına etkisini, en savunmasız türleri ve karakulak örneğini{' '}
          <Link href="/orman-yanginlari-2026" className="text-[#EF9F27] underline">2026 yıl özetinde</Link>{' '}anlattık.
          2012&apos;den bu yana her yılın özeti için{' '}
          <Link href="/orman-yanginlari" className="text-[#EF9F27] underline">yıllara göre orman yangınları</Link>{' '}
          sayfasına,{' '}
          <Link href="/orman-yanginlari-2024" className="text-[#EF9F27] underline">2024</Link>{' '}ve{' '}
          <Link href="/orman-yanginlari-2021" className="text-[#EF9F27] underline">2021</Link>{' '}özetlerine; yangınla
          mücadele kapasitesi için{' '}
          <Link href="/rehber/turkiyenin-orman-yangini-mucadele-envanteri" className="text-[#EF9F27] underline">
            Türkiye&apos;nin yangınla mücadele envanteri
          </Link>{' '}
          yazımıza bakabilirsiniz.
        </p>

        <section className="mt-8 p-4 bg-[#3a1f1d] border border-[#7b3531] rounded-lg">
          <p className="text-[#f4f2ec]">
            Yangınların çoğu insan kaynaklı. Ormana yakın yerde ateş yakmayın, duman ya da alev gördüğünüzde beklemeden{' '}
            <strong>112</strong>&apos;yi arayın.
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
