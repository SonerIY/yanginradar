import Link from 'next/link'
import type { ReactNode } from 'react'
import AdInArticle from '@/components/ads/AdInArticle'
import MonthlyTrendChart from '@/components/charts/MonthlyTrendChart'

/** scripts/yil-ozeti.mjs çıktısının şekli (lib/data/yil-ozeti-<yıl>.json). */
export interface YilOzeti {
  yil: number
  uretildi: string
  ilkTarih: string
  sonTarih: string
  tumTespit: number
  sabitKaynakTespit: number
  sabitKaynakNokta: number
  tespit: number
  yuksekGuven: number
  olaySayisi: number
  aylik: number[]
  iller: { slug: string; ad: string; tespit: number; yuksekGuven: number }[]
  enBuyukOlaylar: Olay[]
  /** Tarım havzaları (anız yakma ovaları) dışındaki tespitler */
  tarimDisi?: {
    tespit: number
    aylik: number[]
    iller: { slug: string; ad: string; tespit: number; yuksekGuven: number }[]
    olaylar: Olay[]
  }
}
export interface Olay {
  iller: { slug: string; ad: string }[]
  baslangic: string
  bitis: string
  gorulenGun: number
  tespit: number
  yuksekGuven: number
  piksel: number
  enYuksekFrp: number
  lat: number
  lon: number
}
export interface Donem {
  ad: string
  /** Kümenin başlangıç tarihi bu aralıkta olmalı (YYYY-AA-GG). */
  bas: string
  bit: string
}

export const AYLAR = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara']
export const AY_TAM = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık']

export function tarih(d: string): string {
  const [, m, g] = d.split('-')
  return `${Number(g)} ${AY_TAM[Number(m) - 1]}`
}
export function aralik(a: string, b: string): string {
  return a === b ? tarih(a) : `${tarih(a)} – ${tarih(b)}`
}
export const sayi = (n: number) => n.toLocaleString('tr-TR')

export function OlayIller({ o }: { o: Olay }) {
  return (
    <>
      {o.iller.map((il, i) => (
        <span key={il.slug}>
          {i > 0 && ' / '}
          <Link href={`/il/${il.slug}`} className="text-[#f4f2ec] hover:text-[#EF9F27] underline">
            {il.ad}
          </Link>
        </span>
      ))}
    </>
  )
}

