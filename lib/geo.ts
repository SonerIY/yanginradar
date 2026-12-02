// Sunucu tarafı: bir yangın noktasının hangi ilin sınırı içinde kaldığını bulur.
// İl sınırları dosyası büyük (~240 KB) olduğu için bu modül tarayıcı koduna
// import edilmemeli; yalnız cron route kullanır.
import type { FeatureCollection, MultiPolygon, Polygon } from 'geojson'
import rawBorders from '@/lib/data/turkey-il.json'
import { IL_LIST, geoNameToSlug } from '@/lib/il-data'

type Ring = number[][] // [lon, lat] çiftleri
type Poly = Ring[] // ilk halka dış sınır, kalanlar delik

interface IlShape {
  slug: string
  name: string
  polys: Poly[]
  // [minLon, minLat, maxLon, maxLat]
  bbox: [number, number, number, number]
}

// GeoJSON sınırları sadeleştirilmiş (81 il için ~6.000 köşe); kıyıya ya da
// sınıra çok yakın bir piksel çizginin hemen dışında kalabilir. Bu mesafe
// içindeki noktalar en yakın ile yazılır, daha uzaktakiler Türkiye dışıdır.
const EDGE_TOLERANCE_KM = 3
const TOLERANCE_DEG = 0.05 // bbox ön elemesi için ~5 km pay

const SHAPES: IlShape[] = buildShapes()

function buildShapes(): IlShape[] {
  const fc = rawBorders as unknown as FeatureCollection<Polygon | MultiPolygon, { name: string }>
  const shapes: IlShape[] = []
  for (const f of fc.features) {
    const slug = geoNameToSlug(f.properties.name)
    const il = IL_LIST.find((i) => i.slug === slug)
    if (!il) continue
    const polys: Poly[] =
      f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates
    let minLon = Infinity
    let minLat = Infinity
    let maxLon = -Infinity
    let maxLat = -Infinity
    for (const poly of polys) {
      for (const [lon, lat] of poly[0]) {
        if (lon < minLon) minLon = lon
        if (lat < minLat) minLat = lat
        if (lon > maxLon) maxLon = lon
        if (lat > maxLat) maxLat = lat
      }
    }
    shapes.push({ slug, name: il.name, polys, bbox: [minLon, minLat, maxLon, maxLat] })
  }
  return shapes
}

function inRing(lon: number, lat: number, ring: Ring): boolean {
  let inside = false
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i]
    const [xj, yj] = ring[j]
    if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) {
      inside = !inside
    }
  }
  return inside
}

function inPoly(lon: number, lat: number, poly: Poly): boolean {
  if (!inRing(lon, lat, poly[0])) return false
  for (let h = 1; h < poly.length; h++) {
    if (inRing(lon, lat, poly[h])) return false
  }
  return true
}

function inBbox(lon: number, lat: number, b: IlShape['bbox'], pad: number): boolean {
  return lon >= b[0] - pad && lon <= b[2] + pad && lat >= b[1] - pad && lat <= b[3] + pad
}

/** Noktanın bir halkanın kenarlarına olan en kısa mesafesi (km, düzlem yaklaşımı). */
function distToRingKm(lon: number, lat: number, ring: Ring): number {
  const kx = 111.32 * Math.cos((lat * Math.PI) / 180)
  const ky = 110.57
  let best = Infinity
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const ax = (ring[j][0] - lon) * kx
    const ay = (ring[j][1] - lat) * ky
    const bx = (ring[i][0] - lon) * kx
    const by = (ring[i][1] - lat) * ky
    const dx = bx - ax
    const dy = by - ay
    const len2 = dx * dx + dy * dy
    const t = len2 === 0 ? 0 : Math.max(0, Math.min(1, -(ax * dx + ay * dy) / len2))
    const d = Math.hypot(ax + t * dx, ay + t * dy)
    if (d < best) best = d
  }
  return best
}

/**
 * Noktanın bulunduğu ili döner. Türkiye sınırları dışındaki noktalar
 * (Irak, Suriye, İran, Yunanistan, Bulgaristan, deniz) için null döner.
 */
export function findIlForPoint(lat: number, lon: number): { slug: string; name: string } | null {
  for (const s of SHAPES) {
    if (!inBbox(lon, lat, s.bbox, 0)) continue
    if (s.polys.some((p) => inPoly(lon, lat, p))) return { slug: s.slug, name: s.name }
  }

  // Hiçbir ilin içinde değil: sınır/kıyı çizgisine çok yakınsa en yakın ile yaz.
  let bestShape: IlShape | null = null
  let bestDist = Infinity
  for (const s of SHAPES) {
    if (!inBbox(lon, lat, s.bbox, TOLERANCE_DEG)) continue
    for (const p of s.polys) {
      const d = distToRingKm(lon, lat, p[0])
      if (d < bestDist) {
        bestDist = d
        bestShape = s
      }
    }
  }
  if (bestShape && bestDist <= EDGE_TOLERANCE_KM) {
    return { slug: bestShape.slug, name: bestShape.name }
  }
  return null
}
