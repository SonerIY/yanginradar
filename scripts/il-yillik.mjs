// İllere ve yıllara göre uydu tespit özetini üretir (il sayfalarındaki "yıllara göre" bölümü).
//   node scripts/il-yillik.mjs   → lib/data/il-yillik.json
// Geçmiş yıllar değişmediği için dosya yılda bir (ya da arşiv yüklemesinden sonra) yenilenir.
import fs from 'fs'

const env = Object.fromEntries(
  fs.readFileSync('.env.local', 'utf8').split(/\r?\n/)
    .filter((l) => l.includes('=') && !l.startsWith('#'))
    .map((l) => { const i = l.indexOf('='); return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^"|"$/g, '')] }),
)
const URL_ = env.NEXT_PUBLIC_SUPABASE_URL, KEY = env.SUPABASE_SERVICE_ROLE_KEY
const h = { apikey: KEY, Authorization: `Bearer ${KEY}` }

const iller = {}
let ilkTarih = null, sonId = '00000000-0000-0000-0000-000000000000', toplam = 0
// id üzerinden sayfalama (offset büyük tablolarda yavaşlar)
for (;;) {
  const r = await fetch(`${URL_}/rest/v1/fires?select=id,il_slug,acq_date,confidence,frp&confidence=in.(h,n)&id=gt.${sonId}&order=id.asc&limit=1000`, { headers: h })
  const d = await r.json()
  if (!Array.isArray(d)) throw new Error(JSON.stringify(d).slice(0, 200))
  for (const x of d) {
    if (!x.il_slug) continue
    const y = x.acq_date.slice(0, 4)
    const ay = Number(x.acq_date.slice(5, 7))
    const il = (iller[x.il_slug] ??= {})
    const o = (il[y] ??= { tespit: 0, yuksek: 0, enGuclu: 0, aylar: Array(12).fill(0) })
    o.tespit++
    if (x.confidence === 'h') o.yuksek++
    if ((x.frp ?? 0) > o.enGuclu) o.enGuclu = Math.round(x.frp)
    o.aylar[ay - 1]++
    if (!ilkTarih || x.acq_date < ilkTarih) ilkTarih = x.acq_date
  }
  toplam += d.length
  if (d.length < 1000) break
  sonId = d[d.length - 1].id
  if (toplam % 50000 < 1000) console.log(toplam)
}
fs.writeFileSync('lib/data/il-yillik.json', JSON.stringify({ uretildi: new Date().toISOString().slice(0, 10), ilkTarih, iller }))
console.log('bitti', toplam, 'satır, ilk tarih', ilkTarih, 'il', Object.keys(iller).length)
