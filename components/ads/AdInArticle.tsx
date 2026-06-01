import AdUnit from './AdUnit'

/**
 * Makale arası (in-article) responsive reklam.
 * Env yoksa hiçbir şey render etmez (placeholder gösterilmez).
 */
export default function AdInArticle() {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT
  const slot = process.env.NEXT_PUBLIC_ADSENSE_SLOT_INARTICLE

  if (!client || !slot) return null

  return (
    <div className="w-full my-6">
      <AdUnit
        slot={slot}
        format="fluid"
        layout="in-article"
        responsive
        style={{ display: 'block', textAlign: 'center' }}
      />
    </div>
  )
}
