import AdUnit from './AdUnit'
import MediaNetAdUnit from './MediaNetAdUnit'

/**
 * 300×250 medium rectangle (sidebar için).
 * AdSense önce, sonra Media.net fallback.
 */
export default function AdSquare() {
  const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT
  const adsenseSlot = process.env.NEXT_PUBLIC_ADSENSE_SLOT_SQUARE
  const mnCid = process.env.NEXT_PUBLIC_MEDIANET_CID
  const mnTag = process.env.NEXT_PUBLIC_MEDIANET_TAG_SQUARE

  if (adsenseClient && adsenseSlot) {
    return (
      <div className="flex items-center justify-center px-3 py-3">
        <AdUnit
          slot={adsenseSlot}
          format="rectangle"
          responsive={false}
          style={{ display: 'block', width: 300, height: 250 }}
        />
      </div>
    )
  }

  if (mnCid && mnTag) {
    return (
      <div className="flex items-center justify-center px-3 py-3">
        <MediaNetAdUnit tagId={mnTag} width={300} height={250} />
      </div>
    )
  }

  return null
}
