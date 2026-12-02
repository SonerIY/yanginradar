import { marked } from 'marked'

/**
 * Rehber yazısının Markdown gövdesini HTML'e çevirir. Sayfalar build sırasında
 * statik üretildiği için bu çalışma zamanında değil derlemede çalışır.
 * Gövdeler bizim yazdığımız içerik olduğundan ek temizlemeye gerek yok.
 */
export function renderMarkdown(md: string): string {
  const html = marked.parse(md, { gfm: true, async: false }) as string
  // Dış bağlantılar yeni sekmede açılsın.
  return html.replace(
    /<a href="(https?:\/\/[^"]+)"/g,
    '<a href="$1" target="_blank" rel="noopener noreferrer"',
  )
}

/** Dakika cinsinden tahmini okuma süresi (dakikada ~200 kelime). */
export function readingMinutes(md: string): number {
  const words = md.split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 200))
}

const AYLAR = [
  'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
  'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık',
]

/** "2026-12-02" → "2 Aralık 2026" */
export function formatTarih(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  return `${d} ${AYLAR[m - 1]} ${y}`
}
