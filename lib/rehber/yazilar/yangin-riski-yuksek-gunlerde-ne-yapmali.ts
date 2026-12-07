import type { RehberYazi } from '../types'

export const yanginRiskiYuksekGunlerdeNeYapmali: RehberYazi = {
  slug: 'yangin-riski-yuksek-gunlerde-ne-yapmali',
  title: 'Orman Yangını Riski Yüksek Günlerde Ne Yapmalı? Tehlike Haritaları ve Ormana Giriş Yasakları',
  description:
    'Yangın tehlikesi yüksek günleri MGM ve EFFIS verileriyle nasıl anlarsınız, valilik ormana giriş yasakları neyi kapsar ve o günlerde neler yapılmamalı: kaynaklı rehber.',
  category: 'hazirlik',
  publishedAt: '2026-12-07',
  body: `
Orman yangını her gün aynı olasılıkla çıkmaz ve çıktığında her gün aynı hızla yayılmaz. Bu yazıda yangın tehlikesinin yüksek olduğu günlerin hangi hava koşullarıyla ortaya çıktığını, bu günleri hangi resmî verilerle takip edebileceğinizi, valiliklerin ilan ettiği ormana giriş yasaklarının neleri kapsadığını ve o günlerde kendi çevrenizde nelere dikkat etmeniz gerektiğini anlatıyoruz.

## Tehlikeyi yükselten hava koşulları

Meteoroloji Genel Müdürlüğü (MGM), ormanlık alanlardaki yangın potansiyelinin bölgenin meteorolojik koşullarıyla doğrudan bağlantılı olduğunu belirtir. MGM'ye göre hava sıcaklığı 40 °C'nin üzerine çıktığında ve nispi nem yüzde 20'nin altına düştüğünde orman yangını riski kritik eşiğe ulaşır.

MGM uzmanlarının Türkiye'deki büyük orman yangınlarını inceleyen 2023 tarihli bir çalışması bu tabloya iki unsur daha ekler: yağışın olmaması ve rüzgârın hızı ile yönü. Aynı çalışmaya göre küçük bir yangının büyük yangına dönüşme olasılığı esas olarak yüksek sıcaklığa, düşük nispi neme, yağışsızlığa ve rüzgâra bağlıdır. 28 Temmuz 2021'de Manavgat'ta başlayan yangın için yapılan analizde de kuraklık, kuzey ve kuzeydoğudan esen karasal rüzgârların Akdeniz kıyısında yarattığı fön etkisi ve aşırı sıcaklıklar öne çıkmıştır. Yangının yayılma mantığını ayrıntılı okumak isterseniz [orman yangını nasıl yayılır](/rehber/orman-yangini-nasil-yayilir) yazımıza bakabilirsiniz.

Aynı çalışmaya göre 2005-2022 arasında Türkiye'de 43.639 orman yangını çıkmış, yangınların yaklaşık yüzde 1'ini oluşturan 100 hektar ve üzeri 245 büyük yangın toplam yanan alanın yüzde 78'ini oluşturmuştur. Yani az sayıdaki büyük yangın, zararın büyük kısmını yaratır; tehlikenin yüksek olduğu günler bu yüzden önemlidir.

## Resmî tehlike haritaları nasıl çalışır?

### MGM'nin MEUS sistemi

MGM, Orman Yangınları Meteorolojik Erken Uyarı Sistemi (MEUS) adlı yerli yazılımı işletir. Sistem sayısal hava tahmin modellerinden sıcaklık, nem, rüzgâr hızı ve yönü verilerini alır ve yangın risk haritaları üretir. MGM'nin sayfasına göre bu haritalar Orman Genel Müdürlüğü (OGM) Yangın Harekât Merkezi ile anlık paylaşılır. MGM'nin 2023 tarihli çalışmasına göre sistem Türkiye için sonraki üç günü kapsayan haritalar üretir ve tehlike oranları yüzde olarak sınıflandırılıp harita üzerinde renklendirilir.

Burada bir sınır var: MGM kaynakları MEUS çıktılarının OGM'ye ve yangın birimlerine sunulduğunu anlatıyor. Bu haritaların genel kullanıma açık bir sayfasını doğrulayamadık, bu yüzden "MEUS haritasına şuradan bakın" demiyoruz. Sıradan bir kullanıcı olarak MGM'nin kendi sitesindeki il ve ilçe tahminlerinden sıcaklık, nem ve rüzgâr değerlerini izleyebilirsiniz; yukarıdaki eşikler o günün ne kadar riskli olduğu konusunda fikir verir.

### EFFIS tehlike haritası

Avrupa Orman Yangını Bilgi Sistemi (EFFIS) herkesin açabildiği bir harita sunar. EFFIS, 2007'den beri Avrupa genelinde yangın tehlikesini ölçmek için Kanada Orman Yangını Hava Durumu İndeksi'ni (FWI) kullanır. İndeks altı sınıfa ayrılır: düşük, orta, yüksek, çok yüksek, aşırı ve çok aşırı. "Çok aşırı" sınıf Haziran 2021'de, Akdeniz'de yaz aylarında geniş alanların "aşırı" sınıfında görünmesi nedeniyle eklenmiştir ve FWI değerinin 70'in üzerinde olduğu alanları kapsar.

Haritanın hangi bölgeyi gösterdiğine de dikkat edin: EFFIS'in kapsamı Avrupa, Orta Doğu ve Kuzey Afrika'dır; sınıflar bütün ülkelerde aynıdır. EFFIS ayrıca değerin o bölgenin yaklaşık 40 yıllık geçmişine göre ne kadar sıra dışı olduğunu gösteren iki gösterge yayımlar (sıralama ve sapma). Bu yüzden sınıf rengine bakarken değerin o bölge için ne kadar olağan dışı olduğunu da değerlendirmek gerekir. EFFIS tahminleri ECMWF modeliyle 1 ila 9 gün, MeteoFrance modeliyle 3 güne kadar sunar.

Bu haritalar yangının çıkacağını söylemez; koşulların yangının çıkmasına ve yayılmasına ne kadar elverişli olduğunu gösterir. Haritada gördüğünüz gerçek yangın noktaları ise farklı bir veridir: [YangınRadar](/) uydu tespitlerini gösterir, tehlike tahmini yapmaz. İkisini karıştırmayın.

## Ormana giriş yasakları

Yangın tehlikesinin arttığı dönemlerde valilikler ormanlık alanlara girişi yasaklayabilir. Bu karar il bazında alınır, tarihleri her yıl değişir ve resmî duyurusu OGM'nin ilgili bölge sayfalarında ve valilik sitelerinde yayımlanır. Birkaç örnek:

- **Eskişehir, 2024:** Vali kararıyla 1 Temmuz - 15 Eylül 2024 arasında ormanlık alanlara girişler yasaklanmıştır. Karar, 6831 sayılı Orman Kanunu'nun 74. maddesi, 5442 sayılı İl İdaresi Kanunu ve İçişleri Bakanlığı genelgesine dayandırılmıştır.
- **Kütahya, 2024:** Orman Yangınları ile Mücadele Komisyonu 1 Temmuz - 30 Eylül tarihleri arasında ormana giriş ve çıkışları yasaklamıştır.
- **Amasya, Samsun, Çorum ve Tokat, 2026:** İl valilikleri kararıyla ormanlık alanlara girişler 31 Ekim 2026'ya kadar yasaklanmıştır.

Bu duyurular sezonun uzunluğunun iller arasında değiştiğini gösterir. Yasaktan çıkıp çıkmadığınızı öğrenmenin tek güvenilir yolu, gideceğiniz ilin valilik ve OGM duyurusudur.

### Yasak neleri kapsar?

Eskişehir kararına göre, işi ve ikameti gereği girip çıkanlar dışında, yasak süresince ormanlık alanlara giriş çıkış yapılamaz. Orman parkları (resmî mesire yerleri), milli park ve tabiat parkı alanları, görevliler, arıcılar, çobanlar ve izinli av turizmi organizasyonları kapsam dışında tutulmuştur. Ormanlık alanlarda sosyal ve sportif etkinlikler, doğa yürüyüşleri ve bisiklet gezileri de izin verilen yerler dışında yapılamaz. Aynı karar, 6831 sayılı Kanun'un 76. maddesi gereği anız ve bağ-bahçe temizliği ile mangal ve semaver gibi amaçlarla kontrollü ateş yakmayı da yasaklamıştır; piknik serbest olan orman parklarında bile akşam 20.00 ile sabah 09.00 arasında ateş yakılamaz.

Amasya duyurusu yasağı biraz daha somut sayar: orman kenarlarında ve ormanlık alanlardan geçen yollarda mangal, semaver ve her türlü ateş yakmak, kamp ve piknik yapmak, resmî mesire alanlarında bile yangına neden olabilecek havai fişek ve meşale kullanmak, anız, bağ-bahçe ve tarla artıklarını yakmak yasaktır. Uymayanlar için adli ve idari yaptırım uygulanacağı belirtilmiştir.

Anız yakmakta yaptırım ayrıca ağırlaşır. Kütahya komisyonunun duyurusuna göre Çevre Kanunu'nun 20. maddesi uyarınca anız yakanlara dekar başına idari para cezası verilir ve anız yakma orman ve sulak alanlara bitişik yerlerde ya da yerleşim yerlerinde yapılırsa ceza beş kat artırılır. Tutarlar her yıl güncellendiği için burada rakam vermiyoruz; güncel tutarı Tarım ve Orman Bakanlığı veya valiliğinizin duyurusundan öğrenin.

## Yüksek tehlike günlerinde yapmamanız gerekenler

Giriş yasağı olmasa bile, sıcaklığın yüksek, nemin düşük ve rüzgârın güçlü olduğu günlerde şu davranışlar kıvılcım riskini artırır:

- **Ormanda ve orman kenarında ateş yakmayın.** Mangal, semaver ve her türlü ateş, valilik yasaklarının da ilk maddesidir.
- **Bahçede ve tarlada yakma yapmayın.** Anız, bağ-bahçe ve tarla artıklarını yakmak, yukarıdaki duyurulara göre yasaktır.
- **Havai fişek ve meşale kullanmayın.** Resmî mesire alanlarında bile yasaktır (Amasya duyurusu).
- **Orman parkında bile akşam ve gece ateş yakmayın.** Eskişehir kararında piknik serbest parklarda 20.00-09.00 arası kontrollü ateş yasaktır.

Evinizin çevresinde önlem almak için [evi orman yangınına hazırlamak](/rehber/evi-orman-yanginina-hazirlamak) yazısındaki listeye bakın. Yangın tehlikesi yüksek bir günde ailece tahliye planınızı ve [hazırlık çantanızı](/rehber/yangin-hazirlik-cantasi) gözden geçirmek de mantıklıdır.

## Yangın görürseniz

Ormanda duman ya da alev görürseniz kendiniz söndürmeye çalışmayın; hemen 112'yi arayın, konumunuzu ve neyi gördüğünüzü söyleyin ve güvenli bir yere çekilin. Ayrıntılar için [yangın görünce ne yapmalı](/rehber/orman-yangini-gorunce-ne-yapmali) yazısına bakın.

## Kısaca

- Sıcaklık 40 °C'nin üzerinde, nem yüzde 20'nin altında ve rüzgâr güçlüyse yangın riski kritik düzeydedir (MGM).
- EFFIS haritasında "çok yüksek", "aşırı" ya da "çok aşırı" sınıfı görüyorsanız ormanla ve ateşle ilgili her işte ekstra dikkatli olun.
- Gideceğiniz ilde ormana giriş yasağı olup olmadığını valilik ve OGM duyurusundan öğrenin; yasak varsa resmî mesire yerleri hariç ormana girmeyin.
- Yüksek tehlike günlerinde açıkta ateş yakmayın, yakma işi yapmayın.
- Duman ya da alev görürseniz 112'yi arayın.
`,
  sources: [
    {
      title: 'Meteoroloji Genel Müdürlüğü: Orman Yangınları Meteorolojik Erken Uyarı Sistemi (MEUS)',
      url: 'https://mgm.gov.tr/arastirma/dogal-afetler.aspx?s=ormanyangin',
    },
    {
      title: 'MGM: Türkiye\'de Büyük Orman Yangınları ve Uydu-Model Verileri Kullanımı (UZALMET 2023)',
      url: 'https://www.mgm.gov.tr/FILES/genel/makale/ormanyangin.pdf',
    },
    {
      title: 'EFFIS (Copernicus): Fire Danger Forecast',
      url: 'https://forest-fire.emergency.copernicus.eu/about-effis/technical-background/fire-danger-forecast',
    },
    {
      title: 'OGM Eskişehir: Ormanlık Alanlara Girişler Yasaklandı (2024)',
      url: 'https://www.ogm.gov.tr/eskisehirobm/haberler/ormanlik-alanlara-girisler-yasaklandi-2',
    },
    {
      title: 'OGM Kütahya: Orman Yangınları ile Mücadele Komisyonu Kararları Alındı (2024)',
      url: 'https://www.ogm.gov.tr/kutahyaobm/haberler/orman-yanginlari-ile-mucadele-komisyonu-kararlari-alindi',
    },
    {
      title: 'OGM Amasya: Ormanlara Giriş Yasaklandı (2026)',
      url: 'https://www.ogm.gov.tr/amasyaobm/haberler/ormanlara-giris-yasaklandi',
    },
  ],
}
