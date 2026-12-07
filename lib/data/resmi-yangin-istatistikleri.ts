// Orman Genel Müdürlüğü (OGM) yıllık orman yangını istatistikleri.
// 2012–2023: TMMOB, "Orman yangınlarının nedeni de çözümü de politiktir" (OGM 2025a verisinden tablo).
// 2024: OGM 2024 verisi (Ormancılar Derneği 2015–2024 toplamlarıyla tutarlı: 27.332 yangın, 257.622 ha).
// 2025: OGM 2025 Faaliyet Raporu. 2026: Tarım ve Orman Bakanı Yumaklı, 5 Kasım 2026 (1 Ocak–5 Kasım).
export interface ResmiYil {
  yil: number
  yangin: number
  hektar: number
}

export const RESMI_ISTATISTIK: ResmiYil[] = [
  { yil: 2012, yangin: 2450, hektar: 10454 },
  { yil: 2013, yangin: 3755, hektar: 11456 },
  { yil: 2014, yangin: 2149, hektar: 3117 },
  { yil: 2015, yangin: 2150, hektar: 3219 },
  { yil: 2016, yangin: 3188, hektar: 9156 },
  { yil: 2017, yangin: 2411, hektar: 11993 },
  { yil: 2018, yangin: 2167, hektar: 5644 },
  { yil: 2019, yangin: 2688, hektar: 11332 },
  { yil: 2020, yangin: 3399, hektar: 20971 },
  { yil: 2021, yangin: 2793, hektar: 139503 },
  { yil: 2022, yangin: 2160, hektar: 12799 },
  { yil: 2023, yangin: 2579, hektar: 15520 },
  { yil: 2024, yangin: 3797, hektar: 27485 },
  { yil: 2025, yangin: 3224, hektar: 81473 },
  { yil: 2026, yangin: 2111, hektar: 24527 },
]

export const resmiYil = (yil: number) => RESMI_ISTATISTIK.find((r) => r.yil === yil)

export const KAYNAK_TMMOB = {
  ad: 'TMMOB — Orman yangınlarının nedeni de çözümü de politiktir (OGM verisinden 1990–2024 yangın sayısı ve yanan alan tablosu)',
  url: 'https://www.tmmob.org.tr/sites/default/files/cilt1_1.pdf',
}
export const KAYNAK_DERNEK = {
  ad: 'Türkiye Ormancılar Derneği — Orman Yangın İstatistikleri (1937–2024)',
  url: 'https://www.ormancilardernegi.org/Yangin',
}
