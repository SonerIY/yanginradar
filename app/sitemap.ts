import type { MetadataRoute } from 'next'
import { IL_LIST } from '@/lib/il-data'
import { REHBER_YAZILARI } from '@/lib/rehber'
import { SITE_URL } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: 'hourly',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/istatistikler`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/hakkinda`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/arsiv`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.7,
    },
    { url: `${SITE_URL}/orman-yanginlari`, lastModified: '2026-12-07', changeFrequency: 'monthly', priority: 0.7 },
    ...Array.from({ length: 13 }, (_, i) => ({
      url: `${SITE_URL}/orman-yanginlari-${2012 + i}`,
      lastModified: '2026-12-07',
      changeFrequency: 'yearly' as const,
      priority: 0.5,
    })),
    { url: `${SITE_URL}/orman-yanginlari-2026`, lastModified: '2026-12-06', changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/orman-yanginlari-2025`, lastModified: '2026-12-06', changeFrequency: 'yearly', priority: 0.6 },
    { url: `${SITE_URL}/sozluk`, lastModified: '2026-12-04', changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/sss`, lastModified: '2026-12-04', changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE_URL}/iletisim`, lastModified: '2026-12-04', changeFrequency: 'yearly', priority: 0.3 },
    {
      url: `${SITE_URL}/gizlilik`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.2,
    },
    {
      url: `${SITE_URL}/cerezler`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.2,
    },
  ]

  const ilRoutes: MetadataRoute.Sitemap = IL_LIST.map((il) => ({
    url: `${SITE_URL}/il/${il.slug}`,
    lastModified: now,
    changeFrequency: 'hourly',
    priority: 0.8,
  }))

  // Rehber yazılarında gerçek yayın/güncelleme tarihi kullanılır; her build'de
  // "değişti" görünmesinler.
  const rehberRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/rehber`,
      lastModified: REHBER_YAZILARI[0]?.updatedAt ?? REHBER_YAZILARI[0]?.publishedAt ?? now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...REHBER_YAZILARI.map((y) => ({
      url: `${SITE_URL}/rehber/${y.slug}`,
      lastModified: y.updatedAt ?? y.publishedAt,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]

  return [...staticRoutes, ...rehberRoutes, ...ilRoutes]
}
