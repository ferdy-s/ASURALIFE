# ASURALIFE
Website Asuransi Responsif dan Berperforma Tinggi

<img width="2855" height="1592" alt="image" src="https://github.com/user-attachments/assets/d10883da-ba12-4a66-a8b0-0d10d31f505b" />


**Pembuat:** Ferdy Salsabilla
**Tech Stack:** HTML • CSS • JavaScript
**URL Produksi:** [https://asuralife.biz.id/](https://asuralife.biz.id/)

---

## Deskripsi Proyek

ASURALIFE adalah website statis informatif untuk layanan asuransi yang dibangun menggunakan HTML, CSS, dan JavaScript.
Tujuan utama pengembangannya adalah menghadirkan pengalaman pengguna yang cepat, responsif di berbagai perangkat, dan mudah dipelihara tanpa ketergantungan framework berat.

Seluruh komponen UI ditulis menggunakan HTML semantik, CSS modular, dan JavaScript ringan agar situs tetap efisien dan memiliki performa tinggi.

---

## Tujuan Teknis

1. Responsif di berbagai ukuran layar
2. Performa tinggi dengan skor Lighthouse ≥ 90
3. Struktur semantik dan aksesibilitas terjaga
4. Aman untuk dihosting di server statis
5. Mudah dipelihara dan dioptimalkan

---

## Arsitektur Umum

**Presentasi (UI)**

* HTML semantik dengan struktur header, nav, main, section, article, footer
* CSS modular menggunakan sistem grid dan utilitas responsif
* Layout adaptif menggunakan Flexbox dan CSS Grid

**Interaksi (Client-side)**

* JavaScript untuk fitur interaktif seperti navigasi, form validation, dan animasi ringan
* Skrip modular yang dapat diaktifkan per halaman

**Optimasi Aset**

* Penggunaan gambar WebP dan teknik lazy loading
* Preload aset penting dan defer untuk skrip non-kritis
* Critical CSS disematkan langsung pada head

---

## Fitur Utama

* Navigasi responsif dengan menu hamburger
* Sticky header untuk kemudahan navigasi
* FAQ interaktif menggunakan accordion
* Formulir kontak dengan validasi sisi klien
* Kartu produk dan testimonial slider
* Metadata SEO lengkap
* Struktur heading rapi dan konsisten
* Kontras warna sesuai standar WCAG

---

## Cara Menjalankan Secara Lokal

1. Buka file HTML utama di browser
2. Atau gunakan ekstensi Live Server di Visual Studio Code
3. Tidak memerlukan dependensi atau server backend

Website ini dapat dijalankan di hosting statis seperti GitHub Pages, Netlify, atau Vercel.

---

## Standar Penulisan Kode

### HTML

* Gunakan elemen semantik sesuai fungsinya
* Setiap halaman memiliki satu elemen h1
* Gunakan atribut alt pada semua gambar
* Tambahkan lang="id" pada elemen html

### CSS

* Gunakan variabel CSS untuk warna dan ukuran
* Manfaatkan Flexbox dan Grid untuk layout
* Gunakan clamp() untuk tipografi responsif
* Pastikan kontras warna sesuai standar AA
* Hindari animasi berat yang memengaruhi performa

### JavaScript

* Gunakan fungsi modular dan efisien
* Semua skrip non-kritis diberi defer atau async
* Gunakan event listener yang efisien
* Validasi form dengan API Validity bawaan browser

---

## Pedoman Responsivitas

* Breakpoint berbasis konten
* Layout fluid dengan max-width adaptif
* Tipografi skala dinamis
* Gambar responsif menggunakan srcset dan sizes

---

## Optimasi Performa

* Kompres gambar ke format WebP atau AVIF
* Aktifkan lazy loading untuk gambar di bawah layar
* Gunakan font-display swap untuk font eksternal
* Minifikasi HTML, CSS, dan JavaScript
* Gunakan cache dan preload aset utama

**Target Skor Lighthouse**

* Performance: ≥ 90
* Accessibility: ≥ 90
* Best Practices: ≥ 90
* SEO: ≥ 90

---

## Aksesibilitas

* Fokus keyboard terlihat jelas
* Navigasi dapat diakses dengan tombol tab
* Gunakan atribut aria sesuai kebutuhan
* Tambahkan skip link ke konten utama

---

## SEO dan Metadata

* Meta title dan description unik setiap halaman
* Struktur heading h1–h3 berurutan
* Gunakan Open Graph dan Twitter Card
* Tambahkan JSON-LD untuk informasi organisasi
* Sitemap dan robots dapat disiapkan di server

---

## Keamanan Situs

* Jalankan di HTTPS
* Gunakan Content Security Policy ketat
* Tambahkan header keamanan seperti
  X-Frame-Options: SAMEORIGIN
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin

---

## Pengujian Sebelum Rilis

1. Uji di browser Chrome, Safari, Firefox, dan Edge
2. Pastikan tidak ada layout shift saat scroll
3. Periksa validasi HTML dan CSS
4. Jalankan tes Lighthouse
5. Periksa semua link dan atribut alt gambar

---

## Deployment

ASURALIFE dapat di-deploy di layanan hosting statis seperti

* GitHub Pages
* Netlify
* Vercel

Gunakan cache jangka panjang dan redirection sesuai kebutuhan.

---

## Konvensi Commit dan Issue

**Format Commit:**
`type(scope): deskripsi`
Contoh: `feat(ui): tambahkan fitur FAQ interaktif`

**Label Issue:**
bug, enhancement, performance, seo, design, content

Setiap pull request harus berisi ringkasan perubahan, dampak terhadap UX atau performa, dan langkah pengujian.

---

## Rencana Pengembangan Lanjutan

* Mode terang dan gelap otomatis
* Prefetch halaman berikutnya
* Service Worker untuk akses offline
* Penambahan komponen interaktif seperti modal dan toast

---

## Lisensi dan Kredit

Hak cipta © Ferdy Salsabilla
Seluruh aset pihak ketiga mengikuti lisensi masing-masing

---

## Dukungan

Untuk masukan atau laporan bug, silakan buat issue di repositori GitHub.
Sertakan tangkapan layar, detail perangkat, dan langkah untuk mereproduksi masalah.
