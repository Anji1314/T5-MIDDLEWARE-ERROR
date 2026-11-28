# Tugas 5 - Middleware & Error Terpusat

## Identitas
- Nama : Anji Sohib Alawi
- NIM  : F1D02310105  (Varian: A )

## Cara Menjalankan
Pastikan Node.js sudah terinstal pada komputer.
Buka terminal pada folder proyek.
Instal dependency dengan perintah:
npm install
Buat file .env pada folder utama proyek dan isi dengan konfigurasi berikut:
API_KEY=perpustakaan123
Jalankan aplikasi menggunakan perintah:
npm run dev
Aplikasi berjalan pada:
http://localhost:3000

## Struktur Proyek
T5-MIDDLEWARE-ERROR/
├── node_modules/
├── screenshot/
│   ├── .gitkeep
│   └── image.png
├── src/
│   ├── controllers/
│   │   └── buku.controller.js
│   ├── data/
│   │   └── buku.js
│   ├── middleware/
│   │   ├── cekApiKey.js
│   │   ├── errorHandler.js
│   │   ├── logger.js
│   │   └── notFound.js
│   ├── routes/
│   │   └── buku.routes.js
│   ├── services/
│   │   └── buku.service.js
│   ├── utils/
│   │   └── AppError.js
│   └── validators/
│       └── validasiBuku.js
├── .env
├── .gitignore
├── data-invalid.json
├── data-post.json
├── data-put.json
├── index.js
├── package-lock.json
├── package.json
├── README.md
└── requests.http

## Endpoint

Semua endpoint menggunakan base URL `http://localhost:3000`. Endpoint selain `GET` memerlukan header `x-api-key` dengan nilai yang sama seperti `API_KEY` di file `.env`.

| Method | URL | Middleware | Status berhasil | Keterangan |
|---|---|---|---|---|
| GET | `/buku` | Logger | 200 | Mengambil semua buku. Bisa difilter dengan query `?kategori=novel`. |
| GET | `/buku/:id` | Logger | 200 | Mengambil satu buku berdasarkan ID. |
| POST | `/buku` | Logger, cek API key, validasi Joi | 201 | Menambahkan buku baru. |
| PUT | `/buku/:id` | Logger, cek API key, validasi Joi | 200 | Memperbarui data buku berdasarkan ID. Semua field wajib selain `stok` harus dikirim. |
| DELETE | `/buku/:id` | Logger, cek API key | 204 | Menghapus buku berdasarkan ID. |

Permintaan tulis yang tidak menyertakan API key yang valid mendapat status `401`. ID buku yang tidak ditemukan mendapat `404`, data tidak valid mendapat `422`, dan judul duplikat mendapat `409`. URL yang tidak terdaftar juga mendapat `404`.

## Aturan Validasi, Aturan Bisnis, dan Kode Error

### Validasi data buku

Validasi dilakukan oleh Joi untuk body `POST /buku` dan `PUT /buku/:id`:

| Field | Aturan |
|---|---|
| `judul` | String wajib, panjang 3–100 karakter. |
| `penulis` | String wajib, minimal 3 karakter. |
| `tahun` | Bilangan bulat wajib, antara 1900–2026. |
| `stok` | Bilangan bulat opsional, antara 0–100; nilai default `1` jika tidak dikirim. |
| `kategori` | String wajib; hanya `novel`, `sains`, `sejarah`, atau `agama`. |

Semua kesalahan validasi dikumpulkan dan dikembalikan sebagai `422 VALIDATION_ERROR`.

### Aturan bisnis

- Judul buku harus unik tanpa membedakan huruf besar dan kecil. Pemeriksaan dilakukan di service karena merupakan aturan terhadap data yang sudah tersimpan, bukan sekadar format satu request. Jika judul telah digunakan, service mengembalikan `409 JUDUL_DUPLIKAT`.
- Pencarian, pengubahan, dan penghapusan harus merujuk pada ID buku yang tersedia; jika tidak, hasilnya `404 NOT_FOUND`.
- Data buku disimpan di memori aplikasi, sehingga perubahan tidak bersifat permanen setelah server dimulai ulang.

