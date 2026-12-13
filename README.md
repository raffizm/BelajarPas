# BelajarPas — Mini Application

Aplikasi refleksi kebiasaan belajar berbasis React + Vite. Pengguna menjawab 8 pertanyaan, mengisi nama dan email, lalu melihat skor kesiapan belajar, pendekatan belajar dominan, dan tips praktis.

## Menjalankan secara lokal

Pastikan Node.js versi 18 atau lebih baru sudah terpasang.

```bash
npm install
npm run dev
```

Buka alamat lokal yang ditampilkan Vite (umumnya http://localhost:5173).

Untuk memeriksa build produksi:

```bash
npm run build
npm run preview
```

## Teknologi

- React 18 untuk komponen dan state antarmuka.
- Vite untuk development server dan build.
- CSS native untuk styling responsif.
- Lucide React untuk ikon.

## Aturan penilaian

Setiap jawaban memiliki bobot 2 atau 4. Total skor yang mungkin adalah 16–32:

- 16–21: Bangun Fondasi
- 22–26: Mulai Terarah
- 27–32: Siap Berkembang

Setiap opsi juga memiliki satu kategori pendekatan (Terstruktur, Eksploratif, Praktis, atau Kolaboratif). Kategori dominan ditentukan dari frekuensi kategori yang dipilih. Jika seri, urutan pemecah seri yang digunakan adalah Terstruktur, Praktis, Eksploratif, lalu Kolaboratif. Tips mengikuti kategori dominan.

## Struktur folder

```text
src/
  data/questions.js       # Data 8 pertanyaan, opsi, deskripsi dan tips
  utils/scoring.js        # Perhitungan skor dan kategori
  main.jsx                # Komponen halaman dan alur aplikasi
  styles.css              # Desain responsif
index.html
```

## Catatan data dan privasi

Versi ini tidak menggunakan backend atau database. Nama, email, jawaban, dan skor hanya disimpan di state aplikasi selama sesi berjalan. Data tidak dikirim atau disimpan secara permanen. Akses ke halaman hasil dijaga oleh state validasi formulir di sisi klien; ini cocok untuk demo/mini app, bukan kontrol keamanan untuk data sensitif.
