import type { RehberKategori, RehberYazi } from './types'
import { yanginHazirlikCantasi } from './yazilar/yangin-hazirlik-cantasi'
import { eviYanginaHazirlamak } from './yazilar/evi-yangina-hazirlamak'
import { yanginGorunceNeYapmali } from './yazilar/yangin-gorunce-ne-yapmali'
import { uyduYanginTespiti } from './yazilar/uydu-yangin-tespiti'
import { ormanYanginiNasilYayilir } from './yazilar/orman-yangini-nasil-yayilir'
import { turkiyeYanginMucadeleEnvanteri } from './yazilar/turkiye-yangin-mucadele-envanteri'
import { ailecePlanTahliye } from './yazilar/ailece-yangin-tahliye-plani'
import { ormanYanginiDumaniVeSaglik } from './yazilar/orman-yangini-dumani-ve-saglik'
import { aracAcilDurumCantasi } from './yazilar/arac-icin-acil-durum-cantasi'
import { ilkYardimCantasi } from './yazilar/ilk-yardim-cantasi-ne-olmali'
import { yanginRiskiYuksekGunlerdeNeYapmali } from './yazilar/yangin-riski-yuksek-gunlerde-ne-yapmali'
import { kisAylarindaOrmanYangini } from './yazilar/kis-aylarinda-orman-yangini'
import { yananAlanlaraFidanBagisi } from './yazilar/yanan-alanlara-fidan-bagisi'
import { dunyadaOrmanYanginiSezonlari } from './yazilar/dunyada-orman-yangini-sezonlari'
import { ormanYangininZararlari } from './yazilar/orman-yangininin-zararlari'
import { ormanYanginiNedenleriVeOnlemleri } from './yazilar/orman-yangini-nedenleri-ve-onlemleri'
import { ormandaAtesYakmaKurallari } from './yazilar/ormanda-ates-yakma-kurallari'
import { anizYakmaNedenYasak } from './yazilar/aniz-yakma-neden-yasak'
import { yanginIhbariNasilYapilir } from './yazilar/112-177-yangin-ihbari'
import { turkiyedeOrmanYanginiSezonu } from './yazilar/turkiyede-orman-yangini-sezonu'
import { evcilVeCiftlikHayvanlariYanginHazirligi } from './yazilar/evcil-ve-ciftlik-hayvanlari-yangin-hazirligi'
import { yanginSonrasiRuhSagligi } from './yazilar/yangin-sonrasi-ruh-sagligi'
import { yanginSonrasiEveDonus } from './yazilar/yangin-sonrasi-eve-donus'
import { ormanYanginiVeKonutSigortasi } from './yazilar/orman-yangini-ve-konut-sigortasi'
import { tarlaVeBahcedeYanginGuvenligi } from './yazilar/tarla-ve-bahcede-yangin-guvenligi'
import { yasliVeEngelliBireylerIcinYanginHazirligi } from './yazilar/yasli-ve-engelli-bireyler-icin-yangin-hazirligi'
import { ormanKoylerindeYanginGonulluluk } from './yazilar/orman-koylerinde-yangin-gonulluluk'
import { yangindaAracIleTahliye } from './yazilar/yanginda-arac-ile-tahliye'
import { yanikIlkYardim } from './yazilar/yanik-ilk-yardim'
import { yanginBolgesindeDroneYasagi } from './yazilar/yangin-bolgesinde-drone-yasagi'
import { denizKiyisindaYangindanKorunma } from './yazilar/deniz-kiyisinda-yangindan-korunma'

export type { RehberKategori, RehberYazi } from './types'

// Yeni yazı eklemek için: lib/rehber/yazilar/ altına dosya ekle, buraya import et.
// Sayfa, sitemap ve rehber listesi otomatik güncellenir.
const TUM_YAZILAR: RehberYazi[] = [
  yanginHazirlikCantasi,
  eviYanginaHazirlamak,
  yanginGorunceNeYapmali,
  uyduYanginTespiti,
  ormanYanginiNasilYayilir,
  turkiyeYanginMucadeleEnvanteri,
  ailecePlanTahliye,
  ormanYanginiDumaniVeSaglik,
  aracAcilDurumCantasi,
  ilkYardimCantasi,
  yanginRiskiYuksekGunlerdeNeYapmali,
  kisAylarindaOrmanYangini,
  yananAlanlaraFidanBagisi,
  dunyadaOrmanYanginiSezonlari,
  ormanYangininZararlari,
  ormanYanginiNedenleriVeOnlemleri,
  ormandaAtesYakmaKurallari,
  anizYakmaNedenYasak,
  yanginIhbariNasilYapilir,
  turkiyedeOrmanYanginiSezonu,
  evcilVeCiftlikHayvanlariYanginHazirligi,
  yanginSonrasiRuhSagligi,
  yanginSonrasiEveDonus,
  ormanYanginiVeKonutSigortasi,
  tarlaVeBahcedeYanginGuvenligi,
  yasliVeEngelliBireylerIcinYanginHazirligi,
  ormanKoylerindeYanginGonulluluk,
  yangindaAracIleTahliye,
  yanikIlkYardim,
  yanginBolgesindeDroneYasagi,
  denizKiyisindaYangindanKorunma,
]

/** Yeniden eskiye sıralı yazılar. */
export const REHBER_YAZILARI: RehberYazi[] = [...TUM_YAZILAR].sort((a, b) =>
  (b.updatedAt ?? b.publishedAt).localeCompare(a.updatedAt ?? a.publishedAt),
)

export const KATEGORILER: { id: RehberKategori; ad: string; aciklama: string }[] = [
  {
    id: 'hazirlik',
    ad: 'Hazırlık ve Korunma',
    aciklama: 'Yangın sezonu gelmeden evinizi, ailenizi ve tahliye planınızı hazırlayın.',
  },
  {
    id: 'yangin-aninda',
    ad: 'Yangın Anında',
    aciklama: 'İhbar, tahliye ve mahsur kalma durumlarında ne yapmanız gerektiği.',
  },
  {
    id: 'bilgi',
    ad: 'Bilim ve Veri',
    aciklama: 'Uydu verisi, yangın davranışı ve haritadaki bilgileri doğru okumak.',
  },
]

export function getYazi(slug: string): RehberYazi | undefined {
  return TUM_YAZILAR.find((y) => y.slug === slug)
}

export function kategoriAdi(id: RehberKategori): string {
  return KATEGORILER.find((k) => k.id === id)?.ad ?? id
}

/** Aynı kategoriden önce, sonra diğerlerinden en fazla `n` yazı. */
export function ilgiliYazilar(yazi: RehberYazi, n = 3): RehberYazi[] {
  const digerleri = REHBER_YAZILARI.filter((y) => y.slug !== yazi.slug)
  const ayni = digerleri.filter((y) => y.category === yazi.category)
  const farkli = digerleri.filter((y) => y.category !== yazi.category)
  return [...ayni, ...farkli].slice(0, n)
}
