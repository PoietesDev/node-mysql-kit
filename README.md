# node-mysql-kit
<<<<<<< HEAD

Starter kit backend REST API ringan berbasis **Node.js + Express + Sequelize (MySQL)** yang dirancang agar mudah dipahami oleh developer pemula maupun yang ingin membuat service baru dengan cepat.

Repositori ini menggunakan pola **layered architecture** (pemisahan antara routes, controllers, models, dan middlewares) supaya alur request dan response mudah dilacak saat pengembangan maupun debugging.

## Prasyarat Sebelum Install

Pastikan di komputer atau server sudah terpasang:
1. **Node.js** (disarankan versi 18+ atau 20+ LTS) — cek dengan `node -v`
2. **npm** (otomatis terpasang bersama Node.js) — cek dengan `npm -v`
3. **MySQL Server** (bisa menggunakan Laragon, XAMPP, MySQL Workbench, atau MySQL di Linux/VPS)

## Cara Install & Menjalankan di Lokal

Ikuti langkah berikut dari awal sampai server berjalan:

### 1. Clone Repositori
```bash
git clone https://github.com/PoietesDev/node-mysql-kit.git
cd node-mysql-kit
```

### 2. Install Semua Dependensi
```bash
npm install
```
> **Catatan:** Perintah ini akan membuat folder `node_modules/` secara otomatis. Folder tersebut sudah terdaftar di `.gitignore` sehingga tidak ikut ter-upload ke GitHub.

### 3. Buat File `.env` dari `.env.example`
Salin template konfigurasi menjadi file `.env`:

* **Windows (PowerShell / CMD):**
  ```powershell
  copy .env.example .env
  ```
* **Linux / macOS:**
  ```bash
  cp .env.example .env
  ```

Sesuaikan isi `.env` dengan pengaturan MySQL di komputermu:
```env
PORT=3000
NODE_ENV=development

DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=node_mysql_kit_db
DB_USER=root
DB_PASS=
```
*(Isi `DB_PASS` jika MySQL kamu memakai password, dan sesuaikan `DB_PORT` jika tidak memakai port default `3306`.)*

### 4. Buat Database Kosong di MySQL
Sequelize akan membuat **tabel** secara otomatis saat aplikasi dijalankan, tetapi **database** utamanya perlu dibuat terlebih dahulu.

Buat database bernama `node_mysql_kit_db` (sesuai `DB_NAME` di `.env`) melalui Laragon, phpMyAdmin, MySQL Workbench, atau jalankan query SQL berikut:
```sql
CREATE DATABASE IF NOT EXISTS node_mysql_kit_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 5. Jalankan Server
* **Mode Development** (otomatis restart saat ada perubahan file):
  ```bash
  npm run dev
  ```
* **Mode Standar:**
  ```bash
  npm start
  ```

Jika berhasil, terminal akan menampilkan koneksi database dan server berjalan seperti gambar di bawah ini:

![Tampilan Sukses di Terminal / CMD](tberhasil.png)

### 6. Tes Endpoint di Browser
Buka browser dan akses:
```text
http://localhost:3000
```

Jika server berjalan normal, browser akan menampilkan informasi API beserta daftar endpoint utamanya:

![Tampilan Sukses di Browser](wberhasil.png)

Kamu juga bisa mengecek koneksi database melalui `http://localhost:3000/api/v1/health`:
```json
{
  "success": true,
  "status": "ok",
  "database": "connected",
  "timestamp": "2026-12-11T00:00:00.000Z"
}
```

## Alur Kerja Request Secara Singkat

Saat klien (browser, Postman, atau frontend) mengirim request ke API, urutannya berjalan seperti ini:

1. **`src/server.js`** menyalakan server, mengetes koneksi ke MySQL, dan melakukan sinkronisasi tabel.
2. **`src/app.js`** menerima request, menjalankan middleware (CORS, JSON parser, dan rate limiter), melayani root `GET /`, lalu meneruskannya ke router `/api/v1`.
3. **`src/routes/`** mencocokkan URL endpoint (misalnya `GET /api/v1/items`) dengan fungsi controller yang dituju.
4. **`src/controllers/`** memvalidasi input, memanggil model Sequelize untuk membaca/mengubah data di MySQL, lalu mengembalikan respons JSON yang seragam.
5. **`src/models/`** mendefinisikan struktur tabel dan tipe data di MySQL menggunakan Sequelize.
6. **`src/middlewares/errorHandler.js`** menangkap error yang tidak tertangani dan mengembalikan format error JSON yang rapi.

## Struktur Folder & Fungsi Tiap File

