import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/ui/Navbar'
import AdLeaderboard from '@/components/ads/AdLeaderboard'
import { CONTACT_EMAIL } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Sık Sorulan Sorular | YangınRadar',
  description:
    'YangınRadar haritası nasıl çalışır, veriler ne sıklıkla güncellenir, kırmızı ve turuncu noktalar ne anlama gelir, bildirimler nasıl açılır? Merak edilenlerin yanıtları.',
  alternates: { canonical: 'https://yanginradar.com/sss' },
}

type Soru = { s: string; c: string; ek?: React.ReactNode }

const BOLUMLER: { baslik: string; sorular: Soru[] }[] = [
  {
    baslik: 'Harita ve veriler',
    sorular: [
      {
        s: 'Haritadaki noktalar nereden geliyor?',
        c: 'Noktalar, NASA’nın FIRMS sisteminin yayımladığı aktif yangın tespitleridir. YangınRadar, NOAA-20 ve NOAA-21 uydularındaki VIIRS sensörünün verisini kullanır. Her nokta, uydunun yaklaşık 375 × 375 metrelik bir alanda normalden sıcak bir yüzey algıladığını gösterir.',
      },
      {
        s: 'Her nokta bir orman yangını mı?',
        c: 'Hayır. Uydu yangını değil ısıyı görür. Anız yakma, sanayi tesisleri, çöp yakma ve güneşi yansıtan yüzeyler de tespit üretebilir. Kırmızı noktalar yüksek güven düzeyindeki tespitlerdir ve gerçek bir yangına işaret etme olasılıkları yüksektir. Turuncu noktalar orta güvenlidir ve daha dikkatli yorumlanmalıdır.',
        ek: (
          <>
            Ayrıntılar için{' '}
            <Link href="/rehber/uydu-yangin-tespiti-nasil-calisir" className="text-[#EF9F27] underline">
              uydu tespitleri nasıl okunur
            </Link>{' '}
            yazımıza bakın.
          </>
        ),
      },
      {
        s: 'Veriler ne sıklıkla güncelleniyor?',
        c: 'YangınRadar uydu verisini ve il bazlı hava durumunu üç saatte bir otomatik olarak çeker. Uyduların Türkiye üzerinden geçtiği saatlere ve verinin işlenme süresine bağlı olarak bir yangının haritada görünmesi birkaç saat sürebilir.',
      },
      {
        s: 'Bildiğim bir yangın haritada neden görünmüyor?',
        c: 'Uydu yangın kaçırmaya yatkındır. Bulut ve yoğun duman yeryüzünü gizleyebilir, ağaç örtüsü altındaki küçük yangınlar görülmeyebilir, uydunun geçmediği saatlerde başlayıp söndürülen yangınlar hiç kaydedilmez. Haritada nokta olmaması bölgede yangın olmadığı anlamına gelmez.',
      },
      {
        s: 'FRP değeri ne anlatıyor?',
        c: 'FRP (yangın ışınım gücü), tespit edilen ısı kaynağının yaydığı enerjiyi megavat cinsinden gösterir. Yüksek değer genellikle daha şiddetli yanmaya işaret eder. Ancak düşük FRP zararsız demek değildir: yeni başlamış bir yangın da ilk geçişte düşük değerle görünebilir.',
      },
      {
        s: 'Risk skoru nasıl hesaplanıyor?',
        c: 'Her il için 0–100 arası bir skor; sıcaklık, nispi nem, rüzgâr hızı ve son 24 saatteki tespit sayısından hesaplanır. Bu, YangınRadar’ın kendi basit göstergesidir. Resmî bir yangın tehlike tahmini değildir; Orman Genel Müdürlüğü ve Meteoroloji Genel Müdürlüğü uyarılarının yerine geçmez.',
        ek: (
          <>
            Hesabın ayrıntısı{' '}
            <Link href="/hakkinda" className="text-[#EF9F27] underline">
              Hakkında
            </Link>{' '}
            sayfasında.
          </>
        ),
      },
      {
        s: 'Arşiv ne kadar geriye gidiyor?',
        c: 'YangınRadar veri tabanında NASA’nın arşivinden alınan, Ocak 2012’den bu yana Türkiye üzerindeki VIIRS uydu tespitleri bulunur. Her il sayfasında o ilin yıllara göre tespit sayıları ve bu yılın aylık dağılımı yer alır. 2025 ve 2026 için ayrıca yıl özeti sayfaları var.',
        ek: (
          <>
            Tüm geçmiş için{' '}
            <Link href="/arsiv" className="text-[#EF9F27] underline">
              arşiv
            </Link>{' '}
            ve{' '}
            <Link href="/istatistikler" className="text-[#EF9F27] underline">
              istatistikler
            </Link>{' '}
            sayfalarına bakabilirsiniz.
          </>
        ),
      },
    ],
  },
  {
    baslik: 'Bildirimler',
    sorular: [
      {
        s: 'Yangın bildirimlerine nasıl abone olurum?',
        c: 'Ana sayfada ya da bir il sayfasında “Yangın bildirimlerine abone ol” düğmesine basın ve tarayıcınızın sorduğu bildirim iznini onaylayın. İl sayfasından abone olursanız yalnızca o ildeki yeni tespitler için bildirim alırsınız.',
      },
      {
        s: 'iPhone’da bildirim alabilir miyim?',
        c: 'iPhone ve iPad’de web bildirimleri yalnızca site ana ekrana eklendiğinde çalışır. Safari’de paylaş düğmesine basıp “Ana Ekrana Ekle”yi seçin, ardından siteyi ana ekrandaki simgeden açıp abone olun.',
      },
      {
        s: 'Bildirim iznini yanlışlıkla reddettim, ne yapmalıyım?',
        c: 'Tarayıcının adres çubuğundaki kilit simgesine basın, site ayarlarından bildirimlere izin verin ve sayfayı yenileyin. Gizli sekmede ve bazı gizlilik odaklı tarayıcı ayarlarında bildirimler çalışmayabilir.',
      },
    ],
  },
  {
    baslik: 'Site hakkında',
    sorular: [
      {
        s: 'YangınRadar resmî bir kurum mu?',
        c: 'Hayır. YangınRadar, kamuya açık verileri derleyen bağımsız bir projedir. Resmî açıklamalar için Orman Genel Müdürlüğü, AFAD ve valiliklerin duyurularını takip edin. Bir yangın gördüğünüzde 112’yi arayın.',
      },
      {
        s: 'Site ücretli mi?',
        c: 'Hayır. Harita, il sayfaları, rehber yazıları ve bildirimler ücretsizdir. Sunucu ve geliştirme masrafları sitede gösterilen reklamlarla karşılanır.',
      },
      {
        s: 'Rehber yazıları nasıl hazırlanıyor?',
        c: 'Her yazı Meteoroloji Genel Müdürlüğü, AFAD, üniversiteler ve uluslararası kurumlar gibi kaynaklara dayanır. Kaynaklar yazının sonunda listelenir. Metindeki sayılar ve tarihler bu kaynaklardan alınır, yayından önce kontrol edilir.',
      },
      {
        s: 'Bir hata fark ettim, nasıl bildiririm?',
        c: `Hatalı konum, yanlış il eşleşmesi ya da rehberde güncel olmayan bir bilgi gördüyseniz ${CONTACT_EMAIL} adresine yazın.`,
        ek: (
          <>
            Ayrıntılar{' '}
            <Link href="/iletisim" className="text-[#EF9F27] underline">
              İletişim
            </Link>{' '}
            sayfasında.
          </>
        ),
      },
    ],
  },
]

