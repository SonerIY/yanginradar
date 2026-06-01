import AdUnit from './AdUnit'
import MediaNetAdUnit from './MediaNetAdUnit'

/**
 * Makale arası reklam. AdSense varsa "in-article" fluid, Media.net'te
 * Standard 300×250 unit kullanılır (Media.net Native genelde elden
 * yapılandırma ister; ilk versiyon Standard ile başlıyor).
 */
export default function AdInArticle() {
  const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT
  const adsenseSlot = process.env.NEXT_PUBLIC_ADSENSE_SLOT_INARTICLE
  const mnCid = process.env.NEXT_PUBLIC_MEDIANET_CID
  const mnTag = process.env.NEXT_PUBLIC_MEDIANET_TAG_INARTICLE

  if (adsenseClient && adsenseSlot) {
    return (
      <div className="w-full my-6">
        <AdUnit
          slot={adsenseSlot}
          format="fluid"
          layout="in-article"
          responsive
          style={{ display: 'block', textAlign: 'center' }}
        />
      </div>
    )
  }

  if (mnCid && mnTag) {
    return (
      <div className="w-full my-6 flex items-center justify-center">
        <MediaNetAdUnit tagId={mnTag} width={300} height={250} />
      </div>
    )
  }

  return null
}
