'use client'

import { useEffect, useState } from 'react'

type Status =
  | 'unsupported'      // tarayıcı desteklemiyor
  | 'no-public-key'    // VAPID public key env yok (preview/dev)
  | 'loading'          // başlangıç tarama
  | 'denied'           // kullanıcı izin reddetti (browser blok)
  | 'subscribed'       // kayıtlı
  | 'idle'             // henüz abone değil, butona basabilir

function urlBase64ToUint8Array(base64String: string): Uint8Array {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4)
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/')
  const raw = atob(base64)
  const output = new Uint8Array(raw.length)
  for (let i = 0; i < raw.length; ++i) output[i] = raw.charCodeAt(i)
  return output
}

export default function SubscribeButton({
  ilSlug = null,
  ilName = null,
}: {
  ilSlug?: string | null
  ilName?: string | null
}) {
  const [status, setStatus] = useState<Status>('loading')
  const [busy, setBusy] = useState(false)
  // Kullanıcıya gösterilecek açıklama (hata ya da yönlendirme). Daha önce hatalar
  // yalnız console'a yazılıyordu; butona basınca "hiçbir şey olmuyor" gibi görünüyordu.
  const [message, setMessage] = useState<string | null>(null)
  const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) {
      setStatus('unsupported')
      return
    }
    if (!publicKey) {
      setStatus('no-public-key')
      return
    }
    if (Notification.permission === 'denied') {
      setStatus('denied')
      return
    }
    // Mevcut subscription kontrolü
    navigator.serviceWorker
      .getRegistration()
      .then((reg) => (reg ? reg.pushManager.getSubscription() : null))
      .then((sub) => {
        setStatus(sub ? 'subscribed' : 'idle')
      })
      .catch(() => setStatus('idle'))
  }, [publicKey])

  async function ensureSWRegistration(): Promise<ServiceWorkerRegistration> {
    const existing = await navigator.serviceWorker.getRegistration('/')
    if (!existing) await navigator.serviceWorker.register('/sw.js', { scope: '/' })
    // Yeni kurulan service worker henüz "active" değilken subscribe() hata verir;
    // ready, aktif olana kadar bekler. Takılırsa 10 sn sonra vazgeç.
    return Promise.race([
      navigator.serviceWorker.ready,
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error('sw-timeout')), 10_000),
      ),
    ])
  }

  function hataMesaji(err: unknown): string {
    const name = err instanceof Error ? err.name : ''
    const msg = err instanceof Error ? err.message : String(err)
    if (msg === 'sw-timeout')
      return 'Bildirim servisi başlatılamadı. Sayfayı yenileyip tekrar deneyin.'
    if (msg.startsWith('api:'))
      return 'Abonelik kaydedilemedi (sunucu hatası). Birazdan tekrar deneyin.'
    if (name === 'NotAllowedError')
      return 'Tarayıcı bildirim iznini engelledi. Adres çubuğundaki kilit/zil simgesinden bildirimlere izin verin.'
    if (name === 'AbortError' || /push service/i.test(msg))
      return 'Tarayıcının bildirim servisine ulaşılamadı. Brave kullanıyorsanız Ayarlar → Gizlilik → "Push mesajlaşma için Google hizmetlerini kullan" seçeneğini açın; gizli sekmede bildirim çalışmaz.'
    return `Abonelik başarısız: ${name || 'hata'}${msg ? ` (${msg})` : ''}`
  }

  async function handleSubscribe() {
    if (!publicKey) return
    setBusy(true)
    setMessage(null)
    try {
      const perm = await Notification.requestPermission()
      if (perm !== 'granted') {
        if (perm === 'denied') {
          setStatus('denied')
        } else {
          // Pencere kapatıldı ya da tarayıcı izin isteğini sessizce engelledi
          // (Chrome "sessiz bildirim" modu adres çubuğunda küçük bir zil gösterir).
          setStatus('idle')
          setMessage(
            'İzin penceresi görünmediyse adres çubuğundaki zil ya da kilit simgesine tıklayıp bildirimlere izin verin, sonra tekrar basın.',
          )
        }
        return
      }
      const reg = await ensureSWRegistration()
      const sub = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(publicKey) as BufferSource,
      })
      const json = sub.toJSON()
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          endpoint: json.endpoint,
          keys: json.keys,
          il_slug: ilSlug,
          il_name: ilName,
        }),
      })
      if (!res.ok) throw new Error(`api:${res.status}`)
      setStatus('subscribed')
      setMessage(
        ilName
          ? `Tamam. ${ilName} ilinde yeni yüksek güvenli yangın tespit edilince bildirim alacaksınız.`
          : 'Tamam. Türkiye genelinde yeni yüksek güvenli yangın tespit edilince bildirim alacaksınız.',
      )
    } catch (err) {
      console.error(err)
      setStatus('idle')
      setMessage(hataMesaji(err))
    } finally {
      setBusy(false)
    }
  }

  async function handleUnsubscribe() {
    setBusy(true)
    try {
      const reg = await navigator.serviceWorker.getRegistration()
      const sub = reg ? await reg.pushManager.getSubscription() : null
      if (sub) {
        const { endpoint } = sub.toJSON()
        await sub.unsubscribe()
        await fetch('/api/subscribe', {
          method: 'DELETE',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ endpoint }),
        })
      }
      setStatus('idle')
      setMessage('Abonelik iptal edildi.')
    } catch (err) {
      console.error(err)
      setMessage('İptal sırasında hata oluştu. Tarayıcı ayarlarından bildirimi kapatabilirsiniz.')
    } finally {
      setBusy(false)
    }
  }

  // Görsel state mapping
  function renderButton() {
  const base =
    'w-full min-h-11 rounded-lg font-extrabold transition border'

  if (status === 'unsupported') {
    return (
      <button
        type="button"
        disabled
        className={`${base} text-[#64645f] bg-transparent border-[#3f3f3c] opacity-60 cursor-not-allowed`}
      >
        🔕 Bu tarayıcı bildirim desteklemiyor
      </button>
    )
  }

  if (status === 'no-public-key') {
    return (
      <button
        type="button"
        disabled
        className={`${base} text-[#64645f] bg-transparent border-[#3f3f3c] opacity-60 cursor-not-allowed`}
        title="VAPID public key tanımlı değil"
      >
        🔔 Bildirim aboneliği (yakında)
      </button>
    )
  }

  if (status === 'denied') {
    return (
      <button
        type="button"
        disabled
        className={`${base} text-[#a3a09a] bg-transparent border-[#3f3f3c] opacity-70 cursor-not-allowed`}
        title="Tarayıcı ayarlarından bildirim iznini açın"
      >
        🚫 Bildirim izni engellendi
      </button>
    )
  }

  if (status === 'subscribed') {
    return (
      <button
        type="button"
        disabled={busy}
        onClick={handleUnsubscribe}
        className={`${base} text-[#30c7a4] bg-[#30c7a4]/10 border-[#30c7a4] hover:bg-[#30c7a4]/20`}
      >
        {busy ? '...' : '✓ Aboneliği iptal et'}
      </button>
    )
  }

  return (
    <button
      type="button"
      disabled={busy || status === 'loading'}
      onClick={handleSubscribe}
      className={`${base} text-[#f4f2ec] bg-transparent border-[#64645f] hover:bg-[#30302d]`}
    >
      {busy
        ? 'Hazırlanıyor…'
        : status === 'loading'
          ? 'Yükleniyor…'
          : '🔔 Yangın bildirimlerine abone ol'}
    </button>
  )
  }

  // 'unsupported' yalnız tarayıcıda (effect içinde) atanır, navigator burada güvenli.
  // Durum için kalıcı açıklama; işlem sonucu mesajı (message) varsa o öncelikli.
  const ipucu =
    message ??
    (status === 'unsupported' && /iPad|iPhone|iPod/.test(navigator.userAgent)
      ? "iPhone/iPad'de bildirim için önce Safari'de Paylaş → Ana Ekrana Ekle ile siteyi ekleyin, sonra ana ekrandaki simgeden açın."
      : status === 'denied'
        ? 'Bildirim izni bu site için kapalı. Adres çubuğundaki kilit simgesi → Site ayarları → Bildirimler → İzin ver, sonra sayfayı yenileyin.'
        : null)

  return (
    <div>
      {renderButton()}
      {ipucu && (
        <p role="status" className="mt-2 text-[11px] leading-snug text-[#a3a09a]">
          {ipucu}
        </p>
      )}
    </div>
  )
}
