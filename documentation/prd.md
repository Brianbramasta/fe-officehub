# Product Requirement Document (PRD)
**Nama Produk:** OfficeHub — Papan Pengumuman & SOP Internal  
**Tech Stack:** React (Frontend) + Laravel REST API (Backend) + MySQL (Database)  
**Alur Pengerjaan:** Frontend (Mock Data) → Database Schema → Backend API & Integrasi  

---

## 1. Latar Belakang & Tujuan
Informasi penting kantor (seperti password Wi-Fi, jadwal cuti bersama, aturan *reimbursement*, dan SOP kerja) sering tenggelam di grup chat sehingga karyawan berulang kali menanyakan hal yang sama.  

**Tujuan Produk:**  
Menyediakan pusat informasi internal yang **lebih cepat daripada bertanya di grup chat** (pencarian < 1 detik, tanpa wajib login untuk membaca, dan tampilan responsif di perangkat *mobile*).

---

## 2. Target Pengguna
1. **Karyawan (Public Reader):** Mencari dan membaca pengumuman atau SOP dengan cepat tanpa perlu login.
2. **Admin / HR / GA (Content Manager):** Login untuk membuat, menyematkan (*pin*), mengubah, dan menghapus pengumuman atau SOP.

---

## 3. Ruang Lingkup Fitur (MVP)

### A. Fitur Karyawan (Tanpa Login)
* **Pencarian Instan (*Live Search*):** Mencari berdasarkan kata kunci judul atau isi konten secara real-time.
* **Filter Kategori:** Menyaring informasi berdasarkan kategori (*Semua*, *Pengumuman*, *SOP*, *Info Umum*).
* **Pengumuman Disematkan (*Pinned*):** Menampilkan informasi paling krusial di posisi teratas daftar.
* **Halaman Detail:** Membaca isi pengumuman/SOP secara lengkap dengan tampilan bersih dan nyaman di layar HP maupun desktop.

### B. Fitur Admin (Wajib Login)
* **Autentikasi Sederhana:** Login menggunakan email dan password untuk mengakses mode kelola.
* **CRUD Pengumuman & SOP:**
  * **Create:** Form ringkas (Judul, Kategori, Isi Konten, opsi *Pin to Top*).
  * **Update:** Mengedit informasi yang sudah terbit.
  * **Delete:** Menghapus informasi yang sudah kedaluwarsa.

---

## 4. Roadmap Pengerjaan (FE → DB → BE)

### Fase 1: Frontend (React + Mock Data)
* **Tujuan:** Menyelesaikan seluruh tampilan UI dan alur interaksi sebelum menyentuh database maupun backend.
* **Deliverables:**
  * Halaman Beranda (Search bar, tab kategori, daftar kartu *pinned* & reguler).
  * Halaman Detail Pengumuman/SOP.
  * Halaman Login Admin & Dashboard CRUD (menambah, mengedit, menghapus data pada *state* sementara).
  * Kontrak data JSON (*mock data*) yang siap dipetakan ke tabel database.

### Fase 2: Database (MySQL)
* **Tujuan:** Menerjemahkan struktur *mock data* dari Fase 1 ke dalam tabel relasional MySQL.
* **Rancangan Tabel:**

#### Tabel `users` (Bawaan Laravel)

| Kolom | Tipe Data | Keterangan |
| :--- | :--- | :--- |
| `id` | BIGINT (PK) | Auto increment |
| `name` | VARCHAR(255) | Nama admin |
| `email` | VARCHAR(255) | Unique, untuk login |
| `password` | VARCHAR(255) | Hashed password |
| `timestamps` | TIMESTAMP | `created_at` & `updated_at` |

#### Tabel `announcements`

| Kolom | Tipe Data | Keterangan |
| :--- | :--- | :--- |
| `id` | BIGINT (PK) | Auto increment |
| `user_id` | BIGINT (FK) | Relasi ke `users.id` |
| `title` | VARCHAR(255) | Judul pengumuman/SOP |
| `slug` | VARCHAR(255) | Unique URL slug |
| `category` | ENUM | `'pengumuman'`, `'sop'`, `'info_umum'` |
| `content` | TEXT | Isi detail informasi |
| `is_pinned` | BOOLEAN | Default `false` (prioritas atas) |
| `timestamps` | TIMESTAMP | `created_at` & `updated_at` |

### Fase 3: Backend (Laravel API) & Integrasi
* **Tujuan:** Menyediakan REST API yang sesuai dengan kontrak data React dan mengganti *mock data* dengan data asli.
* **Daftar Endpoint API:**

| Method | Endpoint | Akses | Fungsi |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/announcements` | Publik | Ambil daftar info (mendukung `?search=` & `?category=`) |
| `GET` | `/api/announcements/{slug}` | Publik | Ambil detail pengumuman/SOP |
| `POST` | `/api/login` | Publik | Autentikasi admin (mengembalikan token Sanctum) |
| `POST` | `/api/logout` | Admin | Menghapus token sesi aktif |
| `POST` | `/api/announcements` | Admin | Tambah pengumuman/SOP baru |
| `PUT` | `/api/announcements/{id}` | Admin | Ubah data pengumuman/SOP |
| `DELETE` | `/api/announcements/{id}` | Admin | Hapus pengumuman/SOP |

* **Checklist Integrasi di React:**
  * Menghubungkan *search* dan filter kategori ke query parameter API.
  * Menambahkan *loading state*, *empty state* (jika pencarian tidak ditemukan), dan penanganan *error*.
  * Menyimpan token autentikasi admin untuk akses endpoint CRUD.

---

## 5. Kriteria Keberhasilan Belajar (Self-Check)
* [ ] Mampu menjelaskan alur data dari form input React hingga tersimpan ke tabel `announcements` di MySQL.
* [ ] Berhasil menangani error dasar secara mandiri (seperti validasi form kosong, CORS, atau status HTTP 401/404/422).
* [ ] Aplikasi berjalan lancar *end-to-end* tanpa ketergantungan penuh pada kode *copy-paste* AI.
