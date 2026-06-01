import AdSenseScript from './AdSenseScript'
import MediaNetScript from './MediaNetScript'

/**
 * Site genelinde aktif olan ad network'lerin script tag'lerini yükler.
 * - AdSense: NEXT_PUBLIC_ADSENSE_CLIENT env varsa
 * - Media.net: NEXT_PUBLIC_MEDIANET_CID env varsa
 *
 * İkisi birden olabilir (Media.net AdSense ile uyumludur), birinin
 * yokluğunda diğeri tek başına çalışır.
 */
export default function AdNetworkScripts() {
  return (
    <>
      <AdSenseScript />
      <MediaNetScript />
    </>
  )
}