```text
node-mysql-kit/
├── .env.example                 # Contoh pengaturan environment (port & kredensial MySQL)
├── .gitignore                   # Daftar folder/file yang diabaikan Git (node_modules, .env)
├── package.json                 # Daftar library & skrip npm (npm start, npm run dev)
├── README.md                    # Dokumentasi proyek & panduan instalasi
├── tberhasil.png                # Screenshot tampilan terminal/CMD saat server berhasil jalan
├── wberhasil.png                # Screenshot tampilan browser saat membuka http://localhost:3000
└── src/
    ├── config/
    │   └── database.js          # Mengatur koneksi Sequelize ke database MySQL
    ├── controllers/
    │   ├── health.controller.js # Logika untuk mengecek status server & koneksi MySQL
    │   └── item.controller.js   # Logika CRUD (Create, Read, Update, Delete) untuk data Item
    ├── middlewares/
    │   ├── errorHandler.js      # Format respons error terpusat jika terjadi kesalahan
    │   └── rateLimiter.js       # Membatasi jumlah request per IP dalam rentang waktu tertentu
    ├── models/
    │   ├── index.js             # Memuat otomatis semua file model di folder models/ ke Sequelize
    │   └── Item.js              # Definisi kolom/struktur tabel `items` di MySQL
    ├── routes/
    │   ├── health.routes.js     # Mendaftarkan route GET /api/v1/health
    │   ├── item.routes.js       # Mendaftarkan route CRUD /api/v1/items
    │   └── index.js             # Menggabungkan semua route di bawah awalan /api/v1
    ├── app.js                   # Merakit aplikasi Express, middleware, root GET /, dan route utama
    └── server.js                # Titik masuk utama untuk menghubungkan DB dan menjalankan server
```

### Penjelasan Detail Per Bagian

* **File di Root:**
  * `.env.example`: Template variabel environment (`PORT`, `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASS`).
  * `.gitignore`: Mencegah folder `node_modules/` dan file `.env` ikut ter-push ke GitHub.
  * `package.json`: Menyimpan daftar dependencies (`express`, `sequelize`, `mysql2`, `dotenv`, `cors`) dan perintah menjalankan server.
  * `tberhasil.png` & `wberhasil.png`: Dokumentasi visual hasil server yang berhasil berjalan di terminal dan browser.
* **`src/config/database.js`:** Membuat koneksi `Sequelize` ke MySQL berdasarkan konfigurasi di `.env`.
* **`src/models/`:**
  * `Item.js`: Contoh model tabel `items` dengan kolom `id`, `name`, `description`, `price`, `isActive`, serta `created_at` dan `updated_at`.
  * `index.js`: Membaca seluruh file `.js` di folder `src/models/` (selain `index.js`) dan mendaftarkannya otomatis ke objek `db`.
* **`src/controllers/`:**
  * `health.controller.js`: Mengecek koneksi database menggunakan `db.sequelize.authenticate()`.
  * `item.controller.js`: Menyediakan fungsi `getAllItems`, `getItemById`, `createItem`, `updateItem`, dan `deleteItem` beserta validasi input dasar.
* **`src/routes/`:**
  * `health.routes.js` & `item.routes.js`: Menghubungkan metode HTTP (`GET`, `POST`, `PUT`, `DELETE`) dan path URL ke handler di controller.
  * `index.js`: Menggabungkan seluruh route modul di bawah prefix `/api/v1`.
* **`src/middlewares/`:**
  * `rateLimiter.js`: Membatasi request per IP (default 120 request per menit) dan mengirim status `429 Too Many Requests` jika batas terlampaui.
  * `errorHandler.js`: Menangkap error terpusat dan mengirim respons `{ success: false, message: "..." }`.
* **`src/app.js` & `src/server.js`:**
  * `app.js`: Mengatur middleware global, root endpoint `GET /`, dan daftar route Express.
  * `server.js`: Melakukan autentikasi database, menjalankan `sequelize.sync()`, dan membuka port HTTP server.

## Daftar Endpoint Bawaan

| Method | Endpoint | Fungsi | Contoh Body JSON |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Halaman info root API & daftar endpoint utama | - |
| `GET` | `/api/v1/health` | Cek status API dan koneksi MySQL | - |
| `GET` | `/api/v1/items` | Ambil seluruh data item | - |
| `GET` | `/api/v1/items/:id` | Ambil detail satu item berdasarkan `id` | - |
| `POST` | `/api/v1/items` | Tambah item baru | `{"name":"Kopi Susu","price":15000}` |
| `PUT` | `/api/v1/items/:id` | Perbarui data item berdasarkan `id` | `{"price":18000,"isActive":false}` |
| `DELETE` | `/api/v1/items/:id` | Hapus item berdasarkan `id` | - |

## Cara Menambah Modul Baru

Untuk menambah resource baru (misalnya `orders` atau `categories`), ikuti 4 langkah berikut:
1. Buat file model baru di `src/models/Order.js`.
2. Buat file controller di `src/controllers/order.controller.js`.
3. Buat file route di `src/routes/order.routes.js`.
4. Daftarkan route tersebut di `src/routes/index.js`.
=======
Lightweight Node.js, Express, and Sequelize (MySQL) starter template for rapid backend services.
>>>>>>> a27628c94fdabd2c31cac4549c8c1ceb539561d8
