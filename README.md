# 🐸 Frog Quiz

Python kodunun çıktısını tahmin ettiğin quiz uygulaması. Quizleri kendin hazırlarsın, sonra çözersin.
Linux ve Windows'ta masaüstü uygulaması olarak çalışır (Electron). İstersen tarayıcıda da açılır.

## Hazır quizler
SE1003 ders materyallerinden üretilmiş **615 soru**, üç ders altında:
- **Selim Dersleri** (20 quiz, 358 soru): Ders 1–6 ve 10–13 sunumları. Her ders için bir kod çıktısı quizi ve bir **Kavram Testi** (Doğru/Yanlış + 5 şıklı, açıklamalı) var. `lec7`, `lec4`'ün kopyası olduğu için ayrı quiz yapılmadı.
- **Pratik Quizler** (9 quiz, 117 soru): `SE1003_quizler.txt` dosyasındaki Statik/Dinamik kapsam, Lab 6 ve Lab 7 + 8 quiz soruları ile Bölüm D dönem tekrarı (D1–D6). Dosya içeriği varsayan sorularda dosyayı oluşturan satırlar kodun başına eklendi; hata soruları 5 şıklı olarak soruldu.
- **Lab Dersleri** (9 quiz, 140 soru): `lab_1`–`lab_9` PDF'leri ve hocanın ders sırasında yazdığı `kodNlab.txt` notları.

Sorular `tools/questions/` içinde (`selim.py`, `selim_concepts.py`, `lab.py`, `practice.py`, `tekrar.py`). Kod çıktıları elle yazılmadı; her kod Python'da çalıştırılarak üretildi. Kavram testlerinde kod içeren soruların doğru cevabı da kod çalıştırılarak bulunur (`TFO`, `MCO`), şıklar soru başına sabit bir sırayla karıştırılır:
```bash
python3 tools/build_seed.py
```

## Kullanım
- **Quiz çöz:** Üç soru tipi var:
  - **Kod çıktısı:** Çıktıyı `>>>` kutusuna yaz, **Kontrol Et** (Ctrl+Enter). Yanlışsa tekrar denenebilir.
  - **Doğru / Yanlış** ve **çoktan seçmeli (5 şık):** Şıkka tıkla ya da klavyeden seç (D/Y, A–E veya 1–5), Enter ile kontrol et. Tek hak vardır; cevaptan sonra açıklama gösterilir.
- **Favoriler:** Sorunun sağ üstündeki ☆ yıldıza bas; soru sol üstteki **★ Favori Sorularım** bölümüne eklenir ve orada ayrı bir quiz gibi çözülebilir.
- **Yanlışlarım:** Menüdeki bu bölümde yanlış cevapladığın (ya da cevabını gösterdiğin) sorular toplanır. Tekrar çözüp ilk denemede doğru yaparsan soru listeden çıkar.
- **Kronometre:** Sol altta, her quiz açıldığında sıfırdan başlar.
- **Quiz düzenle:** Sağ üstteki menü → **Quizleri Düzenle**.
  - **Soru ekle** → sağ üstten soru tipini seç (Kod çıktısı / Doğru-Yanlış / Çoktan seçmeli).
  - Kod çıktısı: kodu yaz → **Çalıştır ve doldur** (doğru cevap otomatik gelir).
  - Doğru/Yanlış ve test: soru metnini, isteğe bağlı kodu, şıkları ve açıklamayı yaz; doğru şıkkı işaretle. Metinde `` `kod` `` ve `**kalın**` kullanılabilir.
  - Zorluk için noktalara tıkla.
  - Değişiklikler kendiliğinden kaydedilir.
  - Quiz adının üzerine gelince taşı / yeniden adlandır / sil butonları çıkar.
- **Ayarlar:** tema, yedek alma/yükleme.
- **Cevap kontrolü birebirdir:** boşluklar, tırnaklar ve büyük/küçük harf kodun gerçek çıktısıyla aynı olmalı. Sadece satır sonundaki görünmeyen boşluklar ve sondaki boş satırlar yok sayılır.

Python kodu uygulamanın içindeki Pyodide ile çalışır; internet gerekmez.

## Geliştirme ortamı
Node.js `~/.local/node` klasörüne kurulu. Terminalde önce:
```bash
export PATH=~/.local/node/bin:$PATH
```

| Komut | Ne yapar |
|---|---|
| `npm start` | Masaüstü uygulamasını geliştirme modunda açar |
| `npm run web` | Tarayıcı sürümü: http://localhost:8080 |
| `npm run dist:linux` | `dist/` içine Linux AppImage üretir |
| `npm run dist:win` | `dist/` içine Windows zip paketi üretir |
| `npm run dist:win-installer` | Windows kurulum programı (.exe). Windows'ta ya da Wine kurulu Linux'ta çalışır |
| `npm run dist:deb` | .deb paketi (`sudo apt install binutils` gerekir) |
| `npm run icon` | `favicon.svg`'den `build/icon.png` üretir |

## Kurulum
**Linux (sudo gerekmez):**
```bash
npm run dist:linux && tools/install-linux.sh
```
Uygulama menüsünde "Frog Quiz" olarak görünür.
AppImage dosyasını doğrudan çalıştırmak istersen Ubuntu'da önce `sudo apt install libfuse2t64` gerekir.

**Windows:** `dist/Frog-Quiz-1.0.0-win-x64.zip` dosyasını Windows'a kopyala, bir klasöre çıkar ve `Frog Quiz.exe`'yi çalıştır.

## Dersler
Kenar çubuğunda quizler ders başlıkları altında durur. Düzenleme ekranında bir dersin üzerine gelince o derse quiz ekleme, taşıma, yeniden adlandırma ve silme butonları çıkar. **Yeni Quiz** ile yeni bir ders de oluşturabilirsin.

## Veriler
Quizler ve cevaplar bilgisayarda saklanır (Linux'ta `~/.config/Kaplumbağa Quiz`; uygulamanın eski adı, veriler bu klasörde kalır).
Masaüstü uygulaması ile tarayıcı sürümünün kayıtları birbirinden ayrıdır. Aktarmak için Ayarlar'daki **Yedeği Kaydet / Yedekten Yükle**'yi kullan.

## Dosya yapısı
```
index.html, css/, js/     uygulamanın kendisi (derleme gerektirmez)
js/views/quiz.js          quiz çözme ekranı
js/views/editor.js        quiz düzenleme ekranı
js/views/settings.js      ayarlar
js/store.js               veri kaydı
electron/main.js          masaüstü penceresi
vendor/pyodide/           gömülü Python (npm install ile kopyalanır)
tools/questions/          ders soruları (Selim, Lab)
tools/build_seed.py       soruları çalıştırıp js/seed.js üretir
```