### Kode error

| Status | Kode | Kondisi |
|---|---|---|
| 401 | `API_KEY_TIDAK_VALID` | API key tidak dikirim atau nilainya salah. |
| 404 | `NOT_FOUND` | Buku dengan ID yang diminta tidak ditemukan. |
| 404 | `ROUTE_NOT_FOUND` | URL tidak memiliki route yang terdaftar. |
| 409 | `JUDUL_DUPLIKAT` | Judul buku sudah digunakan. |
| 422 | `VALIDATION_ERROR` | Body tidak memenuhi aturan validasi Joi. |
| 500 | `INTERNAL_SERVER_ERROR` | Kode fallback untuk error yang tidak memiliki kode khusus. |

Format respons error terpusat adalah `{ "error": { "pesan": "...", "kode": "..." } }`.

## Pengujian

### Terminal server

![Log logger di terminal server](screenshot/image.png)

### Hasil REST Client/Postman

![GET buku tidak ditemukan](screenshot/404.png)
![URL tidak dikenal](screenshot/404_halaman.png)
![POST tanpa API key](screenshot/noAPI.png)
![POST dengan data tidak valid](screenshot/422_Error.png)
![POST dengan judul duplikat](screenshot/duplikat.png)
![POST berhasil](screenshot/Post-s.png)
![DELETE berhasil](screenshot/delete.png)

### Error 500

![Error 500 pada terminal](screenshot/Terminal.png)
![Error 500 di klien](screenshot/500.png)

### requests.http di VS Code

![File requests.http di VS Code](screenshot/http.png)

## Deklarasi Penggunaan AI

| Bagian | Alat AI | Dipakai untuk apa | Cara saya memeriksa hasilnya |
|--------|---------|-------------------|------------------------------|
| Kendala logger | ChatGPT | Membantu menganalisis mengapa logger terlihat hanya menampilkan status 400 dan 401 | Memeriksa kode logger dan urutan pemasangan middleware, lalu mencocokkan penjelasannya dengan implementasi proyek |
| Bonus tambahan nilai | ChatGPT | Sebagai referensi dalam memahami dan mengerjakan bagian bonus | Mencocokkan referensi dengan instruksi tugas dan hasil implementasi |
| Penanganan error | Claude | Menanyakan penyebab error yang muncul dan mencari solusi untuk mengatasinya | Mencocokkan saran dengan pesan error dan memeriksa solusi pada proyek |

Pernyataan: Saya menggunakan AI hanya untuk hal-hal yang tercantum pada tabel. Bagian lain saya kerjakan sendiri.

## Kesimpulan & Kendala

Dengan middleware error terpusat, error dari route, validasi, dan aturan bisnis diteruskan ke satu handler sehingga respons error memiliki bentuk yang konsisten. Tanpa penanganan terpusat, tiap endpoint perlu menangani dan membentuk respons error sendiri.

Kendala yang ditemukan adalah logger terlihat hanya menampilkan status `400` dan `401`, bukan status error lainnya. Logger mencatat status HTTP dan durasi setiap respons yang melewati middleware tersebut, bukan kode atau pesan error; karena itu, status lain baru terlihat ketika request benar-benar memicu error seperti `404`, `409`, atau `422`. Selain itu, `express.json()` dipasang sebelum logger, sehingga error parsing JSON (misalnya JSON tidak valid yang menghasilkan `400`) dapat terjadi sebelum logger mencatat request. Solusi pemeriksaan: kirim request yang memicu masing-masing kondisi error untuk memastikan statusnya tercatat; jika error parsing JSON juga perlu dicatat, pasang logger sebelum `express.json()`.