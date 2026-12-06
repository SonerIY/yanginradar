import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/ui/Navbar'
import AdLeaderboard from '@/components/ads/AdLeaderboard'
import AdInArticle from '@/components/ads/AdInArticle'
import MonthlyTrendChart from '@/components/charts/MonthlyTrendChart'
import ozet from '@/lib/data/yil-ozeti-2026.json'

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

const AYLAR = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara']
const AY_TAM = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık']

function tarih(d: string): string {
  const [, m, g] = d.split('-')
  return `${Number(g)} ${AY_TAM[Number(m) - 1]}`
}
function aralik(a: string, b: string): string {
  return a === b ? tarih(a) : `${tarih(a)} – ${tarih(b)}`
}
const sayi = (n: number) => n.toLocaleString('tr-TR')

// Bakanlığın açıkladığı iki yoğun dönem (5 Kasım 2026)
const YOGUN_DONEMLER = [
  { ad: '29–31 Temmuz', bas: '2026-07-28', bit: '2026-08-01' },
  { ad: '7–8 Eylül', bas: '2026-09-06', bit: '2026-09-09' },
]

type Olay = (typeof ozet.enBuyukOlaylar)[number]
// Kümenin başlangıcı yoğun dönemin içine düşüyorsa (haftalarca süren tarım kümelerini dışarıda bırakır)
const donemdeMi = (o: Olay, d: (typeof YOGUN_DONEMLER)[number]) => o.baslangic >= d.bas && o.baslangic <= d.bit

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
  const aylik = ozet.aylik.map((count, i) => ({ month: AYLAR[i], count }))
  const enYogunAy = ozet.aylik.indexOf(Math.max(...ozet.aylik))
  const ilMax = ozet.iller[0]?.tespit ?? 1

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
          <Link href="/arsiv" className="hover:text-[#f4f2ec]">Arşiv</Link>
          <span className="mx-2">/</span>
          <span className="text-[#f4f2ec]">2026 yıl özeti</span>
        </nav>

        <h1 className="text-3xl md:text-4xl font-extrabold text-[#f4f2ec] mb-3">
          2026&apos;da Türkiye&apos;de Orman Yangınları: Yıl Özeti
        </h1>
        <p className="mb-6">
          2026 yangın sezonunu iki kaynaktan derledik: Tarım ve Orman Bakanlığı&apos;nın açıkladığı resmî bilanço ve
          YangınRadar&apos;ın Mayıs 2026&apos;dan bu yana kaydettiği NASA uydu tespitleri. Karşılaştırma için 2025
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
          yıl boyunca <strong className="text-[#f4f2ec]">2.111 orman yangınına</strong> ve{' '}
          <strong className="text-[#f4f2ec]">4.108 kırsal alan yangınına</strong>, toplamda 6.219 yangına müdahale
          edildi. Yangınlardan etkilenen orman alanı <strong className="text-[#f4f2ec]">24.527 hektar</strong> oldu.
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

        <h2 className="text-xl font-bold text-[#f4f2ec] mt-8 mb-3">Uydunun gözünden 2026</h2>
        <p className="mb-3">
          YangınRadar, {tarih(ozet.ilkTarih)} {ozet.yil}&apos;dan bu yana NASA&apos;nın VIIRS uydularının Türkiye üzerinde
          gördüğü her ısı noktasını kaydediyor. Bu dönemde{' '}
          <strong className="text-[#f4f2ec]">{sayi(ozet.tumTespit)} tespit</strong> birikti. Bunların{' '}
          {sayi(ozet.sabitKaynakTespit)}&apos;i, haftalarca aynı noktada ısı veren {ozet.sabitKaynakNokta} sabit kaynaktan
          (sanayi tesisleri, santraller) geliyor; bunları ayıkladık. Geriye kalan{' '}
          <strong className="text-[#f4f2ec]">{sayi(ozet.tespit)} tespit</strong> en çok{' '}
          {AY_TAM[enYogunAy]} ayında görüldü.
        </p>
        <section className="bg-[#262624] border border-[#3f3f3c] rounded-lg p-4 mb-3">
          <h3 className="text-sm font-extrabold text-[#f4f2ec] uppercase mb-3">Aylara göre uydu tespitleri</h3>
          <MonthlyTrendChart data={aylik} />
        </section>
        <p className="mb-3">
          Grafikte Eylül ve Ekim&apos;in Temmuz–Ağustos&apos;tan yüksek çıkması şaşırtabilir. Bunun nedeni hasat sonrası
          anız ve tarla artığı yakmalarıdır. Güneydoğu Anadolu ve Çukurova&apos;da bu dönemde binlerce küçük tarım
          yangını görülür. Uydu orman yangını ile tarla yangınını ayırt edemez, yalnızca ısıyı görür. Ayrıntısı{' '}
          <Link href="/rehber/uydu-yangin-tespiti-nasil-calisir" className="text-[#EF9F27] underline">
            uydu tespitleri nasıl okunur
          </Link>{' '}
          yazımızda.
        </p>

        <h3 className="text-lg font-bold text-[#f4f2ec] mt-6 mb-2">Yoğun günlerde uydunun gördüğü büyük yangınlar</h3>
        <p className="mb-3">
          Bakanlığın açıkladığı iki yoğun dönemde, uydu verisinde birbirine yakın tespitlerden oluşan büyük kümeler
          öne çıkıyor. &quot;Görüldüğü gün&quot;, uydunun o bölgede ısı algıladığı gün sayısıdır; resmî söndürme süresi
          değildir, ama yangının kabaca ne kadar sürdüğünü gösterir.
        </p>
        {YOGUN_DONEMLER.map((d) => {
          const liste = ozet.enBuyukOlaylar.filter((o) => donemdeMi(o, d))
          if (liste.length === 0) return null
          return (
            <div key={d.ad} className="mb-4">
              <h4 className="font-bold text-[#EF9F27] mb-1">{d.ad}</h4>
              <ul className="list-disc pl-5 space-y-1">
                {liste.map((o) => (
                  <li key={`${o.lat},${o.lon}`}>
                    <OlayIller o={o} />: {aralik(o.baslangic, o.bitis)}, {o.gorulenGun} gün görüldü,{' '}
                    {sayi(o.tespit)} tespit ({o.yuksekGuven} yüksek güvenli), en yüksek ışınım gücü {o.enYuksekFrp} MW.
                  </li>
                ))}
              </ul>
            </div>
          )
        })}

        <AdInArticle />

        <h3 className="text-lg font-bold text-[#f4f2ec] mt-6 mb-2">Yılın en büyük 15 ısı kümesi</h3>
        <p className="mb-3">
          Aşağıdaki liste, kapladığı alana göre (farklı uydu piksellerinin sayısı) sıralanmış en büyük kümeleri
          gösteriyor. Bir bölümü orman yangını, bir bölümü tarım alanı yangınıdır. Haziran ve Eylül–Ekim&apos;de
          Güneydoğu ve Çukurova&apos;daki kümeler büyük olasılıkla anız yakmadır.
        </p>
        <div className="overflow-x-auto mb-3">
          <table className="w-full text-left border border-[#3f3f3c] text-xs">
            <thead className="bg-[#262624] text-[#f4f2ec]">
              <tr>
                <th className="p-2">İl</th>
                <th className="p-2">Tarih</th>
                <th className="p-2">Görüldüğü gün</th>
                <th className="p-2">Tespit</th>
                <th className="p-2">En yüksek FRP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#3f3f3c]">
              {ozet.enBuyukOlaylar.map((o) => (
                <tr key={`${o.lat},${o.lon},${o.baslangic}`}>
                  <td className="p-2"><OlayIller o={o} /></td>
                  <td className="p-2 whitespace-nowrap">{aralik(o.baslangic, o.bitis)}</td>
                  <td className="p-2">{o.gorulenGun}</td>
                  <td className="p-2">{sayi(o.tespit)}</td>
                  <td className="p-2">{o.enYuksekFrp} MW</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="text-lg font-bold text-[#f4f2ec] mt-6 mb-2">Uydu verisine göre en çok tespit görülen iller</h3>
        <ol className="space-y-1.5 mb-3">
          {ozet.iller.map((il, i) => (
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
          Listenin başında Mardin, Şırnak ve Şanlıurfa&apos;nın olması, buralarda büyük orman yangınları çıktığı
          anlamına gelmez; bu illerdeki tespitlerin çoğu tarım alanlarındadır. Orman yangını sayısı ve yanan alan için
          resmî rakamlar esas alınmalıdır.
        </p>

        <h2 className="text-xl font-bold text-[#f4f2ec] mt-8 mb-3">Geçen yıl: 2025 yangın sezonu</h2>
        <p className="mb-3">
          OGM&apos;nin 2025 faaliyet raporuna göre 2025&apos;te <strong className="text-[#f4f2ec]">3.224 orman yangını</strong>{' '}
          çıktı ve <strong className="text-[#f4f2ec]">81.473 hektar</strong> orman zarar gördü. Bu, 2021&apos;den
          (139.503 hektar) sonraki en ağır yıldı. Yangınların 1.774&apos;ü ihmal, dikkatsizlik ya da kazadan, 160&apos;ı
          kasıttan, 278&apos;i doğal nedenlerden çıktı; 1.012&apos;sinin nedeni belirlenemedi.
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
        <p className="mb-2">Sezonun öne çıkan olayları:</p>
        <ul className="list-disc pl-5 space-y-1 mb-3">
          <li>
            <strong className="text-[#f4f2ec]">Haziran sonu, İzmir:</strong> Seferihisar&apos;daki yangın 29 Haziran&apos;da
            Menderes sınırına ulaştı. 2 Temmuz&apos;da Çeşme&apos;de çıkan yangın ertesi gün, aynı gün başlayan
            Ödemiş yangını 5 Temmuz&apos;da kontrol altına alındı.
          </li>
          <li>
            <strong className="text-[#f4f2ec]">2 Temmuz:</strong> Bakan Yumaklı, İzmir, Manisa, Hatay ve Bilecik&apos;te 6
            bölgedeki yangınların tamamen kontrol altına alındığını açıkladı.
          </li>
          <li>
            <strong className="text-[#f4f2ec]">23 Temmuz, Eskişehir Seyitgazi:</strong> Rüzgârla yön değiştiren alevler
            arasında kalan 5 orman işçisi ve 5 AKUT gönüllüsü hayatını kaybetti.
          </li>
          <li>
            <strong className="text-[#f4f2ec]">Temmuz sonu:</strong> Karabük, Bursa ve Antalya&apos;da ikinci dalga
            yaşandı. İzmir ve Bilecik &quot;genel hayata etkili afet bölgesi&quot; ilan edildi.
          </li>
        </ul>
        <p className="mb-3">
          2025 ve öncesindeki yılların tablosu için{' '}
          <Link href="/rehber/turkiyenin-orman-yangini-mucadele-envanteri" className="text-[#EF9F27] underline">
            Türkiye&apos;nin yangınla mücadele envanteri
          </Link>{' '}
          yazımıza bakabilirsiniz.
        </p>

        <h2 className="text-xl font-bold text-[#f4f2ec] mt-8 mb-3">Yangınlar hangi canlıları tehdit ediyor?</h2>
        <p className="mb-3">
          Bir yangında yalnızca ağaçlar yanmaz; orman, içindeki hayvanlar, kuşlar, böcekler ve mantarlarla birlikte
          bir bütündür. TÜBA&apos;nın orman yangınları kitabındaki Gündoğdu ve Sarı (2021) çalışması, hangi canlıların
          daha çok zarar gördüğünü şöyle özetliyor:
        </p>
        <ul className="list-disc pl-5 space-y-1 mb-3">
          <li>
            <strong className="text-[#f4f2ec]">En çok zarar görenler:</strong> Hareket kabiliyeti sınırlı olanlar. Tavşan
            ve fare gibi küçük memeliler, sürüngenler ve bazı kuşlar. Bitkilerin üzerinde yaşayan küçük canlılar,
            toprak içinde yaşayanlardan daha çok etkilenir.
          </li>
          <li>
            <strong className="text-[#f4f2ec]">Kuşlarda en savunmasız olanlar:</strong> Yerde yuva yapan türler ve henüz
            uçamayan yavrular. Yangın yavru büyütme dönemine denk gelirse kayıp artar.
          </li>
          <li>
            <strong className="text-[#f4f2ec]">Daha az etkilenenler:</strong> Geyik, karaca, yaban domuzu ve ayı gibi
            büyük memeliler ile kuşların çoğu, yanmamış alanlara kaçabilir.
          </li>
          <li>
            <strong className="text-[#f4f2ec]">Asıl uzun vadeli zarar:</strong> Yaşam alanının yok olması. Çalışmaya göre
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
            <Link href="/rehber/yangin-hazirlik-cantasi" className="underline">acil durum çantası</Link> ve{' '}
            <Link href="/rehber/evi-orman-yanginina-hazirlamak" className="underline">evi yangına hazırlama</Link>{' '}
            rehberlerimize bakın.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-lg font-bold text-[#f4f2ec] mb-2">Yöntem</h2>
          <p className="mb-2">
            Uydu bölümü, YangınRadar veritabanındaki yüksek ve orta güvenli VIIRS tespitlerinden üretildi (son
            güncelleme: {tarih(ozet.uretildi)} {ozet.yil}). Yaklaşık 1 km&apos;lik bir hücrede 15 ya da daha fazla farklı
            günde ısı görülen noktalar sabit kaynak sayılıp çıkarıldı. Birbirine 3 km&apos;den yakın ve en fazla 2 gün
            arayla görülen tespitler aynı küme kabul edildi. Bu bir tahmin yöntemidir: yakın iki yangın tek küme
            görünebilir, bulut ve duman bazı tespitleri gizleyebilir. Yanan alanın hektar olarak ölçümü uydu
            tespitlerinden yapılamaz, bu yüzden alan rakamları yalnızca resmî kaynaklardan verildi.
          </p>
        </section>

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

function OlayIller({ o }: { o: Olay }) {
  return (
    <>
      {o.iller.map((il, i) => (
        <span key={il.slug}>
          {i > 0 && ' / '}
          <Link href={`/il/${il.slug}`} className="text-[#f4f2ec] hover:text-[#EF9F27] underline">
            {il.ad}
          </Link>
        </span>
      ))}
    </>
  )
}
