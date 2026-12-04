import Link from 'next/link'
import { REHBER_YAZILARI, kategoriAdi } from '@/lib/rehber'

/** Ana sayfanın altında: hazırlık rehberine ve son yazılara giriş (sunucuda render edilir). */
export default function HomeRehber() {
  const sonYazilar = REHBER_YAZILARI.slice(0, 3)

  return (
    <section className="max-w-7xl w-full mx-auto px-4 py-8" aria-labelledby="hazirlik-baslik">
      <div className="grid gap-4 md:grid-cols-3">
        <div className="md:col-span-1 bg-[#262624] border border-[#3f3f3c] rounded-lg p-5">
          <h2 id="hazirlik-baslik" className="text-lg font-extrabold text-[#f4f2ec] mb-2">
            Yangına hazır mısınız?
          </h2>
          <p className="text-sm text-[#a3a09a] leading-relaxed mb-4">
            Haritada bir yangın gördüğünüzde yapılacakları önceden bilmek, o an doğru karar vermenizi
            kolaylaştırır. Tahliye çantanızı hazırlayın, evinizin çevresini yangına karşı düzenleyin.
          </p>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/rehber/yangin-hazirlik-cantasi" className="text-[#EF9F27] hover:underline font-bold">
                Acil durum çantasında neler olmalı? →
              </Link>
            </li>
            <li>
              <Link href="/rehber/evi-orman-yanginina-hazirlamak" className="text-[#EF9F27] hover:underline font-bold">
                Evinizi orman yangınına hazırlayın →
              </Link>
            </li>
            <li>
              <Link href="/rehber/orman-yangini-gorunce-ne-yapmali" className="text-[#EF9F27] hover:underline font-bold">
                Orman yangını görünce ne yapmalı? →
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2 bg-[#262624] border border-[#3f3f3c] rounded-lg p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-extrabold text-[#f4f2ec]">Rehberden son yazılar</h2>
            <Link href="/rehber" className="text-xs text-[#a3a09a] hover:text-[#f4f2ec]">
              Tümü →
            </Link>
          </div>
          <ul className="divide-y divide-[#3f3f3c]">
            {sonYazilar.map((y) => (
              <li key={y.slug} className="py-3">
                <Link href={`/rehber/${y.slug}`} className="group block">
                  <span className="text-[10px] uppercase font-extrabold text-[#a3a09a]">{kategoriAdi(y.category)}</span>
                  <span className="block font-bold text-[#f4f2ec] group-hover:text-[#EF9F27]">{y.title}</span>
                  <span className="block text-xs text-[#a3a09a] mt-1 leading-snug">{y.description}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-[#64645f]">
            Terimlere takıldıysanız <Link href="/sozluk" className="underline hover:text-[#a3a09a]">yangın sözlüğüne</Link>,
            haritayla ilgili sorular için <Link href="/sss" className="underline hover:text-[#a3a09a]">SSS</Link> sayfasına bakın.
          </p>
        </div>
      </div>
    </section>
  )
}
