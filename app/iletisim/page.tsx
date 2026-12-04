import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/ui/Navbar'
import { CONTACT_EMAIL, SITE_AUTHOR } from '@/lib/site'

export const metadata: Metadata = {
  title: 'İletişim | YangınRadar',
  description:
    'YangınRadar ile iletişim: hata bildirimi, veri düzeltme, öneri ve basın talepleri. Acil durumlarda 112 Acil Çağrı Merkezi’ni arayın.',
  alternates: { canonical: 'https://yanginradar.com/iletisim' },
}

export default function IletisimPage() {
  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />

      <div className="max-w-3xl w-full mx-auto px-4 py-8 text-sm leading-relaxed">
        <h1 className="text-3xl font-extrabold text-[#f4f2ec] mb-6">İletişim</h1>

        <section className="mb-6 p-4 bg-[#3a1f1d] border border-[#7b3531] rounded-lg">
          <h2 className="text-lg font-bold text-[#E24B4A] mb-2">Yangın mı görüyorsunuz?</h2>
          <p className="text-[#f4f2ec]">
            Bu sayfa acil durumlar için değildir. Duman ya da alev gördüğünüzde bize yazmak yerine hemen{' '}
            <strong>112</strong>&apos;yi (Acil Çağrı) arayın. Orman yangınları için <strong>177</strong> (Orman
            Yangını İhbar Hattı) de kullanılabilir. YangınRadar resmî bir kurum değildir ve ihbarları
            ilgili birimlere iletmez.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-lg font-bold text-[#EF9F27] mb-2">E-posta</h2>
          <p className="text-[#a3a09a]">
            Bize{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#EF9F27] underline">
              {CONTACT_EMAIL}
            </a>{' '}
            adresinden ulaşabilirsiniz. Mesajlar genellikle birkaç iş günü içinde yanıtlanır.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="text-lg font-bold text-[#EF9F27] mb-2">Hangi konularda yazabilirsiniz?</h2>
          <ul className="text-[#a3a09a] space-y-2 list-disc pl-5">
            <li>
              <strong className="text-[#f4f2ec]">Hatalı konum ya da il eşleşmesi:</strong> Haritadaki bir noktanın
              yanlış ile atandığını düşünüyorsanız tarih, saat ve koordinatı yazın.
            </li>
            <li>
              <strong className="text-[#f4f2ec]">Rehber yazılarında düzeltme:</strong> Bir bilginin eksik ya da
              güncel olmadığını fark ederseniz yazının adresini ve kaynağınızı paylaşın. Doğrulanan
              düzeltmeleri yazıya işleriz.
            </li>
            <li>
              <strong className="text-[#f4f2ec]">Bildirim sorunları:</strong> Yangın bildirimlerine abone
              olurken sorun yaşıyorsanız kullandığınız cihazı, tarayıcıyı ve ekranda gördüğünüz mesajı
              yazın.
            </li>
            <li>
              <strong className="text-[#f4f2ec]">Öneri, basın ve iş birliği talepleri.</strong>
            </li>
          </ul>
        </section>

        <section className="mb-6">
          <h2 className="text-lg font-bold text-[#EF9F27] mb-2">Siteyi kim hazırlıyor?</h2>
          <p className="text-[#a3a09a]">
            YangınRadar, {SITE_AUTHOR} tarafından bağımsız olarak geliştirilen bir projedir. Verilerin nereden
            geldiğini ve nasıl işlendiğini <Link href="/hakkinda" className="text-[#EF9F27] underline">Hakkında</Link>{' '}
            sayfasında, sık sorulan soruları <Link href="/sss" className="text-[#EF9F27] underline">SSS</Link>{' '}
            sayfasında bulabilirsiniz. Kişisel verilerin nasıl işlendiği{' '}
            <Link href="/gizlilik" className="text-[#EF9F27] underline">Gizlilik Politikası</Link>&apos;nda
            anlatılır.
          </p>
        </section>
      </div>
    </main>
  )
}
