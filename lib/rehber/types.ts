export type RehberKategori = 'hazirlik' | 'yangin-aninda' | 'bilgi'

export interface RehberKaynak {
  title: string
  url: string
}

export interface RehberYazi {
  slug: string
  title: string
  /** Arama sonuçlarında görünen kısa açıklama (yaklaşık 150-160 karakter). */
  description: string
  category: RehberKategori
  /** YYYY-MM-DD */
  publishedAt: string
  /** YYYY-MM-DD, içerik güncellendiğinde */
  updatedAt?: string
  /** Markdown gövde */
  body: string
  sources: RehberKaynak[]
  /** Yazının sonunda gösterilecek etkileşimli araç */
  tool?: 'canta-kontrol'
}
