# Unity Recruit Team — TikTok Talent & Creator Agency Profile

Website direktori kontak resmi **Unity Recruit Team** yang dirancang dengan tampilan modern, estetik, dan profesional ala **TikTok Creator & Talent Management Agency**. Website ini memudahkan calon host, kreator, maupun partner untuk mencari dan menghubungi **Talent Manager** atau **Recruiter** secara langsung melalui TikTok maupun WhatsApp.

---

## Fitur Utama

- **Tampilan Aesthetic Dark Mode**: Menggunakan latar belakang obsidian (`#08080c`), pola *dot grid* halus, serta *ambient glow* bernuansa TikTok Cyan (`#25f4ee`) dan TikTok Pink (`#fe2c55`).
- **Hero & Ringkasan Tim**: Menampilkan badge *Official TikTok Creator Agency*, deskripsi singkat direktori, dan statistik jumlah tim aktif (Total 9 tim: 3 Talent Manager & 6 Recruiter).
- **Pencarian Real-Time (`#search`)**: Memfilter kartu kontak secara langsung berdasarkan **nama**, **peran (role)**, atau **username `@tiktok`**, lengkap dengan tombol hapus cepat (`×`) dan tampilan *empty state* jika tidak ada hasil yang cocok.
- **Filter Tab Peran (`.filter-tabs`)**: Memisahkan tampilan kontak berdasarkan kategori **Semua**, **Talent Manager**, dan **Recruiter** yang terintegrasi dengan kolom pencarian.
- **Kartu Profil Glassmorphism (`.card`)**:
  - Badge peran berbeda warna (`.role-tm` untuk Talent Manager, `.role-rec` untuk Recruiter) dan indikator status `Available`.
  - Foto profil melingkar dengan *gradient ring* serta pemposisian wajah proporsional (`object-position: center 20%`).
  - Tautan cepat ke profil TikTok (`@username`) dan tombol aksi utama **Chat WhatsApp**.
- **Desain Responsif**: Grid kartu menyesuaikan ukuran layar desktop, tablet, hingga mobile (`@media (max-width: 640px)`).

---

## Struktur Direktori

```text
c:\project\
├── index.html      # Struktur HTML utama, hero, kontrol pencarian/filter, dan daftar 9 kartu tim
├── style.css       # Variabel warna, ambient background, layout grid, glassmorphism card, & responsif
├── script.js       # Logika pencarian real-time, filter peran, reset state, serta handler TikTok & WhatsApp
├── README.md       # Dokumentasi lengkap kode program repository
└── img/            # Kumpulan aset foto profil tim (.jpeg)
    ├── andri.jpeg
    ├── binsar.jpeg
    ├── cinta.jpeg
    ├── deni.jpeg
    ├── hasbi.jpeg
    ├── irgi.jpeg
    ├── nguyen.jpeg
    ├── nisa.jpeg
    ├── rahma 2.jpeg
    └── ...         # Aset foto tambahan lainnya di folder img/
```

---

## Penjelasan Kode Program

### 1. `index.html` — Struktur & Konten Halaman
File ini menggunakan HTML5 semantik (`lang="id"`) dan memuat font **Space Grotesk** (judul/display) serta **Plus Jakarta Sans** (teks UI) dari Google Fonts.

Bagian-bagian utama di dalam `<body>`:
- **`.bg-ambient`**: Elemen dekoratif latar belakang (`aria-hidden="true"`) berisi `.bg-grid`, `.orb-cyan`, dan `.orb-pink`.
- **`<header class="hero">`**:
  - `.agency-badge`: Label agency dengan titik indikator animasi (`.pulse-dot`) dan ikon SVG TikTok.
  - `<h1>UNITY RECRUIT TEAM</h1>` dan `.hero-subtitle`.
  - `.hero-stats`: Menampilkan ringkasan statistik tim (`9 Tim Aktif`, `3 Talent Manager`, `6 Recruiter`).
- **`<section class="controls">`**:
  - Input pencarian `#search` dengan ikon kaca pembesar dan tombol `#clear-search` untuk menghapus teks pencarian.
  - `.filter-tabs`: Tombol tab `.filter-btn` dengan atribut `data-role="all"`, `data-role="talent manager"`, dan `data-role="recruiter"`.
- **`<section class="contact-grid" id="contact-grid">`**:
  - Berisi daftar `<article class="card" data-role="...">` untuk 9 anggota tim (**Rahma**, **Deni**, **Irgi**, **Cinta**, **Nguyen**, **Nisa**, **Andri**, **Binsar**, **Hasbi**).
  - Setiap kartu memuat `.card-top` (badge role + status), `.avatar-ring` (`<img>` dengan `loading="lazy"`), `<h2>` nama, tautan `.tiktok` (`openTikTok(...)`), dan tombol `.btn-wa` (`openWA(...)`).
- **`#empty-state`**: Ditampilkan ketika filter/pencarian menghasilkan 0 kartu, dilengkapi tombol `#reset-filter`.
- **`<footer class="footer">`**: Catatan kaki identitas agency.

---

