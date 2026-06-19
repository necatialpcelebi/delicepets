<div align="center">

# 🐾 Delice Pets — Storefront

**Patili dostlarınız için en iyisi, en güvenlisi.**

Delice Pets evcil hayvan mağazası için sıfırdan kodlanmış, modern, hızlı ve tamamen
responsive bir ön yüz (landing / storefront). Saf HTML, CSS ve JavaScript ile yazılmıştır —
derleme adımı, framework veya bağımlılık yoktur. GitHub Pages'e bir tıkla yayınlanabilir.

[Canlı Mağaza](https://delicepets.com.tr) · [Demo'yu Yayınla](#-github-pagese-yayınlama)

</div>

---

## ✨ Özellikler

- **Sıfır bağımlılık** — sadece `HTML + CSS + JS`. `npm install` yok, build yok.
- **Tamamen responsive** — masaüstü, tablet ve mobil için kırılma noktaları; mobilde kayan menü (drawer).
- **Özel tasarım kimliği** — sıcak yulaf kremi + bal/amber + derin köknar yeşili paleti, `Fraunces` + `Plus Jakarta Sans` tipografisi ve tekrar eden "pati pedi" imza motifi.
- **Erişilebilir** — klavye odak halkaları, `aria` etiketleri, `prefers-reduced-motion` desteği, anlamsal HTML.
- **Mikro etkileşimler** — scroll ile beliren bölümler, sepet sayacı + bildirim (toast), istek listesi kalpleri, bülten doğrulama, yapışkan başlık.
- **Gerçek içerik** — gerçek ürünler, fiyatlar, kategoriler, markalar ve müşteri yorumları; ürün/koleksiyon bağlantıları mevcut Shopify mağazasına gider.
- **SEO + paylaşım hazır** — `meta description`, Open Graph etiketleri ve satır içi SVG favicon.

## 🗂️ Klasör Yapısı

```
delice-pets/
├── index.html              # Tek sayfalık storefront (tüm bölümler)
├── assets/
│   ├── css/
│   │   └── styles.css      # Tasarım token'ları + tüm bileşen stilleri
│   └── js/
│       └── main.js         # Etkileşimler (menü, sepet, scroll, form)
├── .nojekyll               # GitHub Pages'in assets klasörünü olduğu gibi sunması için
├── .gitignore
├── LICENSE
└── README.md
```

## 🚀 Yerelde Çalıştırma

En basit yöntem — `index.html` dosyasına çift tıklayın. Ya da yerel bir sunucu başlatın
(ürün görsellerinin sorunsuz yüklenmesi için önerilir):

```bash
# Python 3
python -m http.server 8000

# veya Node.js
npx serve .
```

Ardından tarayıcıda `http://localhost:8000` adresini açın.

## 🐙 GitHub'a Yükleme

```bash
git init
git add .
git commit -m "İlk sürüm: Delice Pets storefront"
git branch -M main
git remote add origin https://github.com/KULLANICI-ADIN/delice-pets.git
git push -u origin main
```

> `KULLANICI-ADIN` kısmını kendi GitHub kullanıcı adınızla değiştirin.

## 🌐 GitHub Pages'e Yayınlama

1. Reponuzda **Settings → Pages** sekmesine gidin.
2. **Source** altında **Deploy from a branch** seçin.
3. Branch olarak **`main`**, klasör olarak **`/ (root)`** seçip **Save**'e basın.
4. 1–2 dakika içinde siteniz şu adreste yayında olur:
   `https://KULLANICI-ADIN.github.io/delice-pets/`

### Özel alan adı (delicepets.com.tr) bağlamak isterseniz

1. Proje köküne içinde alan adınız yazan bir `CNAME` dosyası ekleyin:
   ```
   delicepets.com.tr
   ```
2. Alan adı sağlayıcınızda DNS kayıtlarını GitHub Pages'e yönlendirin
   (`A` kayıtları: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`).
3. **Settings → Pages → Custom domain** alanına alan adınızı girip **Enforce HTTPS**'i işaretleyin.

## 🎨 Özelleştirme

**Renkler** — tüm palet `assets/css/styles.css` dosyasının en üstündeki `:root` içindeki
CSS değişkenlerinden yönetilir. Tek bir değeri değiştirmek tüm siteye yansır:

```css
:root {
  --cream:  #F4EDDF;   /* sayfa arka planı */
  --amber:  #E79A2B;   /* birincil vurgu / butonlar */
  --spruce: #1E3D34;   /* koyu bölümler / başlık vurgusu */
  --ink:    #211810;   /* metin */
}
```

**Ürünler** — `index.html` içindeki `Çok Satanlar` bölümünde `<article class="product">`
bloklarını düzenleyin (görsel, marka, isim, fiyat ve bağlantı).

**Bağlantılar** — gezinme menüsü, kategoriler, ürünler ve footer bağlantıları doğrudan
`index.html` içinde tanımlıdır; mevcut Shopify mağazanızın URL'lerine işaret eder.

## 📝 Notlar

- Ürün ve kategori görselleri Delice Pets'in Shopify CDN'inden (`cdn.shop`) çekilir.
  Görselleri tamamen kendi reponuzda barındırmak isterseniz `assets/img/` klasörü oluşturup
  `index.html` içindeki `src` yollarını güncelleyebilirsiniz.
- Sepet, istek listesi ve bülten işlevleri ön yüz gösterimidir (demo). Gerçek ödeme/üyelik
  akışı için butonlar mevcut Shopify mağazanıza yönlendirilir.

## 📄 Lisans

MIT — ayrıntılar için [LICENSE](LICENSE) dosyasına bakın. Marka adı, logo ve içerik
Delice Pets'e aittir.

<div align="center"><sub>Mutlu patiler, mutlu yuvalar. 🐾</sub></div>
