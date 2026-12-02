#!/usr/bin/env node
// Rehber yazılarını derleme öncesi doğrular (CI'da ve günlük içerik ajanında çalışır).
// Kullanım: node scripts/check-rehber.mjs
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const DIR = 'lib/rehber/yazilar'
const KATEGORILER = ['hazirlik', 'yangin-aninda', 'bilgi']
const ICERIDEKI_SAYFALAR = ['/', '/rehber', '/istatistikler', '/arsiv', '/hakkinda', '/gizlilik', '/cerezler']
const hatalar = []
const hata = (dosya, msg) => hatalar.push(`${dosya}: ${msg}`)

const index = readFileSync('lib/rehber/index.ts', 'utf8')
const dosyalar = readdirSync(DIR).filter((f) => f.endsWith('.ts'))
const yazilar = []

for (const f of dosyalar) {
  const src = readFileSync(join(DIR, f), 'utf8')
  const al = (re) => src.match(re)?.[1]
  const slug = al(/^\s*slug:\s*'([^']+)'/m)
  const exportAdi = al(/export const (\w+)\s*:\s*RehberYazi/)
  const kategori = al(/^\s*category:\s*'([^']+)'/m)
  const yayin = al(/^\s*publishedAt:\s*'([^']+)'/m)
  const guncelleme = al(/^\s*updatedAt:\s*'([^']+)'/m)
  const title = al(/^\s*title:\s*\n?\s*'([^']+)'/m)
  const govde = src.match(/body:\s*`([\s\S]*?)`,\s*\n\s*sources:/)?.[1] ?? ''
  const kaynakSayisi = (src.match(/url:\s*'https?:\/\//g) ?? []).length

  if (!slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) hata(f, `geçersiz slug: ${slug}`)
  if (!exportAdi || !/^[A-Za-z0-9]+$/.test(exportAdi)) hata(f, `export adı yok ya da ASCII değil: ${exportAdi}`)
  if (!KATEGORILER.includes(kategori)) hata(f, `geçersiz kategori: ${kategori}`)
  for (const [ad, t] of [['publishedAt', yayin], ['updatedAt', guncelleme]]) {
    if (t === undefined && ad === 'updatedAt') continue
    if (!/^\d{4}-\d{2}-\d{2}$/.test(t ?? '') || Number.isNaN(Date.parse(t))) hata(f, `${ad} YYYY-AA-GG değil: ${t}`)
  }
  if (title && title.length > 110) hata(f, `başlık çok uzun (${title.length} > 110)`)
  if (!govde) hata(f, 'body bulunamadı (body: `...`, ardından sources:)')
  if (govde.includes('${')) hata(f, 'body içinde ${ var; template literal kırılır')
  const kelime = govde.split(/\s+/).filter(Boolean).length
  if (kelime < 600) hata(f, `body çok kısa (${kelime} kelime < 600)`)
  if (kaynakSayisi < 3) hata(f, `en az 3 kaynak gerekli (${kaynakSayisi})`)
  if (exportAdi && !new RegExp(`import \\{ ${exportAdi} \\} from './yazilar/${f.replace(/\.ts$/, '')}'`).test(index))
    hata(f, `lib/rehber/index.ts içinde import edilmemiş`)
  if (exportAdi && !new RegExp(`^\\s*${exportAdi},?\\s*$`, 'm').test(index))
    hata(f, `TUM_YAZILAR listesine eklenmemiş`)

  const icLinkler = [...govde.matchAll(/\]\((\/[^)\s]*)\)/g)].map((m) => m[1])
  yazilar.push({ f, slug, icLinkler })
}

const sluglar = yazilar.map((y) => y.slug)
for (const s of new Set(sluglar)) {
  if (sluglar.filter((x) => x === s).length > 1) hatalar.push(`tekrarlanan slug: ${s}`)
}
for (const y of yazilar) {
  for (const link of y.icLinkler) {
    const yol = link.split('#')[0]
    const tamam =
      ICERIDEKI_SAYFALAR.includes(yol) ||
      /^\/il\/[a-z-]+$/.test(yol) ||
      (yol.startsWith('/rehber/') && sluglar.includes(yol.slice('/rehber/'.length)))
    if (!tamam) hata(y.f, `kırık iç bağlantı: ${link}`)
  }
}

if (hatalar.length) {
  console.error(`Rehber kontrolü BAŞARISIZ (${hatalar.length}):\n- ` + hatalar.join('\n- '))
  process.exit(1)
}
console.log(`Rehber kontrolü tamam: ${yazilar.length} yazı.`)
