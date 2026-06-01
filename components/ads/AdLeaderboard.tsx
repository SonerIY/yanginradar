import AdUnit from './AdUnit'

/**
 * 728×90 leaderboard.
 * Env yoksa hiçbir şey render etmez (placeholder gösterilmez).
 * AdSense onayı geri gelirse veya başka network'e (Ezoic/Media.net) geçilirse
 * env eklemekle aktive olur.
 */
export default function AdLeaderboard() {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT
  const slot = process.env.NEXT_PUBLIC_ADSENSE_SLOT_LEADERBOARD

  if (!client || !slot) return null

  return (
    <div className="w-full flex items-center justify-center bg-[#1a1a18] border-y border-[#3f3f3c] overflow-hidden">
      <AdUnit
        slot={slot}
        format="horizontal"
        style={{ display: 'block', width: '100%', maxWidth: 728, height: 90 }}
        responsive
      />
    </div>
  )
}
