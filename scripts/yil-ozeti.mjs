// Uydu tespitlerinden yıl özeti üretir: node scripts/yil-ozeti.mjs 2026
// Çıktı: lib/data/yil-ozeti-<yıl>.json (sayfa bu dosyayı okur; veritabanına her istekte gidilmez)
import fs from 'fs'

const YIL = process.argv[2] || String(new Date().getUTCFullYear())
const env = Object.fromEntries(
  fs.readFileSync('.env.local', 'utf8').split(/\r?\n/)
    .filter((l) => l.includes('=') && !l.startsWith('#'))
    .map((l) => { const i = l.indexOf('='); return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^"|"$/g, '')] }),
)
const URL_ = env.NEXT_PUBLIC_SUPABASE_URL, KEY = env.SUPABASE_SERVICE_ROLE_KEY
if (!URL_ || !KEY) throw new Error('.env.local içinde Supabase anahtarları yok')

const rows = []
for (let p = 0; p < 200; p++) {
  const q = `${URL_}/rest/v1/fires?select=lat,lon,acq_date,il_slug,il_name,confidence,frp&confidence=in.(h,n)` +
    `&acq_date=gte.${YIL}-01-01&acq_date=lte.${YIL}-12-31&order=acq_date.asc,acq_time.asc&offset=${p * 1000}&limit=1000`
  const r = await fetch(q, { headers: { apikey: KEY, Authorization: `Bearer ${KEY}` } })
  const d = await r.json()
  if (!Array.isArray(d)) throw new Error(JSON.stringify(d).slice(0, 200))
  rows.push(...d)
  if (d.length < 1000) break
}

// 1) Sabit ısı kaynakları: ~1 km'lik hücrede 15+ farklı günde tespit (sanayi tesisi, termik santral vb.)
const hucre = (r) => `${Math.round(r.lat * 100)},${Math.round(r.lon * 100)}`
const hucreGun = new Map()
for (const r of rows) { const k = hucre(r); if (!hucreGun.has(k)) hucreGun.set(k, new Set()); hucreGun.get(k).add(r.acq_date) }
const sabit = new Set([...hucreGun].filter(([, g]) => g.size >= 15).map(([k]) => k))
const sabitKomsu = (r) => { const [a, b] = hucre(r).split(',').map(Number); for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) if (sabit.has(`${a + i},${b + j}`)) return true; return false }
const yangin = rows.filter((r) => !sabitKomsu(r))

// 2) Kümeleme: ~3 km ve 2 gün içindeki tespitler aynı olay sayılır
const gun = (s) => Date.parse(s) / 864e5
const D = 3 / 111
yangin.forEach((r, i) => { r.i = i; r.d = gun(r.acq_date); r.gx = Math.floor(r.lon / D); r.gy = Math.floor(r.lat / D) })
const par = yangin.map((_, i) => i)
const bul = (x) => (par[x] === x ? x : (par[x] = bul(par[x])))
const grid = new Map()
for (const r of yangin) { const k = r.gx + ',' + r.gy; if (!grid.has(k)) grid.set(k, []); grid.get(k).push(r) }
for (const r of yangin) for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
  for (const s of grid.get(r.gx + a + ',' + (r.gy + b)) || []) {
    if (s.i > r.i && Math.abs(s.d - r.d) <= 2 && Math.hypot(s.lat - r.lat, (s.lon - r.lon) * 0.77) < D) { const x = bul(r.i), y = bul(s.i); if (x !== y) par[x] = y }
  }
}
const kume = new Map()
for (const r of yangin) { const k = bul(r.i); if (!kume.has(k)) kume.set(k, []); kume.get(k).push(r) }

const olaylar = [...kume.values()].filter((a) => a.length >= 5).map((a) => {
  const tarihler = [...new Set(a.map((r) => r.acq_date))].sort()
  const il = {}
  for (const r of a) if (r.il_slug) il[r.il_slug] = il[r.il_slug] || { slug: r.il_slug, ad: r.il_name, n: 0 }, il[r.il_slug].n++
  const piksel = new Set(a.map((r) => `${Math.round(r.lat / 0.0034)},${Math.round(r.lon / 0.0044)}`)).size
  return {
    iller: Object.values(il).sort((x, y) => y.n - x.n).map(({ slug, ad }) => ({ slug, ad })),
    baslangic: tarihler[0], bitis: tarihler.at(-1), gorulenGun: tarihler.length,
    tespit: a.length, yuksekGuven: a.filter((r) => r.confidence === 'h').length, piksel,
    enYuksekFrp: Math.round(Math.max(...a.map((r) => Number(r.frp) || 0))),
    lat: +(a.reduce((s, r) => s + r.lat, 0) / a.length).toFixed(3), lon: +(a.reduce((s, r) => s + r.lon, 0) / a.length).toFixed(3),
  }
}).sort((x, y) => y.piksel - x.piksel)

