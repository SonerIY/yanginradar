import type { RehberYazi } from '../types'

export const uyduYanginTespiti: RehberYazi = {
  slug: 'uydu-yangin-tespiti-nasil-calisir',
  title: 'Uydular Orman Yangınlarını Nasıl Tespit Ediyor? Haritadaki Noktaları Doğru Okumak',
  description:
    'NASA uyduları yangını değil ısıyı görür. VIIRS sensörünün nasıl çalıştığı, güven düzeyi ve FRP değerinin ne anlattığı, uydunun nerelerde yanılabileceği.',
  category: 'bilgi',
  publishedAt: '2026-12-02',
  body: `
YangınRadar haritasındaki her nokta, NASA'nın FIRMS sisteminden gelen bir "aktif yangın" tespitidir. Bu tespitlerin nasıl üretildiğini bilmek haritayı doğru okumanın en kısa yolu, çünkü uydu bir yangını değil, **bir ısı anomalisini** görür. Bu yazıda sistemin nasıl çalıştığını, neyi iyi yaptığını ve nerelerde yanılabileceğini anlatıyoruz.

## FIRMS nedir?

FIRMS (Fire Information for Resource Management System), NASA'nın uydulardan elde edilen yangın tespitlerini dünya genelinde yaklaşık gerçek zamanlı olarak yayımladığı sistemdir. Araştırmacılar, orman idareleri ve yangınla mücadele kurumları tarafından kullanılır; veriler herkese ücretsiz açıktır.

## Hangi uydular kullanılıyor?

YangınRadar, VIIRS adlı sensörün verisini kullanır. VIIRS (Visible Infrared Imaging Radiometer Suite), yeryüzünü görünür ışık ve kızılötesi dahil birçok kanalda tarayan bir cihazdır. Yangın tespitinde kullanılan kanallarının çözünürlüğü yaklaşık 375 metredir. Yani haritadaki her nokta, kabaca 375 × 375 metrelik bir alanı temsil eder.

VIIRS sensörü birden fazla uyduda bulunur:

- **Suomi NPP:** 2011'de fırlatıldı. YangınRadar başlangıçta bu uydunun verisini kullanıyordu. Uydunun yaklaşık gerçek zamanlı yangın verisi Kasım 2026'da kesildi.
- **NOAA-20 ve NOAA-21:** Aynı sensörü taşıyan yeni nesil uydular. YangınRadar Aralık 2026'dan itibaren bu iki uydunun verisini birlikte kullanıyor.

Bu uydular kutuptan kutba uzanan yörüngelerde döner ve dünyayı şeritler hâlinde tarar. Her biri Türkiye'nin üzerinden genellikle günde iki kez, biri gündüz biri gece olmak üzere geçer. İki uydu farklı saatlerde geçtiği için birlikte kullanıldıklarında gün içinde daha fazla gözlem elde edilir.

## Uydu yangını nasıl "görür"?

Yanan bir alan, çevresindeki toprağa ve bitki örtüsüne göre çok daha fazla orta dalga kızılötesi ışınım yayar. Tespit algoritması her pikseli komşularıyla karşılaştırır; çevresine göre belirgin biçimde sıcak olan pikselleri "aktif yangın" olarak işaretler.

Algoritma, yanlış alarm sayısını dengede tutarken küçük yangınları da yakalayacak şekilde ayarlanmıştır. Yangının pikselin tamamını kaplaması gerekmez; pikselden çok daha küçük ama yoğun bir yanma da tespit edilebilir.

## Güven düzeyi ne anlatır?

FIRMS her tespite üç güven sınıfından birini verir:

- **Yüksek (high):** Sensörün doyuma ulaştığı, yani çok güçlü ısı sinyali veren pikseller. Büyük olasılıkla yoğun bir yanma vardır.
- **Orta (nominal):** Belirgin bir ısı anomalisi. Yangınların büyük çoğunluğu bu sınıfta görünür.
- **Düşük (low):** Zayıf sinyaller. Gündüz bunlar çoğu zaman güneş yansımasıyla (bir çatıdan ya da su yüzeyinden) ilişkilidir.

YangınRadar düşük güvenli tespitleri göstermez; haritada yalnızca orta ve yüksek güvenli noktalar bulunur.

## FRP: yangının gücü

Her tespitte bir FRP (Fire Radiative Power, yangın ışınım gücü) değeri de bulunur. Birimi megavattır (MW) ve pikselden yayılan ısı enerjisinin ölçüsüdür. Genel olarak FRP yükseldikçe yanma daha yoğundur.

FRP'yi yorumlarken iki şeye dikkat edin:

1. **Tek bir nokta yangının tamamı değildir.** Büyük bir yangın haritada yan yana onlarca nokta olarak görünür. Yangının büyüklüğünü anlamak için tek bir noktanın FRP'sine değil, noktaların ne kadar alana yayıldığına ve saatler içinde nasıl değiştiğine bakın.
2. **Düşük FRP "zararsız" demek değildir.** Yeni başlamış bir orman yangını da ilk geçişte düşük FRP ile görünebilir. Düşük değerli bir nokta anız yakma ya da bir sanayi tesisi olabileceği gibi, büyümekte olan bir yangının ilk işareti de olabilir.

## Uydu neleri yanlış gösterebilir?

**Yangın olmayan ısı kaynakları.** Uydu ısıyı görür, kaynağını bilemez. Haritada düzenli olarak aynı yerde beliren noktalar genellikle demir-çelik, çimento ya da cam fabrikaları, rafineriler, gaz yakma bacaları veya termik santrallerdir. Hasat sonrası yapılan anız ve tarla yakmaları da (yasak olmasına rağmen) sık görülür; geniş tarım ovalarında sonbaharda çok sayıda nokta belirmesinin nedeni çoğunlukla budur.

**Kaçırılan yangınlar.** Uydu, yanlış alarm vermekten çok yangın kaçırmaya yatkındır. Bulut örtüsü ve yoğun duman yeryüzünü gizleyebilir. Ağaç örtüsünün altında ilerleyen küçük bir yangın görülmeyebilir. En önemlisi, uydunun geçmediği saatlerde başlayıp söndürülen yangınlar hiç kaydedilmez.

**Gecikme.** Uydunun gözlem yapması, verinin yer istasyonuna inmesi ve işlenmesi zaman alır. YangınRadar da veriyi üç saatte bir günceller. Haritada gördüğünüz durum birkaç saat geride olabilir.

**Konum hassasiyeti.** Noktanın koordinatı piksel merkezidir. Gerçek yanma pikselin herhangi bir yerinde olabilir; bu da birkaç yüz metrelik bir sapma demektir.

**Sınır bölgeleri.** Uydu ülke sınırı tanımaz. YangınRadar her noktanın hangi ilin sınırları içinde kaldığını kontrol eder ve Türkiye sınırları dışındaki tespitleri göstermez; yine de sınıra birkaç kilometre yakın noktalarda bu ayrım kesin olmayabilir.

## Haritayı nasıl kullanmalısınız?

- YangınRadar bir **bilgilendirme aracıdır**, resmî bir erken uyarı sistemi değildir. Yangınları çoğu zaman ilk fark edenler uydular değil, yangın gözetleme kuleleri ve vatandaşlardır.
- Yakınınızda bir nokta görürseniz, noktaya tıklayınca açılan penceredeki "Uydudan doğrula" bağlantısıyla bölgenin uydu görüntüsüne bakın. Noktanın bir fabrika ya da tarla üzerine mi, orman içine mi düştüğünü görmek size fikir verir.
- **Duman ya da alev görüyorsanız haritaya bakarak vakit kaybetmeyin; hemen 112'yi ya da 177'yi arayın.** Ne yapmanız gerektiğini [bu rehberde](/rehber/orman-yangini-gorunce-ne-yapmali) adım adım anlattık.
`,
  sources: [
    { title: 'NASA Earthdata — FIRMS FAQ', url: 'https://www.earthdata.nasa.gov/faq/firms-faq' },
    {
      title: 'NASA Earthdata — VIIRS I-Band 375 m Active Fire Data',
      url: 'https://www.earthdata.nasa.gov/data/instruments/viirs/viirs-i-band-375-m-active-fire-data',
    },
    {
      title: 'NASA Earthdata — Active Fire Data Attributes (MODIS ve VIIRS)',
      url: 'https://earthdata.nasa.gov/data/tools/firms/active-fire-data-attributes-modis-viirs',
    },
    {
      title: 'VIIRS 375 m Active Fire Product User Guide (v1.2)',
      url: 'https://www.earthdata.nasa.gov/s3fs-public/2025-06/VIIRS_C2_AF-375m_User_Guide_1.2.pdf',
    },
  ],
}
