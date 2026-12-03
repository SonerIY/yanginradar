import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Navbar from '@/components/ui/Navbar'
import AdInArticle from '@/components/ads/AdInArticle'
import ShareButtons from '@/components/ShareButtons'
import CantaKontrolListesi from '@/components/rehber/CantaKontrolListesi'
import { REHBER_YAZILARI, getYazi, ilgiliYazilar, kategoriAdi } from '@/lib/rehber'
import { formatTarih, readingMinutes, renderMarkdown } from '@/lib/rehber/render'
import { SITE_AUTHOR, SITE_NAME, SITE_URL } from '@/lib/site'

// Not: dynamicParams = false kullanılmıyor. OpenNext (Cloudflare) incremental
// cache olmadan ön-render HTML'i sunamıyor; false iken tüm yazılar 404 dönüyordu.
// Bilinmeyen slug sayfa içinde notFound() ile 404 olur.

export function generateStaticParams() {
  return REHBER_YAZILARI.map((y) => ({ slug: y.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const yazi = getYazi(slug)
  // OpenNext'te notFound() HTTP 200 döndürüyor (yumuşak 404); en azından indekslenmesin.
  if (!yazi) return { title: 'Bulunamadı | YangınRadar', robots: { index: false, follow: true } }
  const url = `${SITE_URL}/rehber/${yazi.slug}`
  return {
    title: `${yazi.title} | YangınRadar`,
    description: yazi.description,
    alternates: { canonical: url },
    authors: [{ name: SITE_AUTHOR }],
    openGraph: {
      title: yazi.title,
      description: yazi.description,
      type: 'article',
      locale: 'tr_TR',
      url,
      siteName: SITE_NAME,
      publishedTime: yazi.publishedAt,
      modifiedTime: yazi.updatedAt ?? yazi.publishedAt,
      authors: [SITE_AUTHOR],
    },
  }
}

export default async function RehberYaziPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const yazi = getYazi(slug)
  if (!yazi) notFound()

  const url = `${SITE_URL}/rehber/${yazi.slug}`
  const html = renderMarkdown(yazi.body)
  const ilgili = ilgiliYazilar(yazi)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: yazi.title,
    description: yazi.description,
    datePublished: yazi.publishedAt,
    dateModified: yazi.updatedAt ?? yazi.publishedAt,
    inLanguage: 'tr-TR',
    mainEntityOfPage: url,
    author: { '@type': 'Person', name: SITE_AUTHOR, url: `${SITE_URL}/hakkinda` },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/icon.svg` },
    },
    citation: yazi.sources.map((s) => s.url),
  }

  return (
    <main id="ana-icerik" className="flex flex-col min-h-screen">
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />

      <article className="max-w-3xl w-full mx-auto px-4 py-8">
        <nav className="text-xs text-[#a3a09a] mb-4" aria-label="Sayfa yolu">
          <Link href="/" className="hover:text-[#f4f2ec]">Ana sayfa</Link>
          <span className="mx-2">/</span>
          <Link href="/rehber" className="hover:text-[#f4f2ec]">Rehber</Link>
          <span className="mx-2">/</span>
          <span className="text-[#f4f2ec]">{kategoriAdi(yazi.category)}</span>
        </nav>

        <header className="mb-8">
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#f4f2ec] leading-tight">{yazi.title}</h1>
          <p className="mt-4 text-[#a3a09a] leading-relaxed">{yazi.description}</p>
          <p className="mt-4 text-xs text-[#64645f]">
            <span className="text-[#a3a09a] font-bold">{SITE_AUTHOR}</span>
            {' · '}
            <time dateTime={yazi.publishedAt}>{formatTarih(yazi.publishedAt)}</time>
            {yazi.updatedAt && (
              <>
                {' · Güncellendi: '}
                <time dateTime={yazi.updatedAt}>{formatTarih(yazi.updatedAt)}</time>
              </>
            )}
            {' · '}
            {readingMinutes(yazi.body)} dk okuma
          </p>
          <div className="mt-4">
            <ShareButtons url={url} title={yazi.title} compact />
          </div>
        </header>

        <div className="rehber-prose" dangerouslySetInnerHTML={{ __html: html }} />

        {yazi.tool === 'canta-kontrol' && <CantaKontrolListesi />}

        <AdInArticle />

        <section className="mt-10 pt-6 border-t border-[#3f3f3c]" aria-labelledby="kaynaklar">
          <h2 id="kaynaklar" className="text-sm font-extrabold uppercase text-[#a3a09a] mb-3">
            Kaynaklar
          </h2>
          <ol className="list-decimal pl-5 space-y-1.5 text-sm">
            {yazi.sources.map((s) => (
              <li key={s.url} className="text-[#a3a09a]">
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#f4f2ec] underline decoration-[#575750] underline-offset-2 hover:text-[#EF9F27]"
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-xs text-[#64645f] leading-relaxed">
            Bu yazı genel bilgilendirme amaçlıdır; yetkililerin talimatlarının yerine geçmez. Bir
            hata ya da eksik fark ederseniz{' '}
            <a href="mailto:info@yanginradar.com" className="underline hover:text-[#a3a09a]">
              info@yanginradar.com
            </a>{' '}
            adresine yazın.
          </p>
        </section>

        {ilgili.length > 0 && (
          <section className="mt-10" aria-labelledby="ilgili">
            <h2 id="ilgili" className="text-sm font-extrabold uppercase text-[#a3a09a] mb-3">
              Diğer rehberler
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {ilgili.map((y) => (
                <li key={y.slug}>
                  <Link
                    href={`/rehber/${y.slug}`}
                    className="block h-full bg-[#262624] border border-[#3f3f3c] rounded-lg p-3 text-sm font-bold text-[#f4f2ec] leading-snug hover:border-[#EF9F27] transition"
                  >
                    {y.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </main>
  )
}
