import AdUnit from './AdUnit'
import MediaNetAdUnit from './MediaNetAdUnit'

/**
 * 728×90 leaderboard.
 * Önce AdSense env'leri varsa Adsense unit, yoksa Media.net env'leri
 * varsa Media.net unit, ikisi de yoksa hiçbir şey render edilmez.
 */
export default function AdLeaderboard() {
  const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT
  const adsenseSlot = process.env.NEXT_PUBLIC_ADSENSE_SLOT_LEADERBOARD
  const mnCid = process.env.NEXT_PUBLIC_MEDIANET_CID
  const mnTag = process.env.NEXT_PUBLIC_MEDIANET_TAG_LEADERBOARD

  if (adsenseClient && adsenseSlot) {
    return (
      <div className="w-full flex items-center justify-center bg-[#1a1a18] border-y border-[#3f3f3c] overflow-hidden">
        <AdUnit
          slot={adsenseSlot}
          format="horizontal"
          style={{ display: 'block', width: '100%', maxWidth: 728, height: 90 }}
          responsive
        />
      </div>
    )
  }

  if (mnCid && mnTag) {
    return (
      <div className="w-full flex items-center justify-center bg-[#1a1a18] border-y border-[#3f3f3c] overflow-hidden">
        <MediaNetAdUnit tagId={mnTag} width={728} height={90} />
      </div>
    )
  }

  return null
}