/** Yıl özeti sayfalarının uydu bölümü: aylık grafik, dönemlerdeki büyük kümeler, en büyük 15 küme, il sıralaması. */
export default function UyduBolumu({
  ozet,
  donemler,
  donemGiris,
  ayNotu,
  ilNotu,
}: {
  ozet: YilOzeti
  donemler: Donem[]
  donemGiris: ReactNode
  ayNotu: ReactNode
  ilNotu: ReactNode
}) {
  const aylik = ozet.aylik.map((count, i) => ({ month: AYLAR[i], count }))
  const enYogunAy = ozet.aylik.indexOf(Math.max(...ozet.aylik))
  const ilMax = ozet.iller[0]?.tespit ?? 1

  return (
    <>
      <h2 className="text-xl font-bold text-[#f4f2ec] mt-8 mb-3">Uydunun gözünden {ozet.yil}</h2>
      <p className="mb-3">
        NASA&apos;nın VIIRS uydusu {tarih(ozet.ilkTarih)} – {tarih(ozet.sonTarih)} {ozet.yil} arasında Türkiye sınırları
        içinde <strong className="text-[#f4f2ec]">{sayi(ozet.tumTespit)}</strong>{' '}orta ve yüksek güvenli ısı noktası
        gördü. Bunların {sayi(ozet.sabitKaynakTespit)}&apos;i, haftalarca aynı noktada ısı veren{' '}
        {ozet.sabitKaynakNokta} sabit kaynaktan (sanayi tesisleri, santraller) geliyor; bunları ayıkladık. Geriye kalan{' '}
        <strong className="text-[#f4f2ec]">{sayi(ozet.tespit)} tespit</strong>{' '}en çok {AY_TAM[enYogunAy]} ayında
        görüldü.
      </p>
      <section className="bg-[#262624] border border-[#3f3f3c] rounded-lg p-4 mb-3">
        <h3 className="text-sm font-extrabold text-[#f4f2ec] uppercase mb-3">Aylara göre uydu tespitleri</h3>
        <MonthlyTrendChart data={aylik} />
      </section>
      <p className="mb-3">
        {ayNotu} Uydu orman yangını ile tarla yangınını ayırt edemez, yalnızca ısıyı görür. Ayrıntısı{' '}
        <Link href="/rehber/uydu-yangin-tespiti-nasil-calisir" className="text-[#EF9F27] underline">
          uydu tespitleri nasıl okunur
        </Link>{' '}
        yazımızda.
      </p>

      {donemler.length > 0 && (
        <>
          <h3 className="text-lg font-bold text-[#f4f2ec] mt-6 mb-2">Yoğun günlerde uydunun gördüğü büyük yangınlar</h3>
          <p className="mb-3">
            {donemGiris} &quot;Görüldüğü gün&quot;, uydunun o bölgede ısı algıladığı gün sayısıdır; resmî söndürme
            süresi değildir, ama yangının kabaca ne kadar sürdüğünü gösterir.
          </p>
          {donemler.map((d) => {
            const liste = ozet.enBuyukOlaylar.filter((o) => o.baslangic >= d.bas && o.baslangic <= d.bit)
            if (liste.length === 0) return null
            return (
              <div key={d.ad} className="mb-4">
                <h4 className="font-bold text-[#EF9F27] mb-1">{d.ad}</h4>
                <ul className="list-disc pl-5 space-y-1">
                  {liste.map((o) => (
                    <li key={`${o.lat},${o.lon},${o.baslangic}`}>
                      <OlayIller o={o} />: {aralik(o.baslangic, o.bitis)}, {o.gorulenGun} gün görüldü,{' '}
                      {sayi(o.tespit)} tespit ({o.yuksekGuven} yüksek güvenli), en yüksek ışınım gücü {o.enYuksekFrp} MW.
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </>
      )}

      <AdInArticle />

      <h3 className="text-lg font-bold text-[#f4f2ec] mt-6 mb-2">Yılın en büyük 15 ısı kümesi</h3>
      <p className="mb-3">
        Aşağıdaki liste, kapladığı alana göre (farklı uydu piksellerinin sayısı) sıralanmış en büyük kümeleri
        gösteriyor. Bir bölümü orman yangını, bir bölümü tarım alanı yangınıdır. Güneydoğu Anadolu ve
        Çukurova&apos;daki uzun süreli kümeler büyük olasılıkla anız ve tarla artığı yakmadır.
      </p>
      <div className="overflow-x-auto mb-3">
        <table className="w-full text-left border border-[#3f3f3c] text-xs">
          <thead className="bg-[#262624] text-[#f4f2ec]">
            <tr>
              <th className="p-2">İl</th>
              <th className="p-2">Tarih</th>
              <th className="p-2">Görüldüğü gün</th>
              <th className="p-2">Tespit</th>
              <th className="p-2">En yüksek FRP</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#3f3f3c]">
            {ozet.enBuyukOlaylar.map((o) => (
              <tr key={`${o.lat},${o.lon},${o.baslangic}`}>
                <td className="p-2"><OlayIller o={o} /></td>
                <td className="p-2 whitespace-nowrap">{aralik(o.baslangic, o.bitis)}</td>
                <td className="p-2">{o.gorulenGun}</td>
                <td className="p-2">{sayi(o.tespit)}</td>
                <td className="p-2">{o.enYuksekFrp} MW</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3 className="text-lg font-bold text-[#f4f2ec] mt-6 mb-2">Uydu verisine göre en çok tespit görülen iller</h3>
      <ol className="space-y-1.5 mb-3">
        {ozet.iller.map((il, i) => (
          <li key={il.slug}>
            <Link href={`/il/${il.slug}`} className="flex items-center gap-3 hover:bg-[#30302d] rounded px-2 py-1.5">
              <span className="text-xs font-bold text-[#64645f] w-6 text-right">{i + 1}.</span>
              <span className="text-[#f4f2ec] font-bold w-28 truncate">{il.ad}</span>
              <span className="flex-1 h-2 bg-[#1a1a18] rounded-full overflow-hidden">
                <span className="block h-full bg-[#EF9F27] rounded-full" style={{ width: `${(il.tespit / ilMax) * 100}%` }} />
              </span>
              <span className="text-[#E24B4A] font-bold w-14 text-right">{sayi(il.tespit)}</span>
            </Link>
          </li>
        ))}
      </ol>
      <p className="mb-3">{ilNotu}</p>
    </>
  )
}

/** Yöntem paragrafı (iki yıl sayfasında ortak). */
export function YontemNotu({ ozet }: { ozet: YilOzeti }) {
  return (
    <section className="mt-8">
      <h2 className="text-lg font-bold text-[#f4f2ec] mb-2">Yöntem</h2>
      <p className="mb-2">
        Uydu bölümü, NASA FIRMS&apos;in Suomi NPP uydusundaki (2 Kasım 2026 sonrasında NOAA-20 ve NOAA-21) VIIRS sensörüne ait yüksek ve orta güvenli tespitlerden
        üretildi (son güncelleme: {tarih(ozet.uretildi)} {ozet.uretildi.slice(0, 4)}). Yaklaşık 1 km&apos;lik bir
        hücrede yıl içinde 15 ya da daha fazla farklı günde ısı görülen noktalar sabit kaynak sayılıp çıkarıldı.
        Birbirine 3 km&apos;den yakın ve en fazla 2 gün arayla görülen tespitler aynı küme kabul edildi. Bu bir tahmin
        yöntemidir: yakın iki yangın tek küme görünebilir, bulut ve duman bazı tespitleri gizleyebilir. Yanan alanın
        hektar olarak ölçümü uydu tespitlerinden yapılamaz, bu yüzden alan rakamları yalnızca resmî kaynaklardan
        verildi.
      </p>
    </section>
  )
}