// 3) Tarım havzaları: anız/hasat artığı yakmalarının yoğun olduğu ovalar. Buradaki kümeler büyük ihtimalle
// orman yangını değildir; sayfalarda "tarım havzaları dışındaki" yangınlar ayrıca listelenir.
const TARIM_HAVZALARI = [
  { ad: 'Güneydoğu Anadolu ovaları', lat: [36.6, 38.4], lon: [38.3, 42.6] },
  { ad: 'Çukurova', lat: [36.55, 37.45], lon: [34.75, 36.35] },
  { ad: 'Konya ovası', lat: [37.2, 38.6], lon: [32.0, 34.2] },
  { ad: 'Meriç–Ergene (Trakya)', lat: [40.6, 41.8], lon: [26.0, 27.6] },
  { ad: 'Muş ovası', lat: [38.85, 39.35], lon: [41.3, 42.6] },
  // Her yıl aynı yerde, sonbaharda günlerce süren kümeler (anız, sazlık ve ova yakmaları)
  { ad: 'Beyşehir gölü çevresi', lat: [37.65, 37.95], lon: [31.5, 31.85] },
  { ad: 'Kahramanmaraş ovası', lat: [37.2, 37.5], lon: [36.75, 37.25] },
  { ad: 'Elbistan–Göksun ovası', lat: [38.1, 38.4], lon: [36.9, 37.35] },
  { ad: 'Adapazarı ovası', lat: [40.68, 40.88], lon: [30.3, 30.65] },
  { ad: 'Gediz ovası (Manisa)', lat: [38.5, 38.72], lon: [27.4, 27.75] },
]
const tarimda = (lat, lon) => TARIM_HAVZALARI.some((h) => lat >= h.lat[0] && lat <= h.lat[1] && lon >= h.lon[0] && lon <= h.lon[1])
const disOlaylar = olaylar.filter((o) => !tarimda(o.lat, o.lon))
const disi = yangin.filter((r) => !tarimda(r.lat, r.lon))
const aylikDisi = Array(12).fill(0); const ilDisi = {}
for (const r of disi) { aylikDisi[Number(r.acq_date.slice(5, 7)) - 1]++; if (r.il_slug) { ilDisi[r.il_slug] = ilDisi[r.il_slug] || { slug: r.il_slug, ad: r.il_name, tespit: 0, yuksekGuven: 0 }; ilDisi[r.il_slug].tespit++; if (r.confidence === 'h') ilDisi[r.il_slug].yuksekGuven++ } }

const aylik = Array(12).fill(0); const ilSay = {}
for (const r of yangin) { aylik[Number(r.acq_date.slice(5, 7)) - 1]++; if (r.il_slug) { ilSay[r.il_slug] = ilSay[r.il_slug] || { slug: r.il_slug, ad: r.il_name, tespit: 0, yuksekGuven: 0 }; ilSay[r.il_slug].tespit++; if (r.confidence === 'h') ilSay[r.il_slug].yuksekGuven++ } }

const cikti = {
  yil: Number(YIL), uretildi: new Date().toISOString().slice(0, 10),
  ilkTarih: rows[0]?.acq_date, sonTarih: rows.at(-1)?.acq_date,
  tumTespit: rows.length, sabitKaynakTespit: rows.length - yangin.length, sabitKaynakNokta: sabit.size,
  tespit: yangin.length, yuksekGuven: yangin.filter((r) => r.confidence === 'h').length,
  olaySayisi: [...kume.values()].length, aylik,
  iller: Object.values(ilSay).sort((a, b) => b.tespit - a.tespit).slice(0, 15),
  enBuyukOlaylar: olaylar.slice(0, 15),
  tarimDisi: {
    tespit: disi.length, aylik: aylikDisi,
    iller: Object.values(ilDisi).sort((a, b) => b.tespit - a.tespit).slice(0, 15),
    olaylar: disOlaylar.slice(0, 15),
  },
}
fs.writeFileSync(`lib/data/yil-ozeti-${YIL}.json`, JSON.stringify(cikti, null, 1))
console.log({ ...cikti, iller: cikti.iller.slice(0, 5), enBuyukOlaylar: undefined })
console.table(cikti.enBuyukOlaylar.map((o) => ({ il: o.iller.map((i) => i.ad).join('/'), b: o.baslangic, s: o.bitis, g: o.gorulenGun, n: o.tespit, h: o.yuksekGuven, px: o.piksel, frp: o.enYuksekFrp, lat: o.lat, lon: o.lon })))