export default function SSSPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: BOLUMLER.flatMap((b) =>
      b.sorular.map((q) => ({
        '@type': 'Question',
        name: q.s,
        acceptedAnswer: { '@type': 'Answer', text: q.c },
      })),
    ),
  }

  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />
      <AdLeaderboard />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="max-w-3xl w-full mx-auto px-4 py-8 text-sm leading-relaxed">
        <h1 className="text-3xl font-extrabold text-[#f4f2ec] mb-2">Sık Sorulan Sorular</h1>
        <p className="text-[#a3a09a] mb-8">
          Haritanın nasıl çalıştığı, verilerin ne anlattığı ve bildirimler hakkında en çok sorulanlar.
        </p>

        {BOLUMLER.map((b) => (
          <section key={b.baslik} className="mb-8">
            <h2 className="text-lg font-bold text-[#EF9F27] mb-3">{b.baslik}</h2>
            <div className="space-y-2">
              {b.sorular.map((q) => (
                <details key={q.s} className="group bg-[#262624] border border-[#3f3f3c] rounded-lg">
                  <summary className="cursor-pointer list-none px-4 py-3 font-bold text-[#f4f2ec] flex justify-between gap-3">
                    <h3 className="text-sm">{q.s}</h3>
                    <span className="text-[#a3a09a] group-open:rotate-45 transition">+</span>
                  </summary>
                  <div className="px-4 pb-4 text-[#a3a09a]">
                    <p>{q.c}</p>
                    {q.ek && <p className="mt-2">{q.ek}</p>}
                  </div>
                </details>
              ))}
            </div>
          </section>
        ))}

        <section className="p-4 bg-[#3a1f1d] border border-[#7b3531] rounded-lg">
          <p className="text-[#f4f2ec]">
            Bir yangın görüyorsanız beklemeyin: <strong>112</strong>{' '}Acil Çağrı Merkezi&apos;ni arayın.
          </p>
        </section>
      </div>
    </main>
  )
}
