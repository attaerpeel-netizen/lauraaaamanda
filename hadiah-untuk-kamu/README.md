# Website Hadiah Personal

Website statis ringan (HTML, CSS, JavaScript vanilla) yang siap dijalankan langsung di browser atau di-deploy ke **Netlify** maupun **GitHub Pages**.

## Struktur Folder
- `index.html` — struktur utama halaman (pembuka, hero, galeri kamu, galeri kita berdua, surat kecil).
- `style.css` — tampilan editorial minimalis (warna cream, putih tulang, hitam soft, merah marun & dusty pink).
- `script.js` — data foto, isi surat, dan seluruh interaksi galeri & modal.
- `assets/` — tempat menyimpan semua file foto.

## Cara Mengganti / Menambah Foto & Tulisan
1. Masukkan foto baru ke folder `assets/` (misalnya `dia-2.jpg`, `dia-3.jpg`, dst.).
2. Buka `script.js`, lalu edit daftar `PHOTO_COLLECTION` dan `LETTER_PARAGRAPHS` di bagian paling atas file.
3. Foto yang belum tersedia di folder `assets/` akan otomatis menampilkan kotak placeholder rapi tanpa error.
