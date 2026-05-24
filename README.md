# 🎮 Etch-a-Sketch Web App V2

Aplikasi papan gambar piksel (_Etch-a-Sketch_) interaktif berbasis web. Proyek ini dibangun menggunakan konsep **Vanilla JavaScript** murni untuk manipulasi DOM dinamis, manajemen _state_ (status), serta penataan tata letak modern berbasis **Flexbox CSS** tanpa bergantung pada framework eksternal.

---

## ✨ Fitur Utama

- **Custom Grid Size**: Pengguna bebas menentukan ukuran kanvas piksel secara dinamis (misalnya mengetik `16` untuk grid 16x16) melalui kolom input dan menekan tombol `Enter`.
- **Validasi Keamanan Kanvas**: Memiliki pembatasan otomatis maksimal ukuran grid **100x100** piksel untuk mencegah penurunan performa browser atau _crash_.
- **State Management Interaktif (3 Alat Kontrol)**:
  - ✏️ **Draw Mode**: Mengaktifkan kuas penggambar. Kursor mouse yang melewati kotak putih akan meninggalkan warna gelap kontras (`#2d3436`).
  - 🧽 **Erase Mode**: Mengaktifkan penghapus dinamis. Menghapus warna piksel yang dilewati kursor satu per satu dan mengembalikannya ke warna dasar.
  - ✨ **Clear Mode**: Menyapu bersih seluruh coretan di kanvas secara instan kembali ke kertas putih polos, tanpa mengubah alat yang sedang aktif.
- **Desain UI Modern (Material & Apple Inspired)**: Tampilan antarmuka yang bersih dan elegan dengan efek _glassmorphism_ (`backdrop-filter: blur`) pada _toolbar_, sudut membulat (_border-radius_), serta bayangan yang lembut (_box-shadow_).

---
