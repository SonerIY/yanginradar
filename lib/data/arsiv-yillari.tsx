import Link from 'next/link'
import type { ReactNode } from 'react'

// 2012–2024 yıl özeti sayfalarının yazılı içeriği. Rakamlar ve olaylar yalnızca kaynaklarda doğrulananlardır;
// doğrulanamayan uydu kümeleri sayfada yalnızca il ve tarih olarak gösterilir.

export interface ArsivOlay {
  baslik: string
  metin: ReactNode
}
export interface Kaynak {
  ad: string
  url: string
}
export interface ArsivYiliIcerik {
  yil: number
  /** Arama sonucu başlığının yıldan sonraki kısmı */
  baslikEki: string
  aciklama: string
  giris: ReactNode
  olaylar: ArsivOlay[]
  /** Uydu bölümüne özel yorum */
  uyduNotu?: ReactNode
  kaynaklar: Kaynak[]
}

const L = ({ to, children }: { to: string; children: ReactNode }) => (
  <Link href={to} className="text-[#EF9F27] underline">
    {children}
  </Link>
)

export const ARSIV_YILLARI: ArsivYiliIcerik[] = [
  {
    yil: 2012,
    baslikEki: 'resmî bilanço ve uydu verisi',
    aciklama:
      "2012'de Türkiye'de 2.450 orman yangınında 10.454 hektar alan yandı. NASA uydusunun 2012'de gördüğü yangınlar, aylara ve illere göre dağılım.",
    giris: (
      <>
        2012, YangınRadar uydu arşivinin başladığı yıl. NASA&apos;nın VIIRS sensörünü taşıyan Suomi NPP uydusu
        20 Ocak 2012&apos;den beri Türkiye üzerinden günde iki kez geçiyor. Bu sayfada o yılın resmî orman yangını
        bilançosunu ve uydunun gördüklerini bir araya getirdik.
      </>
    ),
    olaylar: [],
    uyduNotu: (
      <>
        2012&apos;de uydunun gördüğü ısı noktalarının büyük bölümü Çukurova ve Güneydoğu Anadolu&apos;daki hasat
        sonrası anız yakmalarından geliyor. Tarım havzaları dışında kalan kümeler daha küçük. En belirginleri Ağustos
        başında ve sonunda Hatay&apos;da, Ağustos sonunda Antalya&apos;da görüldü.
      </>
    ),
    kaynaklar: [],
  },
  {
    yil: 2013,
    baslikEki: 'yangın sayısında zirve yılı',
    aciklama:
      "2013'te Türkiye'de 3.755 orman yangını çıktı ve 11.456 hektar alan yandı. 2012–2024 arasında en çok yangın çıkan ikinci yıl; uydu verisiyle aylık ve il bazında dağılım.",
    giris: (
      <>
        2013, yangın sayısı bakımından olağan dışı bir yıldı: 3.755 orman yangını, 2012–2024 arasında yalnızca
        2024&apos;te aşıldı. Buna karşın yanan alan 11.456 hektarda kaldı; yangın başına ortalama 3 hektar. Yani
        yangınların çoğu küçükken söndürüldü.
      </>
    ),
    olaylar: [],
    uyduNotu: (
      <>
        Uydu verisinde 2013&apos;ün öne çıkan özelliği İç Anadolu&apos;daki yaygın tespitler: Ankara, Yozgat, Konya
        ve Kırşehir tarım havzaları dışındaki listenin başında. Bu bölgelerdeki ısı noktalarının çoğu buğday
        hasadından sonra yakılan anızdır. Orman yangını olarak en büyük küme Ağustos başında Hatay&apos;da görüldü.
      </>
    ),
    kaynaklar: [],
  },
  {
    yil: 2014,
    baslikEki: 'son yılların en sakin sezonu',
    aciklama:
      "2014'te Türkiye'de 2.149 orman yangınında 3.117 hektar alan yandı; 2012'den bu yana en az alanın yandığı yıl. Uydu verisiyle aylık ve il bazında dağılım.",
    giris: (
      <>
        2014, uydu arşivimizdeki en sakin orman yangını yılı. 2.149 yangında yalnızca 3.117 hektar alan yandı; bu,
        2012–2026 arasındaki en düşük rakam. Uydu tespitleri de bunu doğruluyor: tarım havzaları dışındaki tespit
        sayısı 2012–2026 ortalamasının yarısı kadar.
      </>
    ),
    olaylar: [],
    uyduNotu: (
      <>
        2014&apos;te büyük bir orman yangını kümesi yok. Tarım havzaları dışındaki en büyük küme bile Ağustos
        sonunda Muğla&apos;da 2 gün süren, 42 piksellik bir yangındı. Karşılaştırma için: 2021&apos;deki Manavgat
        yangını uydu verisinde 1.749 piksel kapladı.
      </>
    ),
    kaynaklar: [],
  },
  {
    yil: 2015,
    baslikEki: 'az alan yandı, tarla yangınları arttı',
    aciklama:
      "2015'te Türkiye'de 2.150 orman yangınında 3.219 hektar alan yandı. Uydu ise anız yakmaları nedeniyle arşivin en yoğun yılını gördü. Aylık ve il bazında dağılım.",
    giris: (
      <>
        2015 ilginç bir tezat yılı. Ormanlar açısından sakin geçti: 2.150 yangında 3.219 hektar yandı, 2014&apos;ten
        sonraki en düşük rakam. Ama uydu, arşivinin en çok ısı noktasını bu yıl gördü. Fark, tarım alanlarındaki
        yakmalardan geliyor.
      </>
    ),
    olaylar: [],
    uyduNotu: (
      <>
        Şanlıurfa, Diyarbakır ve Mardin&apos;deki tespitler 2015&apos;te bir önceki yılın neredeyse üç katına çıktı. Tarım
        havzaları dışında da Yozgat ve Konya gibi tahıl illeri listenin başında. Hakkari&apos;de Temmuz sonundan
        Ağustos sonuna kadar 26 gün süren uzun bir küme var; uydu ısının kaynağını ayırt edemez.
      </>
    ),
    kaynaklar: [],
  },
  {
    yil: 2016,
    baslikEki: 'Kumluca ve Adrasan yangınları',
    aciklama:
      "2016'da Türkiye'de 3.188 orman yangınında 9.156 hektar alan yandı. Haziran sonundaki Antalya Kumluca ve Adrasan yangınları; uydu verisiyle aylık ve il bazında dağılım.",
    giris: (
      <>
        2016&apos;da 3.188 orman yangını çıktı ve 9.156 hektar alan yandı. Sezonun akılda kalan yangınları Haziran
        sonunda Antalya&apos;nın Kumluca ilçesinde ve turizm bölgesi Adrasan&apos;da yaşandı.
      </>
    ),
    olaylar: [
      {
        baslik: '24–27 Haziran, Antalya Kumluca ve Adrasan',
        metin: (
          <>
            Bakanlık açıklamasına göre Kumluca&apos;da 24 Haziran&apos;dan itibaren üç yangın başladı. İki Kumluca
            yangını 27 Haziran öğleden sonra, Adrasan yangını aynı akşam kontrol altına alındı. Evler ve seralar zarar
            gördü. Yanan alan için basında 50 ile 500 hektar arasında değişen rakamlar geçti; resmî toplam
            bulunamadı. Uydu verisinde bu iki yangın, Antalya&apos;daki 24–26 ve 26–27 Haziran kümeleri olarak
            görünüyor.
          </>
        ),
      },
    ],
    kaynaklar: [
      {
        ad: 'Türkiye Gazetesi — Kumluca’daki yangın kontrol altına alındı (Haziran 2016)',
        url: 'https://www.turkiyegazetesi.com.tr/yasam/kumlucadaki-yangin-kontrol-altina-alindi-381432',
      },
      {
        ad: 'Türkiye Gazetesi — Adrasan’daki orman yangını kontrol altına alındı (Haziran 2016)',
        url: 'https://www.turkiyegazetesi.com.tr/yasam/adrasandaki-orman-yangini-kontrol-altina-alindi-381506',
      },
    ],
  },
  {
    yil: 2017,
    baslikEki: 'rekor sıcaklıklar ve Antalya yangınları',
    aciklama:
      "2017'de Türkiye'de 2.411 orman yangınında 11.993 hektar alan yandı. Haziran sonu Antalya Gazipaşa yangını; uydu verisiyle aylık ve il bazında dağılım.",
    giris: (
      <>
        2017&apos;de 2.411 orman yangınında 11.993 hektar alan yandı; yangın sayısı ortalamanın altında olsa da yanan
        alan bir önceki yılı geçti. Haziran sonundaki sıcak hava dalgası Antalya kıyılarında art arda yangınlara yol
        açtı.
      </>
    ),
    olaylar: [
      {
        baslik: '30 Haziran, Antalya Gazipaşa',
        metin: (
          <>
            Gazipaşa&apos;nın Beyobası Mahallesi&apos;nde sabah saatlerinde orman yangını çıktı. Uydu, yılın tarım
            havzaları dışındaki en büyük kümesini aynı gün bu bölgede gördü: tek günde 117 farklı pikselde ısı.
          </>
        ),
      },
    ],
    uyduNotu: (
      <>
        Eylül&apos;de Bilecik&apos;te ve Muğla&apos;da, Temmuz sonunda İzmir&apos;de birer belirgin küme var. Bunlar
        tek ya da birkaç günde sona eren, orman yangınına özgü kısa ve yoğun kümeler.
      </>
    ),
    kaynaklar: [
      {
        ad: 'TRT Haber — Rekor sıcaklık Antalya’nın ciğerlerini yaktı (2017)',
        url: 'https://www.trthaber.com/haber/turkiye/rekor-sicaklik-antalyanin-cigerlerini-yakti-322688.html',
      },
    ],
  },
  {
    yil: 2018,
    baslikEki: 'sakin bir sezon',
    aciklama:
      "2018'de Türkiye'de 2.167 orman yangınında 5.644 hektar alan yandı. Uydu verisiyle 2018 yangınlarının aylara ve illere göre dağılımı.",
    giris: (
      <>
        2018, ormanlar için görece sakin geçti: 2.167 yangında 5.644 hektar alan yandı. 2021 hariç tutulsa bile bu, 2012–2024 ortalamasının
        yarısından az. Büyük, günlerce süren bir orman yangını yaşanmadı.
      </>
    ),
    olaylar: [],
    uyduNotu: (
      <>
        Tarım havzaları dışındaki kümelerin önemli bir bölümü Doğu ve Güneydoğu&apos;nun dağlık illerinde (Bingöl,
        Bitlis, Şırnak, Hakkari). Mayıs başında ve sonunda Hatay&apos;da da iki küme var; bahar aylarında görülmesi
        tarla ve mera yakmasına işaret edebilir.
      </>
    ),
    kaynaklar: [],
  },
  {
    yil: 2019,
    baslikEki: 'İzmir Karabağlar–Menderes–Seferihisar yangını',
    aciklama:
      "2019'da Türkiye'de 2.688 orman yangınında 11.332 hektar alan yandı. 18 Ağustos İzmir Karabağlar yangını Menderes ve Seferihisar'a yayıldı. Uydu verisiyle yıl özeti.",
    giris: (
      <>
        2019&apos;da 2.688 orman yangınında 11.332 hektar alan yandı. Yılın en büyük yangını Ağustos&apos;ta
        İzmir&apos;de çıktı ve kent merkezine yakın ormanları etkiledi.
      </>
    ),
    olaylar: [
      {
        baslik: '18–20 Ağustos, İzmir Karabağlar, Menderes ve Seferihisar',
        metin: (
          <>
            Yangın 18 Ağustos Pazar günü Karabağlar&apos;ın Tırazlı Mahallesi&apos;nde başladı ve rüzgârla Menderes
            ve Seferihisar sınırlarına sıçradı. İlk resmî açıklamada yaklaşık 500 hektar denildi; TMMOB Orman
            Mühendisleri Odası İzmir Şubesi&apos;nin sonraki değerlendirmesi ise yaklaşık 6.500 hektar orman
            alanının tahrip olduğunu belirtti. Uydu bu yangını 3 gün boyunca, 285 farklı pikselde gördü: yılın tarım
            havzaları dışındaki açık ara en büyük kümesi.
          </>
        ),
      },
    ],
    kaynaklar: [
      {
        ad: 'bianet — TMMOB İzmir: Yangınlarda 6 bin 500 hektarlık orman alanı tahrip oldu (Ağustos 2019)',
        url: 'https://bianet.org/haber/tmmob-izmir-yanginlarda-6-bin-500-hektarlik-orman-alani-tahrip-oldu-212346',
      },
      {
        ad: 'NTV — İzmir Karabağlar’da orman yangını (Ağustos 2019)',
        url: 'https://www.ntv.com.tr/turkiye/izmir-karabaglarda-orman-yangini,seBEGOl7pEm_GYCtqDg8Lg',
      },
    ],
  },
  {
    yil: 2020,
    baslikEki: 'Hatay yangınları',
    aciklama:
      "2020'de Türkiye'de 3.399 orman yangınında 20.971 hektar alan yandı. Eylül'de Samandağ, Ekim'de Belen'de çıkan Hatay yangınları; uydu verisiyle yıl özeti.",
    giris: (
      <>
        2020&apos;de 3.399 orman yangınında 20.971 hektar alan yandı; yanan alan bir önceki yılın neredeyse iki katı.
        Sezonun öne çıkan bölgesi Hatay oldu: Eylül ve Ekim&apos;deki iki büyük yangın evleri ve iş yerlerini de
        etkiledi.
      </>
    ),
    olaylar: [
      {
        baslik: '5 Eylül, Hatay Samandağ',
        metin: (
          <>
            Samandağ&apos;da başlayan yangın 2020&apos;nin en büyük orman yangınları arasında gösterildi. Uydu bu
            bölgede 5–9 Eylül arasında 5 gün boyunca ısı gördü; tarım havzaları dışındaki yılın en büyük kümesi
            (202 piksel).
          </>
        ),
      },
      {
        baslik: '9–10 Ekim, Hatay Belen',
        metin: (
          <>
            Belen&apos;in Sarımazı Mahallesi&apos;nde başlayan yangın İskenderun ve Arsuz&apos;a yayıldı, 33 saat
            sonra kontrol altına alındı. Dönemin Tarım ve Orman Bakanı yanan alanın 300–400 hektar olduğunu açıkladı.
          </>
        ),
      },
    ],
    uyduNotu: (
      <>
        23–26 Ağustos&apos;ta Adana&apos;nın kuzeyindeki ormanlık kesimde ve Eylül başında Kastamonu&apos;da da birkaç
        gün süren büyük kümeler var.
      </>
    ),
    kaynaklar: [
      {
        ad: 'Cumhuriyet — Pakdemirli’den yanan alanlar için açıklama (Ekim 2020, Belen)',
        url: 'https://www.cumhuriyet.com.tr/haber/pakdemirliden-yanan-alanlar-icin-aciklama-bir-metrekaresi-dahi-1773207',
      },
      {
        ad: 'bianet — Hatay’daki yangınlardan 500’den fazla aile etkilendi',
        url: 'https://bianet.org/haber/hatay-daki-yanginlardan-500-den-fazla-aile-etkilendi-232835',
      },
    ],
  },
  {
    yil: 2021,
    baslikEki: 'Manavgat, Marmaris ve Milas: kayıtların en ağır yılı',
    aciklama:
      "2021'de Türkiye'de 2.793 orman yangınında 139.503 hektar alan yandı. Manavgat (26.903 ha), Milas, Köyceğiz ve Marmaris yangınları; uydunun gördüğü en büyük yangınlar.",
    giris: (
      <>
        2021, Türkiye&apos;nin modern kayıtlarındaki en ağır orman yangını yılı. 2.793 yangında{' '}
        <strong className="text-[#f4f2ec]">139.503 hektar</strong>{' '}alan yandı; bu, 2012–2024 arasındaki diğer 12
        yılın toplamına neredeyse eşit. 28 Temmuz&apos;dan itibaren iki hafta boyunca Akdeniz ve Ege kıyılarında onlarca
        yangın aynı anda sürdü; resmî açıklamalara göre en az 8 kişi hayatını kaybetti.
      </>
    ),
    olaylar: [
      {
        baslik: '28 Temmuz – 6 Ağustos, Antalya Manavgat',
        metin: (
          <>
            Türkiye&apos;nin kayıtlara geçen en büyük orman yangını: OGM verisine göre 26.903 hektar. Aynı günlerde
            Antalya Gündoğmuş&apos;ta (8.667 ha) ve 2 Ağustos&apos;ta Taşağıl&apos;da (6.571 ha) da büyük yangınlar
            çıktı. Uydu Manavgat yangınını 10 gün boyunca 1.749 farklı pikselde gördü; arşivimizdeki en büyük tek
            küme.
          </>
        ),
      },
      {
        baslik: '29 Temmuz – 12 Ağustos, Muğla: Marmaris, Köyceğiz ve Milas',
        metin: (
          <>
            Köyceğiz (10.737 ha) ve Marmaris (9.052 ha) yangınları 29 Temmuz&apos;da, Milas–Karacahisar yangını
            (12.764 ha) 31 Temmuz&apos;da başladı. Milas yangını 4 Ağustos&apos;ta Kemerköy Termik Santrali&apos;nin
            sahasına girdi, santral boşaltıldı. Uydu verisinde Muğla&apos;da 4 ayrı büyük küme var; Köyceğiz kümesi
            15 gün boyunca görüldü.
          </>
        ),
      },
      {
        baslik: '15 Temmuz ve 28 Temmuz, Mersin',
        metin: (
          <>
            Gülnar&apos;daki yangın (6.397 ha) sezonun ilk büyük yangınıydı. Temmuz sonunda Mersin&apos;de iki büyük
            küme daha görüldü.
          </>
        ),
      },
    ],
    uyduNotu: (
      <>
        2021, uydu verisinde de diğer yıllardan açıkça ayrılıyor: bu yıl tarım havzaları dışındaki tespitlerin en çok
        görüldüğü iller Antalya ve Muğla. Diğer yıllarda bu listenin başında tahıl ve dağ illeri yer alıyor.
      </>
    ),
    kaynaklar: [
      {
        ad: 'Vikipedi — Türkiye’deki orman yangınları (2021 bölümü)',
        url: 'https://tr.wikipedia.org/wiki/T%C3%BCrkiye%27deki_orman_yang%C4%B1nlar%C4%B1',
      },
    ],
  },
  {
    yil: 2022,
    baslikEki: 'Marmaris Bördübet, Datça ve Mersin yangınları',
    aciklama:
      "2022'de Türkiye'de 2.160 orman yangınında 12.799 hektar alan yandı. Haziran'da Marmaris Bördübet (yaklaşık 4.500 ha), Eylül'de Mersin Gülnar–Silifke yangını; uydu verisiyle yıl özeti.",
    giris: (
      <>
        2022&apos;de 2.160 orman yangınında 12.799 hektar alan yandı. 2021&apos;in ağır yaralarının ardından Muğla
        yine sezonun en çok etkilenen ili oldu.
      </>
    ),
    olaylar: [
      {
        baslik: '21–23 Haziran, Muğla Marmaris (Bördübet)',
        metin: (
          <>
            Hisarönü&apos;nün Bördübet mevkiinde başlayan yangında yetkililere göre yaklaşık 4.500 hektar alan yandı.
            Uydu bu yangını yılın tarım havzaları dışındaki en büyük kümesi olarak gördü (182 piksel).
          </>
        ),
      },
      { baslik: '13 Temmuz, Muğla Datça', metin: <>Datça Yarımadası&apos;nda orman yangını çıktı; uydu 13–14 Temmuz&apos;da bölgede ısı gördü.</> },
      {
        baslik: '7–8 Eylül, Mersin Gülnar ve Silifke',
        metin: (
          <>
            Gülnar&apos;ın Büyükeceli Mahallesi&apos;nde başlayan yangın Silifke&apos;ye kadar yayıldı, yüzlerce ev
            boşaltıldı. Vali yangının 29 saat sonra kontrol altına alındığını, yaklaşık 1.500 hektar alanın zarar
            gördüğünü açıkladı.
          </>
        ),
      },
    ],
    kaynaklar: [
      {
        ad: 'BirGün — Marmaris’teki orman yangınında üçüncü gün (Haziran 2022)',
        url: 'https://www.birgun.net/haber/marmaris-teki-orman-yanginda-ucuncu-gun-3-bin-hektarlik-alan-etkilendi-392898',
      },
      {
        ad: 'bianet — Mersin’deki orman yangını kontrol altına alındı (Eylül 2022)',
        url: 'https://bianet.org/haber/mersin-deki-orman-yangini-kontrol-altina-alindi-266900',
      },
    ],
  },
  {
    yil: 2023,
    baslikEki: 'Çanakkale yangını ve Boğaz’ın kapanması',
    aciklama:
      "2023'te Türkiye'de 2.579 orman yangınında 15.520 hektar alan yandı. 22 Ağustos Çanakkale yangınında 4.080 hektar yandı, Boğaz gemi trafiği durdu. Uydu verisiyle yıl özeti.",
    giris: (
      <>
        2023&apos;te 2.579 orman yangınında 15.520 hektar alan yandı. Yılın en büyük yangını Ağustos sonunda
        Çanakkale&apos;de çıktı; alevler köyleri boşalttı, Çanakkale Boğazı gemi trafiğine kapandı.
      </>
    ),
    olaylar: [
      {
        baslik: '22–24 Ağustos, Çanakkale (Kepez ve çevresi)',
        metin: (
          <>
            Yangın 22 Ağustos öğle saatlerinde başladı ve rüzgârla Güzelyalı ile Erenköy yönüne yayıldı. Karadan ve
            denizden 2 binden fazla kişi tahliye edildi, Boğaz&apos;da gemi trafiği bir süre durduruldu. Bakan
            Yumaklı&apos;nın açıklamasına göre yaklaşık 48 saatte kontrol altına alınan yangında 2.650 hektarı orman
            olmak üzere 4.080 hektar alan zarar gördü. Uydu verisinde Çanakkale&apos;de Temmuz&apos;da ve
            Ağustos&apos;ta iki büyük küme var; Ağustos kümesi yılın tarım havzaları dışındaki en büyüğü.
          </>
        ),
      },
    ],
    kaynaklar: [
      {
        ad: 'Medyascope — Çanakkale’deki orman yangınında 3 gün (Ağustos 2023)',
        url: 'https://medyascope.tv/2023/08/24/canakkaledeki-orman-yangininda-3-gun/',
      },
      {
        ad: 'bianet — Çanakkale orman yangını büyüyor, köyler boşaltılıyor, Boğaz trafiğe kapatıldı',
        url: 'https://bianet.org/haber/canakkale-orman-yangini-buyuyor-koyler-bosaltiliyor-bogaz-trafige-kapatildi-310321',
      },
    ],
  },
  {
    yil: 2024,
    baslikEki: 'Diyarbakır–Mardin faciası ve Ağustos yangınları',
    aciklama:
      "2024'te Türkiye'de 3.797 orman yangınında 27.485 hektar alan yandı. Haziran'da Diyarbakır–Mardin anız yangınında 15 kişi öldü; Ağustos'ta İzmir, Bolu, Aydın ve Manisa yangınları.",
    giris: (
      <>
        2024&apos;te 3.797 orman yangını çıktı; 2012&apos;den bu yana en yüksek sayı. Yanan alan 27.485 hektarla
        2021&apos;den sonra o güne kadarki en büyük rakamdı. Yılın en acı olayı ise bir orman yangını değil, Haziran&apos;da
        Diyarbakır ile Mardin arasında tarlada başlayan bir anız yangınıydı.
      </>
    ),
    olaylar: [
      {
        baslik: '20 Haziran, Diyarbakır Çınar ve Mardin Mazıdağı',
        metin: (
          <>
            Çınar&apos;ın Köksalan Mahallesi&apos;nde akşam saatlerinde anız ve örtü yangını olarak başlayan yangın,
            şiddetli rüzgârla köylere ulaştı. AFAD&apos;a göre 15 kişi hayatını kaybetti, binden fazla hayvan telef
            oldu. Tarla yangınlarının ne kadar tehlikeli olabileceğini gösteren bu olay, anız yakma yasağının neden
            önemli olduğunu da hatırlattı. Yangının yayılmasında rüzgârın rolünü{' '}
            <L to="/rehber/orman-yangini-nasil-yayilir">orman yangını nasıl yayılır</L>{' '}yazımızda anlattık.
          </>
        ),
      },
      {
        baslik: '13–19 Ağustos, İzmir, Bolu, Aydın ve Manisa',
        metin: (
          <>
            İzmir Karşıyaka&apos;daki Yamanlar Dağı yangını evlere ulaştı, yüzlerce kişi tahliye edildi. 15
            Ağustos&apos;ta Bolu Göynük&apos;te başlayan yangın yaklaşık 72 saatte kontrol altına alındı; Aydın
            Bozdoğan ve Manisa Gördes&apos;te de büyük yangınlar sürdü. AFAD&apos;a göre İzmir, Manisa ve
            Aydın&apos;da 142 yapı etkilendi. Uydu verisinde tarım havzaları dışındaki yılın en büyük dört kümesi
            (Bozdoğan, Gördes, Göynük ve Yamanlar) 14–18 Ağustos arasında görüldü.
          </>
        ),
      },
    ],
    kaynaklar: [
      {
        ad: 'TRT Haber — Diyarbakır’daki yangında hayatını kaybedenlerin sayısı 15’e yükseldi (Haziran 2024)',
        url: 'https://www.trthaber.com/haber/turkiye/diyarbakirdaki-yanginda-hayatini-kaybedenlerin-sayisi-15e-yukseldi-864716.html',
      },
      {
        ad: 'Medyascope — Türkiye’nin orman yangınlarıyla mücadelesi: Nerelerde söndürüldü, ne kadar hasar var? (Ağustos 2024)',
        url: 'https://medyascope.tv/2024/08/21/turkiyenin-orman-yanginlariyla-mucadelesi-nerelerde-sondurulurdu-ne-kadar-hasar-var/',
      },
    ],
  },
]

export const arsivYili = (yil: number) => ARSIV_YILLARI.find((y) => y.yil === yil)
