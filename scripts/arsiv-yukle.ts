/**
 * NASA FIRMS standart arşivinden (SP) geçmiş tespitleri `fires` tablosuna yükler.
 *
 *   npx esbuild scripts/arsiv-yukle.ts --bundle --platform=node --format=esm \
 *     --outfile=../tmp/arsiv-yukle.mjs --alias:@=. --log-level=warning
 *   node ../tmp/arsiv-yukle.mjs 2012-01-20 2026-05-22 [VIIRS_SNPP_SP] [--kuru]
 *
 * - Cron ile aynı kurallar: yalnızca yüksek/orta güven, yalnızca Türkiye il sınırları içi.
 * - created_at, uydunun geçiş anına eşitlenir. Böylece cron'un "son 3,5 saatte eklenen"
 *   sorgusu eski tespitleri yeni sanıp abonelere bildirim GÖNDERMEZ.
 * - Var olan satırların üzerine yazmaz (ignoreDuplicates). Kaldığı yerden devam eder.
 */
import fs from 'node:fs'
import { createClient } from '@supabase/supabase-js'
import { parseFirmsCsv } from '@/lib/firms'
import { findIlForPoint } from '@/lib/geo'

const [baslangic, bitis, dataset = 'VIIRS_SNPP_SP', ...bayraklar] = process.argv.slice(2)
const KURU = bayraklar.includes('--kuru')
if (!/^\d{4}-\d{2}-\d{2}$/.test(baslangic ?? '') || !/^\d{4}-\d{2}-\d{2}$/.test(bitis ?? '')) {
  console.error('Kullanım: node arsiv-yukle.mjs <başlangıç YYYY-AA-GG> <bitiş YYYY-AA-GG> [dataset] [--kuru]')
  process.exit(1)
}

const env: Record<string, string> = Object.fromEntries(
  fs.readFileSync('.env.local', 'utf8').split(/\r?\n/)
    .filter((l) => l.includes('=') && !l.trim().startsWith('#'))
    .map((l) => { const i = l.indexOf('='); return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^"|"$/g, '')] }),
)
const KEY = env.FIRMS_MAP_KEY
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
})
if (!KEY || !env.NEXT_PUBLIC_SUPABASE_URL || !env.SUPABASE_SERVICE_ROLE_KEY) throw new Error('.env.local eksik')

const PENCERE = 5 // gün; FIRMS alan API'sinin izin verdiği aralık
const BBOX = '26,36,45,42'
const ILERLEME = `../tmp/arsiv-ilerleme-${dataset}.json`
const gunEkle = (d: string, n: number) => new Date(Date.parse(d + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10)
const bekle = (ms: number) => new Promise((r) => setTimeout(r, ms))

async function kotaBekle() {
  for (;;) {
    const r = await fetch(`https://firms.modaps.eosdis.nasa.gov/mapserver/mapkey_status/?MAP_KEY=${KEY}`)
    const s = (await r.json().catch(() => ({}))) as { current_transactions?: number; transaction_limit?: number }
    if ((s.current_transactions ?? 0) < (s.transaction_limit ?? 5000) - 300) return
    console.log(`  kota dolmak üzere (${s.current_transactions}); 60 sn bekleniyor`)
    await bekle(60_000)
  }
}

async function csvAl(tarih: string, gun: number): Promise<string> {
  const url = `https://firms.modaps.eosdis.nasa.gov/api/area/csv/${KEY}/${dataset}/${BBOX}/${gun}/${tarih}`
  for (let deneme = 1; ; deneme++) {
    const r = await fetch(url)
    const t = await r.text()
    if (r.ok && !/invalid|error/i.test(t.slice(0, 200))) return t
    if (deneme >= 4) throw new Error(`FIRMS ${r.status}: ${t.slice(0, 200)}`)
    await bekle(5000 * deneme)
  }
}

let bas = baslangic
if (fs.existsSync(ILERLEME)) {
  const k = JSON.parse(fs.readFileSync(ILERLEME, 'utf8')) as { sonraki: string; bitis: string }
  if (k.bitis === bitis && k.sonraki > bas) { bas = k.sonraki; console.log(`Kaldığı yerden: ${bas}`) }
}

let toplam = 0
let sayac = 0
while (bas <= bitis) {
  const gun = Math.min(PENCERE, Math.round((Date.parse(bitis) - Date.parse(bas)) / 864e5) + 1)
  if (sayac++ % 20 === 0) await kotaBekle()
  const noktalar = parseFirmsCsv(await csvAl(bas, gun))
  const satirlar = noktalar
    .filter((p) => (p.confidence === 'h' || p.confidence === 'n') && p.acq_date >= bas && p.acq_date <= bitis)
    .flatMap((p) => {
      const il = findIlForPoint(p.lat, p.lon)
      if (!il) return []
      const t = String(p.acq_time).padStart(4, '0')
      return [{
        lat: p.lat, lon: p.lon, brightness: p.brightness, confidence: p.confidence,
        acq_date: p.acq_date, acq_time: p.acq_time, satellite: p.satellite, frp: p.frp,
        il_slug: il.slug, il_name: il.name,
        created_at: `${p.acq_date}T${t.slice(0, 2)}:${t.slice(2)}:00Z`,
      }]
    })

  if (!KURU) {
    for (let i = 0; i < satirlar.length; i += 1000) {
      const { error } = await supabase
        .from('fires')
        .upsert(satirlar.slice(i, i + 1000), { onConflict: 'lat,lon,acq_date,acq_time', ignoreDuplicates: true })
      if (error) throw new Error(`Supabase: ${error.message}`)
    }
    fs.writeFileSync(ILERLEME, JSON.stringify({ sonraki: gunEkle(bas, gun), bitis }))
  }
  toplam += satirlar.length
  console.log(`${bas} +${gun}g: ham ${noktalar.length}, kaydedilen ${satirlar.length} (toplam ${toplam})`)
  bas = gunEkle(bas, gun)
}
console.log(`Bitti. ${KURU ? '(kuru çalıştırma, yazılmadı) ' : ''}Toplam ${toplam} satır.`)
