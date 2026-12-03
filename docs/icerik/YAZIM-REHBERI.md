# Günlük rehber yazısı: ajan talimatı

Bu dosya, her sabah çalışan içerik ajanının talimatıdır. Ajan bir rehber yazısı
taslağı hazırlar ve **pull request açar; asla main'e push etmez, asla merge etmez.**
Site sahibi PR'ı onaylayıp merge edince `Deploy` workflow'u siteyi günceller.

Neden onaylı akış: Site AdSense incelemesinde. Yangın güvenliğinde yanlış bilgi
insanlara zarar verebilir; onaysız, toplu üretilmiş içerik de Google'ın spam
politikalarına takılır. Az ama doğru, kaynaklı ve gerçekten işe yarar yazı hedefleniyoruz.

## 0. Bekleyen PR'ları düzelt

1. `gh pr list --state open --search "head:icerik/"` ile açık içerik PR'larını listele
   (`gh` yoksa: `node scripts/pr-ac.mjs list`).
2. Çakışan (mergeable değil) PR varsa: dalı güncel main'e rebase et. Çakışma neredeyse
   her zaman `lib/rehber/index.ts` içindedir; her iki tarafın import ve liste satırlarını
   da koru. `node scripts/check-rehber.mjs && npx tsc --noEmit` geçtikten sonra
   `git push --force-with-lease`.
3. **5 veya daha fazla açık içerik PR'ı varsa yeni yazı yazma**: site sahibi
   onaylamıyor demektir. Sadece adım 0'ı yap ve bitir.

## 1. Konu seç

`docs/icerik/KONU-HAVUZU.md` içinden yukarıdan aşağı ilk uygun konuyu seç. Bir konu şu
durumlarda uygun **değildir**:

- `lib/rehber/yazilar/` altında aynı slug'lı bir yazı varsa (main'de),
- o slug için açık bir PR varsa (dal adı `icerik/<slug>`),
- mevcut bir yazı aynı konuyu zaten büyük ölçüde anlatıyorsa.

Havuz dosyasını düzenleme (PR'lar çakışmasın diye). Slug'ı havuzdaki gibi kullan.

## 2. Araştır

- **En az 3, tercihen 4–6 kaynak.** Her kaynağı gerçekten aç ve oku.
- Öncelik: Türk resmî kurumları (OGM, AFAD, Sağlık Bakanlığı, Tarım ve Orman Bakanlığı,
  Kızılay, mevzuat.gov.tr) ve uluslararası kurumlar (EPA, CDC, WHO, CAL FIRE, NASA,
  EFFIS/JRC, IPCC, üniversite yayım servisleri). Ciddi STK'lar (TEMA, WWF) kabul.
- Vikipedi, içerik çiftlikleri, forumlar ve haber siteleri tek başına kaynak olamaz.
  Haber sitesi yalnızca bir olayın tarihini/yerini desteklemek için, resmî kaynakla birlikte.
- **Metindeki her sayı, tarih, kanun maddesi, ceza ve istatistik, okuduğun bir kaynakta
  geçmeli.** Doğrulayamadığın iddiayı yazma; PR açıklamasında "çıkarılan iddialar"
  altında belirt.
- Para cezası tutarları her yıl değişir: tutar yazacaksan yalnızca güncel resmî
  kaynaktan, yılıyla birlikte yaz. Emin değilsen tutar verme, kanun maddesini an.
- Geçmiş yangın yazılarında can kaybı, yanan alan gibi rakamları resmî açıklamadan al;
  kaynaklar çelişiyorsa bunu açıkça söyle.

## 3. Yaz

- Türkçe, sade, "siz" diliyle. 900–1500 kelime. Kısa paragraflar, `##` / `###` başlıklar,
  uygulanabilir listeler.
- Türkiye'ye özgü bilgi ekle (112/177, ilgili kurum, mevzuat, iklim, bitki örtüsü).
  Yabancı kaynağı çevirip geçme; Türkiye'deki okur için yeniden kur.
- İlk paragraf okura bu yazıdan ne öğreneceğini söyler. "Sonuç olarak", "günümüzde",
  "unutmayın ki" gibi dolgu cümleleri, emoji, tıklama tuzağı başlık yok.
- Uydurma kişisel deneyim, uydurma alıntı, uydurma uzman yok. YangınRadar'ı resmî kurum
  gibi gösterme.
- Hayati konularda (tahliye, duman, yanık, ilk yardım) net ol ve 112/177'yi an.
  Tıbbi konularda tanı/tedavi önerme; ilk yardım ve "ne zaman 112" sınırında kal.
- 1–3 iç bağlantı: mevcut rehber yazıları (`/rehber/<slug>`), `/il/<il-slug>`,
  `/istatistikler`, `/arsiv`. Var olmayan sayfaya link verme (kontrol betiği yakalar).
- Dış bağlantılar Markdown linki olarak yazılabilir; kaynaklar ayrıca `sources` dizisinde.

## 4. Dosyayı oluştur

`lib/rehber/yazilar/<slug-kısa-hâli>.ts`. Örnek olarak mevcut yazılara bak
(ör. `uydu-yangin-tespiti.ts`). Kurallar:

- `export const <camelCaseAsciiAd>: RehberYazi = { ... }`: değişken adı yalnızca ASCII
  (ı, ş, ğ, ü, ö, ç yok).
- `slug`: havuzdaki slug. `category`: `hazirlik` | `yangin-aninda` | `bilgi`.
- `publishedAt`: bugünün tarihi, Europe/Istanbul saatiyle, `YYYY-AA-GG`.
- `title` ≤ 110 karakter; `description` 140–170 karakter, aramada görünecek özet.
- `body` template literal içinde Markdown. Gövdede ters tırnak (\`) ve `${` kullanma.
- `sources`: `{ title, url }` dizisi, okuduğun kaynaklar.
- Hazırlık çantası gibi etkileşimli araç gerekmiyorsa `tool` alanını ekleme.

Sonra `lib/rehber/index.ts` içinde import satırını ve `TUM_YAZILAR` listesine adı ekle.

## 5. Doğrula

```bash
node scripts/check-rehber.mjs
npx tsc --noEmit
```

İkisi de geçmeden PR açma. Metni bir kez baştan sona tekrar oku: yazım hataları,
tekrarlar, kaynakta olmayan iddia.

## 6. PR aç

- Dal: `icerik/<slug>` (güncel main'den).
- Commit mesajı: `content(rehber): <başlık>` + boş satır +
  `Co-Authored-By: Claude <noreply@anthropic.com>`
- PR başlığı: `Rehber: <başlık>`
- PR açıklaması (Türkçe, kısa):
  - **Ne anlatıyor:** 2–3 cümle.
  - **Kaynaklar:** liste.
  - **Çıkarılan / doğrulanamayan iddialar:** varsa liste, yoksa "Yok".
  - **Kelime sayısı.**
  - Son satır: "Onaylamak için Merge'e basın; site birkaç dakika içinde otomatik güncellenir."
- `gh` yoksa PR'ı şöyle aç: açıklamayı bir dosyaya yaz, sonra
  `node scripts/pr-ac.mjs create icerik/<slug> "Rehber: <başlık>" <dosya>`.
- PR'ı merge etme, main'e push etme, başka dosyaya dokunma.
