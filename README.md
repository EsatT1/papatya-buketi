🌼 1. Ay Sürprizi – İnteraktif Papatya Buketi

"Hiç solmayacak papatyalarımız, ilk ayımızın en güzel hatırası olsun."

Bu proje, özel bir gün hediyesi olarak sıfırdan saf (Vanilla) web teknolojileriyle geliştirilmiş, mobil uyumlu ve arka plan müzikli interaktif bir çiçek buketi animasyonudur.

✨ Özellikler

Adım Adım Büyüyen Çiçek Animasyonu: HTML5 Canvas üzerinde 60 FPS akıcılığında önce kavisli yeşil sapların ve yaprakların uzaması, ardından cipso dallarının çıkması, katmanlı papatyaların açması ve kurdelenin bağlanması.

Özel Zaman Aralıklı Müzik Döngüsü: Kullanıcı etkileşimiyle tetiklenen ve parçanın yalnızca belirlenen duygusal aralığında (00:20 – 01:04) kesintisiz döngüye giren ses altyapısı ve oynat/durdur kontrolü.

Tam Mobil & Masaüstü Uyumluluğu: devicePixelRatio desteğiyle Retina/yüksek çözünürlüklü ekranlarda bile net görünüm ve her ekran boyutuna otomatik uyum sağlayan duyarlı (responsive) tasarım.

Sıfır Bağımlılık (Zero-Dependency): Harici hiçbir kütüphane veya framework kullanılmadan saf HTML, CSS ve JavaScript ile oluşturulmuş hafif yapı.

🛠️ Kullanılan Teknolojiler

HTML5 & Canvas API: Çiçeklerin, yaprakların ve ışık tozlarının dinamik çizimi için.

CSS3: Sıcak gül kurusu/bordo radyal arka plan geçişleri, cam efekti (backdrop-filter) ve tipografi animasyonları için.

Vanilla JavaScript (ES6+): Zaman çizelgesi (timeline) tabanlı animasyon motoru ve ses döngüsü kontrolü için.

Vercel: Canlı yayın ve hızlı dağıtım (deployment) için.

📂 Proje Yapısı

papatya-buketi/
├── index.html          # Giriş kartı, mesaj alanı ve sahne iskeleti
├── style.css           # Renk paleti, tipografi ve mobil uyumlu stiller
├── script.js           # Sıralı buket çizim motoru ve müzik zamanlayıcısı
├── yasar-divane.mpeg   # Arka plan müziği
└── README.md           # Proje dokümantasyonu


🚀 Yerelde Çalıştırma

Projeyi bilgisayarınızda incelemek isterseniz:

Repoyu bilgisayarınıza klonlayın:

git clone https://github.com/EsatT1/papatya-buketi.git


Klasörün içine girin ve index.html dosyasını herhangi bir tarayıcıda (veya VS Code Live Server eklentisiyle) açın.

Sevgiyle kodlandı. ❤️