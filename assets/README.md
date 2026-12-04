# Asset Placement Guide — Alzahra Dwi Febriyan Portfolio

Letakkan file asli Anda di lokasi berikut agar website otomatis mendeteksi dan menampilkannya:

1. **Foto Profil Profesional (Portrait)**:
   - Lokasi: `public/assets/images/profile.jpg`
   - Rekomendasi: Rasio portrait `3:4` atau `4:5` (misalnya `900x1200` px), format `.jpg` / `.webp` / `.png`.
   - Jika menggunakan nama atau ekstensi berbeda, perbarui `profileImagePath` di `src/data/profile.ts`.

2. **File CV (PDF)**:
   - Lokasi: `public/assets/cv/CV-Alzahra-Dwi-Febriyan.pdf`
   - Tombol **DOWNLOAD CV** pada halaman Home & About otomatis memeriksa file ini dan mengunduhnya jika tersedia.

3. **Gambar Sertifikat / Preview Proyek (Opsional)**:
   - Letakkan di `public/assets/certificates/` dan daftarkan di `src/data/certificates.ts`.
