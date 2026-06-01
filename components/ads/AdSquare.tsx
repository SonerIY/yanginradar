import AdUnit from './AdUnit'

/**
 * 300×250 medium rectangle (sidebar için).
 * Env yoksa hiçbir şey render etmez.
 */
export default function AdSquare() {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT
  const slot = process.env.NEXT_PUBLIC_ADSENSE_SLOT_SQUARE

  if (!client || !slot) return null

  return (
    <div className="flex items-center justify-center px-3 py-3">
      <AdUnit
        slot={slot}
        format="rectangle"
        responsive={false}
        style={{ display: 'block', width: 300, height: 250 }}
      />
    </div>
  )
}