### 2. `style.css` — Styling & Desain Visual
File stylesheet memanfaatkan CSS Custom Properties di `:root` agar tema mudah dikustomisasi:
- **Palet Warna & Tipografi**:
  - `--bg-base: #08080c`, `--bg-card`, `--bg-card-hover`, `--border-subtle`, `--border-hover`
  - `--tt-cyan: #25f4ee`, `--tt-pink: #fe2c55`, `--wa-green: #22c55e`
  - `--font-display: 'Space Grotesk', sans-serif` dan `--font-body: 'Plus Jakarta Sans', ...`
- **Efek Latar & Animasi**:
  - `.bg-grid` membuat pola titik menggunakan `radial-gradient` yang memudar dengan `mask-image`.
  - `.orb-cyan` dan `.orb-pink` memberikan efek cahaya kabur (`filter: blur(150px)`).
  - `@keyframes pulse` untuk titik indikator badge dan `@keyframes fadeUp` untuk animasi masuk kartu.
- **Kartu & Interaksi Hover**:
  - `.card` memakai `backdrop-filter: blur(16px)` untuk efek *glassmorphism*.
  - `.card::before` menggunakan teknik *gradient border mask* (`mask-composite: exclude`) yang muncul halus saat kartu di-hover.
  - `.role-tm` (nuansa pink/rose) dan `.role-rec` (nuansa cyan) membedakan peran secara visual.
  - `.avatar-ring img` memakai `object-fit: cover` dan `object-position: center 20%` agar bagian wajah foto portrait tetap terlihat jelas.
- **Responsivitas**:
  - Grid menggunakan `grid-template-columns: repeat(auto-fill, minmax(280px, 1fr))` dan berubah menjadi 1 kolom pada layar `max-width: 640px`.

---

### 3. `script.js` — Logika Interaktif
Seluruh logika UI dijalankan setelah event `DOMContentLoaded`:
- **Animasi Bertahap (*Staggered Entrance*)**:
  - Memberikan `animationDelay` bertahap (`Math.min(index * 45, 360) + "ms"`) pada setiap `.card`.
- **Fungsi `applyFilters()`**:
  - Menggabungkan dua kondisi sekaligus: filter role (`activeRole`) dan kata kunci pencarian (`keyword`).
  - Pencarian mencocokkan teks pada nama (`h2`), handle TikTok (`.tiktok`), dan atribut `data-role`.
  - Mengatur visibilitas tombol `#clear-search` serta menampilkan `#empty-state` apabila `visibleCount === 0`.
- **Event Listener Kontrol**:
  - `#search` (`input`): Memicu `applyFilters()` setiap kali pengguna mengetik atau menempelkan teks.
  - `#clear-search` (`click`): Mengosongkan input, memfokuskan kembali kolom cari, dan memperbarui grid.
  - `.filter-btn` (`click`): Mengubah kelas `.active`, memperbarui atribut aksesibilitas `aria-selected`, dan memfilter kartu sesuai `data-role`.
  - `#reset-filter` (`click`): Mengembalikan pencarian menjadi kosong dan tab aktif ke `Semua`.
- **Fungsi Aksi Kontak**:
  - `openWA(number, event)`: Mencegah perilaku default tautan, mencoba membuka aplikasi WhatsApp lewat skema `whatsapp://send?phone=<number>`, lalu melakukan *fallback* setelah `700ms` ke `https://api.whatsapp.com/send?phone=<number>` di tab baru (`noopener,noreferrer`).
  - `openTikTok(username, event)`: Membuka profil `https://www.tiktok.com/@<username>` di tab baru dengan `noopener,noreferrer`.

---

## Cara Menjalankan Secara Lokal

Karena project ini berbasis **HTML, CSS, dan Vanilla JavaScript** tanpa *build tools* atau dependensi eksternal, kamu dapat langsung menjalankannya dengan salah satu cara berikut:

1. **Buka langsung di browser**: Klik dua kali file `index.html`.
2. **Menggunakan Live Server / Static Server** (disarankan untuk pengembangan):
   ```bash
   # Contoh menggunakan Python
   python -m http.server 8000
   ```
   Lalu buka `http://localhost:8000` di browser.

---

## Cara Menambah atau Mengubah Kontak Tim

Untuk menambahkan atau mengedit anggota tim pada halaman:
1. Simpan file foto profil ke dalam folder `img/`.
2. Buka `index.html` dan duplikasi blok `<article class="card" data-role="...">` di dalam `#contact-grid`.
3. Sesuaikan bagian berikut:
   - Atribut `data-role`: isi `"talent manager"` atau `"recruiter"`.
   - Badge `.role-badge`: gunakan kelas `role-tm` untuk Talent Manager atau `role-rec` untuk Recruiter.
   - Atribut `src` dan `alt` pada tag `<img>`.
   - Nama pada tag `<h2>`.
   - Username TikTok pada `href` dan parameter `openTikTok('username', event)`.
   - Nomor WhatsApp (format kode negara tanpa `+`, misalnya `628...`) pada `href` dan parameter `openWA('628...', event)`.
4. Perbarui angka ringkasan pada bagian `.hero-stats` bila jumlah anggota tim berubah.

---

## Teknologi yang Digunakan

- **HTML5** (Struktur semantik & aksesibilitas ARIA)
- **CSS3** (CSS Variables, Grid, Flexbox, Backdrop Filter, Keyframe Animations)
- **Vanilla JavaScript (ES6+)** (DOM Manipulation, Event Handling, Dynamic Filtering)
- **Google Fonts** (`Space Grotesk` & `Plus Jakarta Sans`)
