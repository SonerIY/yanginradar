'use client'

import { useEffect, useState } from 'react'
import { CANTA_LISTESI } from '@/lib/rehber/canta-listesi'

const STORAGE_KEY = 'yr-canta-kontrol-v1'
const TOPLAM = CANTA_LISTESI.reduce((n, g) => n + g.maddeler.length, 0)

function madde(gi: number, mi: number) {
  return `${gi}-${mi}`
}

/**
 * Hazırlık çantası kontrol listesi. İşaretler yalnız bu tarayıcıda saklanır
 * (localStorage); erişilemezse liste yine çalışır, sadece kaydetmez.
 */
export default function CantaKontrolListesi() {
  const [secili, setSecili] = useState<Record<string, boolean>>({})

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) setSecili(JSON.parse(raw))
    } catch {
      // gizli sekme ya da engellenmiş depolama: kaydetmeden devam
    }
  }, [])

  function guncelle(next: Record<string, boolean>) {
    setSecili(next)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      // yoksay
    }
  }

  function yazdir() {
    document.body.classList.add('yazdir-kontrol-listesi')
    const temizle = () => {
      document.body.classList.remove('yazdir-kontrol-listesi')
      window.removeEventListener('afterprint', temizle)
    }
    window.addEventListener('afterprint', temizle)
    window.print()
  }

  const tamam = Object.values(secili).filter(Boolean).length
  const yuzde = Math.round((tamam / TOPLAM) * 100)

  return (
    <section
      className="kontrol-listesi-yazdir mt-10 bg-[#262624] border border-[#3f3f3c] rounded-lg overflow-hidden"
      aria-labelledby="canta-kontrol-baslik"
    >
      <header className="px-5 py-4 border-b border-[#3f3f3c]">
        <h2 id="canta-kontrol-baslik" className="text-lg font-extrabold text-[#f4f2ec]">
          Hazırlık çantası kontrol listesi
        </h2>
        <div className="mt-3 flex items-center gap-3">
          <div
            className="flex-1 h-2 bg-[#1a1a18] rounded-full overflow-hidden"
            role="progressbar"
            aria-valuenow={tamam}
            aria-valuemin={0}
            aria-valuemax={TOPLAM}
            aria-label="Tamamlanan madde"
          >
            <div className="h-full bg-[#30c7a4] rounded-full transition-all" style={{ width: `${yuzde}%` }} />
          </div>
          <span className="text-sm font-bold text-[#a3a09a] tabular-nums">
            {tamam}/{TOPLAM}
          </span>
        </div>
      </header>

      <div className="px-5 py-4 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
        {CANTA_LISTESI.map((grup, gi) => (
          <fieldset key={grup.baslik}>
            <legend className="text-xs font-extrabold uppercase text-[#EF9F27] mb-2">{grup.baslik}</legend>
            <ul className="space-y-1.5">
              {grup.maddeler.map((m, mi) => {
                const id = madde(gi, mi)
                return (
                  <li key={id}>
                    <label className="flex items-start gap-2.5 cursor-pointer text-sm text-[#f4f2ec] leading-snug">
                      <input
                        type="checkbox"
                        className="mt-0.5 w-4 h-4 accent-[#30c7a4] shrink-0"
                        checked={Boolean(secili[id])}
                        onChange={(e) => guncelle({ ...secili, [id]: e.target.checked })}
                      />
                      <span className={secili[id] ? 'text-[#a3a09a] line-through' : ''}>{m}</span>
                    </label>
                  </li>
                )
              })}
            </ul>
          </fieldset>
        ))}
      </div>

      <footer className="kontrol-listesi-butonlar px-5 py-3 border-t border-[#3f3f3c] flex flex-wrap gap-2">
        <button
          type="button"
          onClick={yazdir}
          className="px-4 py-2 rounded-md bg-[#EF9F27] text-[#171716] text-sm font-extrabold hover:bg-[#f5b04a]"
        >
          Listeyi yazdır
        </button>
        <button
          type="button"
          onClick={() => guncelle({})}
          className="px-4 py-2 rounded-md border border-[#575750] text-sm font-bold text-[#a3a09a] hover:bg-[#30302d]"
        >
          İşaretleri temizle
        </button>
        <span className="text-xs text-[#64645f] self-center">İşaretler yalnız bu cihazda saklanır.</span>
      </footer>
    </section>
  )
}
