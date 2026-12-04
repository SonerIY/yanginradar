import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/ui/Navbar'
import AdLeaderboard from '@/components/ads/AdLeaderboard'

export const metadata: Metadata = {
  title: 'Orman Yangını Sözlüğü: Terimler ve Anlamları | YangınRadar',
  description:
    'Baş yangını, tepe yangını, sıçrama, baca etkisi, FRP, VIIRS, FWI... Orman yangını haberlerinde ve haritamızda geçen terimlerin sade Türkçe açıklamaları.',
  alternates: { canonical: 'https://yanginradar.com/sozluk' },
}

type Terim = { t: string; d: string; link?: { href: string; ad: string } }

const GRUPLAR: { baslik: string; terimler: Terim[] }[] = [
  {
    baslik: 'Yangın davranışı',
    terimler: [
      {
        t: 'Yangın davranışı üçgeni',
        d: 'Bir yangının nasıl yayılacağını belirleyen üç unsur: yakıt (yanıcı madde), hava ve topoğrafya. Yanma için gereken ısı, oksijen ve yakıttan oluşan “yangın üçgeni”nden farklıdır.',
        link: { href: '/rehber/orman-yangini-nasil-yayilir', ad: 'Orman yangını nasıl yayılır?' },
      },
      {
        t: 'Yanıcı madde (yakıt)',
        d: 'Yanabilen tüm canlı ve ölü bitki örtüsü: ağaçlar, çalılar, otlar, yere dökülmüş yapraklar, kuru dallar. Nemi, kimyasal yapısı ve yoğunluğu ne kadar kolay tutuşacağını belirler.',
      },
      {
        t: 'İnce yanıcı madde',
        d: 'Kuru ot, yaprak ve ince dal gibi küçük çaplı yakıtlar. Hızla kurur ve hızla tutuşur; nemlerinin düşük olması yangın çıkma olasılığını artırır.',
      },
      {
        t: 'Yanıcı madde sürekliliği',
        d: 'Bitki örtüsünün yatayda (yan yana) ve dikeyde (yerden ağaç tacına) kesintisiz uzanması. Süreklilik yangının yayılma hızını ve yönünü etkiler; yangınla mücadelede bu süreklilik kırılmaya çalışılır.',
      },
      {
        t: 'Baş yangını',
        d: 'Yangının rüzgârın ya da eğimin ittiği yönde ilerleyen bölümü. Yayılma hızının en yüksek olduğu kısımdır.',
      },
      {
        t: 'Yan yangını',
        d: 'Baş yangınının ilerleme yönüne dik ya da eğik ilerleyen kenarlar. Rüzgâr döndüğünde bir yan, baş yangınına dönüşebilir.',
      },
      {
        t: 'Arka yangını',
        d: 'Baş yangınının tersine ilerleyen, yayılma hızının en düşük olduğu bölüm.',
      },
      {
        t: 'Örtü yangını',
        d: 'Orman zeminindeki ölü örtüyü, otları ve alçak çalıları yakarak ilerleyen yangın. Ağaç taçlarına ulaşmadan yayılır.',
      },
      {
        t: 'Tepe yangını',
        d: 'Alevlerin ağaçların tepe (taç) kısmına ulaşıp taçtan taca ilerlediği yangın. Söndürülmesi en zor yangın tiplerindendir.',
      },
      {
        t: 'Sıçrama (nokta yangını)',
        d: 'Yanan kabuk, yaprak ve kozalakların rüzgârla ya da yükselen sıcak havayla taşınıp ana yangından uzakta yeni yangınlar başlatması. Kararsız havada bu parçalar kilometrelerce uzağa ulaşabilir.',
      },
      {
        t: 'Baca etkisi',
        d: 'Dar vadilerde ve dik yarlarda sıcak hava ile alevlerin bir bacadaki gibi hızla yukarı çekilmesi. Bu yerlerde yangın beklenenden çok daha hızlı ilerleyebilir.',
      },
      {
        t: 'Bakı',
        d: 'Bir yamacın baktığı yön. Türkiye’de güneye bakan yamaçlar daha çok güneş alır, daha kuru olur ve daha kolay tutuşur; kuzey bakılar daha gölgeli ve nemlidir.',
      },
      {
        t: 'Nispi nem',
        d: 'Havadaki su buharının, o sıcaklıkta havanın taşıyabileceği en yüksek miktara oranı. Nem düştükçe yakıtlar kurur ve yangın daha hızlı yayılır; nem genellikle sıcaklığın en yüksek olduğu öğleden sonra saatlerinde en düşük seviyesine iner.',
      },
      {
        t: 'Kararsız hava',
        d: 'Yükselen hava hareketlerinin kolayca geliştiği atmosfer durumu. Yangın üzerinde güçlü dikey akımlar oluşturabilir ve yanan parçaların uzağa taşınmasını kolaylaştırır.',
      },
    ],
  },
  {
    baslik: 'Uydu ve veri',
    terimler: [
      {
        t: 'FIRMS',
        d: 'NASA’nın uydulardan elde edilen aktif yangın tespitlerini dünya genelinde yaklaşık gerçek zamanlı ve ücretsiz olarak yayımladığı sistem (Fire Information for Resource Management System). YangınRadar haritasındaki noktaların kaynağıdır.',
        link: { href: '/rehber/uydu-yangin-tespiti-nasil-calisir', ad: 'Uydular yangını nasıl tespit ediyor?' },
      },
      {
        t: 'VIIRS',
        d: 'NOAA-20 ve NOAA-21 gibi uydularda bulunan, yeryüzünü görünür ışık ve kızılötesi kanallarda tarayan sensör. Yangın tespitinde kullanılan kanallarının çözünürlüğü yaklaşık 375 metredir.',
      },
      {
        t: 'Aktif yangın tespiti',
        d: 'Uydunun bir piksel alanında çevresine göre belirgin biçimde sıcak bir yüzey algılaması. Her tespit bir yangın değildir; sanayi tesisleri ve anız yakımları da tespit üretebilir.',
      },
      {
        t: 'Güven düzeyi',
        d: 'Bir tespitin gerçek bir ısı kaynağı olma olasılığını gösteren sınıflandırma (düşük, orta, yüksek). YangınRadar düşük güvenli tespitleri göstermez; kırmızı noktalar yüksek, turuncu noktalar orta güvenlidir.',
      },
      {
        t: 'FRP (yangın ışınım gücü)',
        d: 'Tespit edilen ısı kaynağının yaydığı enerji, megavat (MW) cinsinden. Genellikle yanmanın şiddetiyle ilişkilidir; ancak yeni başlayan bir yangın da düşük FRP ile görünebilir.',
      },
      {
        t: 'FWI (Yangın Hava İndeksi)',
        d: 'Kanada’da geliştirilen ve hava verilerinden yangın tehlikesini hesaplayan indeks. Avrupa Orman Yangını Bilgi Sistemi (EFFIS) 2007’den bu yana Avrupa genelinde tehlikeyi bu sistemle değerlendirir.',
      },
      {
        t: 'EFFIS',
        d: 'Avrupa Komisyonu Ortak Araştırma Merkezi’nin yürüttüğü Avrupa Orman Yangını Bilgi Sistemi. Türkiye’yi de kapsayan yangın tehlike tahminleri ve yanmış alan verileri yayımlar.',
      },
      {
        t: 'MEUS',
        d: 'Meteoroloji Genel Müdürlüğü’nün geliştirdiği Orman Yangınları Meteorolojik Erken Uyarı Sistemi. Sıcaklık, nem ve rüzgâr tahminlerinden orman yangını tehlike haritaları üretir.',
      },
    ],
  },
  {
    baslik: 'Korunma ve müdahale',
    terimler: [
      {
        t: 'Yangın emniyet yolu ve şeridi',
        d: 'Yanıcı maddenin sürekliliğini kırmak ve ekiplerin ulaşımını sağlamak için ormanda açılan yol ve bitki örtüsünden arındırılmış şeritler. Şiddetli rüzgârda yangın bu engelleri aşabilir.',
      },
      {
        t: 'Anız yakma',
        d: 'Hasattan sonra tarlada kalan sap ve artıkların yakılması. Yasaktır; kontrolden çıkıp orman yangınlarına yol açabilir ve uydu haritasında ısı tespiti olarak görünür.',
      },
      {
        t: 'Savunulabilir alan',
        d: 'Evin çevresinde yanıcı maddenin azaltıldığı, yangının eve ulaşmasını zorlaştıran ve ekiplerin müdahalesini kolaylaştıran bölge. Genellikle evden uzaklaştıkça üç kuşağa ayrılır.',
        link: { href: '/rehber/evi-orman-yanginina-hazirlamak', ad: 'Evi orman yangınına hazırlamak' },
      },
      {
        t: 'Tahliye',
        d: 'Tehlike altındaki bir bölgeden insanların güvenli bir yere çıkarılması. Yetkililerin tahliye çağrısına beklemeden uyulmalıdır.',
        link: { href: '/rehber/orman-yangini-gorunce-ne-yapmali', ad: 'Orman yangını görünce ne yapmalı?' },
      },
      {
        t: '112 ve 177',
        d: '112 Acil Çağrı Merkezi’nin numarasıdır. 177 Orman Yangını İhbar Hattı’dır. Bir yangın gördüğünüzde beklemeden arayın.',
      },
    ],
  },
]

