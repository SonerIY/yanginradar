import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/ui/Navbar'
import { KATEGORILER, REHBER_YAZILARI } from '@/lib/rehber'
import { formatTarih, readingMinutes } from '@/lib/rehber/render'
import { SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Orman Yangını Rehberi: Hazırlık, Tahliye ve Uydu Verisi | YangınRadar',
  description:
    'Orman yangınına karşı evinizi ve ailenizi nasıl hazırlarsınız, yangın anında ne yaparsınız, uydu verisi nasıl okunur? Kaynaklı ve uygulanabilir rehberler.',
  alternates: { canonical: `${SITE_URL}/rehber` },
  openGraph: {
    title: 'Orman Yangını Rehberi | YangınRadar',
    description: 'Hazırlık, tahliye ve uydu verisi üzerine kaynaklı rehberler.',
    type: 'website',
    locale: 'tr_TR',
    url: `${SITE_URL}/rehber`,
  },
}

export default function RehberPage() {
  return (
    <main id="ana-icerik" className="flex flex-col min-h-screen">
      <Navbar />

      <div className="max-w-4xl w-full mx-auto px-4 py-8">
        <header className="mb-8">
          <nav className="text-xs text-[#a3a09a] mb-3" aria-label="Sayfa yolu">
            <Link href="/" className="hover:text-[#f4f2ec]">Ana sayfa</Link>
            <span className="mx-2">/</span>
            <span className="text-[#f4f2ec]">Rehber</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#f4f2ec]">Orman Yangını Rehberi</h1>
          <p className="mt-3 text-[#a3a09a] leading-relaxed max-w-2xl">
            Haritadaki veriyi anlamlı kılan şey, ona göre ne yapacağınızı bilmektir. Bu bölümde
            yangın sezonundan önce alabileceğiniz önlemleri, yangın anında izlemeniz gereken
            adımları ve uydu verisinin nasıl çalıştığını anlatıyoruz. Her yazının sonunda
            dayandığımız kaynakları bulabilirsiniz.
          </p>
        </header>

        {KATEGORILER.map((kat) => {
          const yazilar = REHBER_YAZILARI.filter((y) => y.category === kat.id)
          if (yazilar.length === 0) return null
          return (
            <section key={kat.id} className="mb-10" aria-labelledby={`kat-${kat.id}`}>
              <h2 id={`kat-${kat.id}`} className="text-lg font-extrabold text-[#EF9F27]">
                {kat.ad}
              </h2>
              <p className="text-sm text-[#a3a09a] mt-1 mb-4">{kat.aciklama}</p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {yazilar.map((y) => (
                  <li key={y.slug}>
                    <Link
                      href={`/rehber/${y.slug}`}
                      className="block h-full bg-[#262624] border border-[#3f3f3c] rounded-lg p-4 hover:border-[#EF9F27] transition"
                    >
                      <h3 className="font-bold text-[#f4f2ec] leading-snug">{y.title}</h3>
                      <p className="mt-2 text-sm text-[#a3a09a] leading-relaxed line-clamp-3">
                        {y.description}
                      </p>
                      <p className="mt-3 text-xs text-[#64645f]">
                        {formatTarih(y.updatedAt ?? y.publishedAt)} · {readingMinutes(y.body)} dk okuma
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}

        <aside className="mt-4 p-4 bg-[#3a1f1d] border border-[#7b3531] rounded-lg text-sm text-[#f4f2ec]">
          <strong className="text-[#E24B4A]">Acil durumda:</strong> Duman ya da alev görürseniz
          rehber okumakla vakit kaybetmeyin; hemen <strong>112</strong> ya da <strong>177</strong>{' '}
          numarasını arayın.
        </aside>
      </div>
    </main>
  )
}
