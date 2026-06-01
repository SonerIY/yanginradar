import Script from 'next/script'

/**
 * Media.net ana script tag'ı (contextual ads).
 * NEXT_PUBLIC_MEDIANET_CID env var yoksa hiçbir şey render etmez.
 *
 * Media.net dashboard'undan alınan Customer ID (CID), genelde 8 haneli
 * bir string ya da harf-rakam kombinasyonu. ör: "8CUAY5XNZ"
 */
export default function MediaNetScript() {
  const cid = process.env.NEXT_PUBLIC_MEDIANET_CID
  if (!cid) return null
  return (
    <>
      <Script id="medianet-init" strategy="afterInteractive">
        {`window._mNHandle = window._mNHandle || {};
window._mNHandle.queue = window._mNHandle.queue || [];
medianet_versionId = "3121199";`}
      </Script>
      <Script
        id="medianet-loader"
        src={`https://contextual.media.net/dmedianet.js?cid=${cid}`}
        strategy="afterInteractive"
      />
    </>
  )
}