const KAYNAKLAR = [
  { ad: 'Meteoroloji Genel Müdürlüğü — Orman Yangınları ve Meteoroloji', url: 'https://mgm.gov.tr/FILES/genel/sss/ormanyangini.pdf' },
  { ad: 'Meteoroloji Genel Müdürlüğü — MEUS', url: 'https://www.mgm.gov.tr/FILES/genel/brosurler/orman-yangin.pdf' },
  { ad: 'KTÜ Orman Koruma Dersi — Orman Yangın Davranışı', url: 'https://www.ktu.edu.tr/dosyalar/15_01_02_cf70b.pdf' },
  { ad: 'U.S. National Park Service — Wildland Fire Behavior', url: 'https://www.nps.gov/articles/wildland-fire-behavior.htm' },
  { ad: 'EFFIS — Fire Danger Forecast', url: 'https://effis.jrc.ec.europa.eu/about-effis/technical-background/fire-danger-forecast' },
  { ad: 'NASA Earthdata — FIRMS', url: 'https://www.earthdata.nasa.gov/faq/firms-faq' },
]

function terimId(t: string) {
  return t
    .toLocaleLowerCase('tr-TR')
    .replace(/ı/g, 'i').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's').replace(/ö/g, 'o').replace(/ç/g, 'c')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export default function SozlukPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    name: 'Orman Yangını Sözlüğü',
    url: 'https://yanginradar.com/sozluk',
    hasDefinedTerm: GRUPLAR.flatMap((g) =>
      g.terimler.map((x) => ({
        '@type': 'DefinedTerm',
        name: x.t,
        description: x.d,
        url: `https://yanginradar.com/sozluk#${terimId(x.t)}`,
      })),
    ),
  }

  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />
      <AdLeaderboard />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="max-w-3xl w-full mx-auto px-4 py-8 text-sm leading-relaxed">
        <h1 className="text-3xl font-extrabold text-[#f4f2ec] mb-2">Orman Yangını Sözlüğü</h1>
        <p className="text-[#a3a09a] mb-6">
          Yangın haberlerinde, resmî açıklamalarda ve haritamızda geçen terimlerin kısa açıklamaları.
          Konuları daha ayrıntılı anlatan yazılar için{' '}
          <Link href="/rehber" className="text-[#EF9F27] underline">Rehber</Link> bölümüne bakın.
        </p>

        <nav className="mb-8 flex flex-wrap gap-2 text-xs" aria-label="Sözlük bölümleri">
          {GRUPLAR.map((g) => (
            <a key={g.baslik} href={`#${terimId(g.baslik)}`} className="px-3 py-1 rounded-full bg-[#262624] border border-[#3f3f3c] text-[#f4f2ec] hover:border-[#EF9F27]">
              {g.baslik}
            </a>
          ))}
        </nav>

        {GRUPLAR.map((g) => (
          <section key={g.baslik} id={terimId(g.baslik)} className="mb-8 scroll-mt-20">
            <h2 className="text-lg font-bold text-[#EF9F27] mb-3">{g.baslik}</h2>
            <dl className="space-y-4">
              {g.terimler.map((x) => (
                <div key={x.t} id={terimId(x.t)} className="scroll-mt-20 border-l-2 border-[#3f3f3c] pl-4">
                  <dt className="font-bold text-[#f4f2ec]">{x.t}</dt>
                  <dd className="text-[#a3a09a] mt-1">
                    {x.d}
                    {x.link && (
                      <>
                        {' '}
                        <Link href={x.link.href} className="text-[#EF9F27] underline">
                          {x.link.ad} →
                        </Link>
                      </>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}

        <section className="mt-10 pt-6 border-t border-[#3f3f3c]">
          <h2 className="text-sm font-extrabold text-[#f4f2ec] uppercase mb-2">Kaynaklar</h2>
          <ul className="text-xs text-[#a3a09a] space-y-1 list-disc pl-5">
            {KAYNAKLAR.map((k) => (
              <li key={k.url}>
                <a href={k.url} target="_blank" rel="noopener noreferrer" className="hover:text-[#f4f2ec] underline">
                  {k.ad}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  )
}
