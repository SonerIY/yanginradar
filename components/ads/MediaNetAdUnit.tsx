'use client'

import { useEffect, useId, useRef } from 'react'

interface Props {
  /** Media.net dashboard'undan alınan tag id (genelde 9-10 haneli sayı). */
  tagId: string
  width: number
  height: number
  className?: string
}

declare global {
  interface Window {
    _mNHandle?: {
      queue?: Array<() => void>
    }
    _mNDetails?: {
      loadTag: (divId: string, sizes: string, tagId: string) => void
    }
  }
}

/**
 * Tek bir Media.net reklam birimi. CID yoksa null döner.
 * Media.net script yüklemesi async olduğu için queue üzerinden gönderiyoruz;
 * script hazır olunca otomatik tetiklenir.
 */
export default function MediaNetAdUnit({ tagId, width, height, className }: Props) {
  const cid = process.env.NEXT_PUBLIC_MEDIANET_CID
  const reactId = useId()
  // useId tarafından üretilen ":r0:" formatını DOM-safe yap
  const divId = `mn-${reactId.replace(/[:]/g, '_')}-${tagId}`
  const pushed = useRef(false)

  useEffect(() => {
    if (!cid || !tagId || pushed.current) return
    pushed.current = true

    const trigger = () => {
      try {
        window._mNDetails?.loadTag(divId, `${width}x${height}`, tagId)
      } catch {
        // script daha gelmediyse queue zaten retry edecek
      }
    }

    window._mNHandle = window._mNHandle || { queue: [] }
    window._mNHandle.queue = window._mNHandle.queue || []
    window._mNHandle.queue.push(trigger)
  }, [cid, divId, tagId, width, height])

  if (!cid || !tagId) return null

  return (
    <div
      id={divId}
      className={className}
      style={{ width, height, display: 'block', maxWidth: '100%' }}
    />
  )
}
