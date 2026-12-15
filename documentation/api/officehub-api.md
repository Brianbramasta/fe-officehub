# OfficeHub API Contract

Dokumen ini menjadi kontrak backend dan frontend untuk Fase 3 OfficeHub.

## Konvensi Umum

- Base URL: `/api`
- Format request/response: `application/json`
- Authentication: Laravel Sanctum Bearer Token
- Header admin:
  - `Authorization: Bearer {token}`
  - `Accept: application/json`
- Format kategori: `pengumuman`, `sop`, `info_umum`

## Struktur Announcement

```json
{
  "id": 1,
  "user_id": 1,
  "author_name": "HR & General Affairs",
  "title": "Password Wi-Fi Kantor & Ruang Meeting Terbaru (2026)",
  "slug": "password-wifi-kantor-ruang-meeting",
  "category": "info_umum",
  "content": "Berikut adalah akses jaringan Wi-Fi resmi kantor.",
  "is_pinned": true,
  "created_at": "2026-12-14T08:00:00+07:00",
  "updated_at": "2026-12-14T08:00:00+07:00"
}
```

Catatan frontend:

- `is_pinned` harus dikonversi ke `isPinned`.
- `author_name` dikonversi ke `authorName`.
- `updated_at` ditampilkan sebagai tanggal lokal UI.
- Daftar publik harus mengurutkan item pinned terlebih dahulu, lalu tanggal terbaru.

## Format Response

### Sukses daftar

```json
{
  "data": [
    {
      "id": 1,
      "user_id": 1,
      "author_name": "HR & General Affairs",
      "title": "Password Wi-Fi Kantor",
      "slug": "password-wifi-kantor",
      "category": "info_umum",
      "content": "Informasi akses Wi-Fi kantor.",
      "is_pinned": true,
      "created_at": "2026-12-14T08:00:00+07:00",
      "updated_at": "2026-12-14T08:00:00+07:00"
    }
  ]
}
```

### Sukses detail/create/update

```json
{
  "data": {
    "id": 1,
    "user_id": 1,
    "author_name": "HR & General Affairs",
    "title": "Password Wi-Fi Kantor",
    "slug": "password-wifi-kantor",
    "category": "info_umum",
    "content": "Informasi akses Wi-Fi kantor.",
    "is_pinned": true,
    "created_at": "2026-12-14T08:00:00+07:00",
    "updated_at": "2026-12-14T08:00:00+07:00"
  }
}
```

### Error validasi

Status: `422 Unprocessable Content`

```json
{
  "message": "The title field is required.",
  "errors": {
    "title": ["The title field is required."]
  }
}
```

### Error umum

```json
{
  "message": "Unauthorized"
}
```

## Endpoint

### `GET /api/announcements`

Mengambil daftar pengumuman dan SOP untuk halaman publik serta dashboard.

Query parameters:

| Parameter | Tipe | Wajib | Keterangan |
| --- | --- | --- | --- |
| `search` | string | Tidak | Cari pada `title` dan `content` |
| `category` | enum | Tidak | `pengumuman`, `sop`, atau `info_umum` |

Contoh:

```http
GET /api/announcements?search=cuti&category=sop
Accept: application/json
```

Respons sukses:

- `200 OK`
- Body: `{ "data": Announcement[] }`

Respons error:

- `500 Internal Server Error`

## `GET /api/announcements/{slug}`

Mengambil detail pengumuman/SOP berdasarkan slug.

Contoh:

```http
GET /api/announcements/sop-pengajuan-cuti-tahunan-sakit
Accept: application/json
```

Respons:

- `200 OK`
- `404 Not Found`

## `POST /api/login`

Autentikasi admin.

Request:

```json
{
  "email": "admin@officehub.id",
  "password": "admin123"
}
```

Validasi:

- `email`: wajib, format email
- `password`: wajib

Respons sukses `200 OK`:

```json
{
  "token": "1|example-sanctum-token",
  "user": {
    "id": 1,
    "name": "Administrator",
    "email": "admin@officehub.id"
  }
}
```

Respons error:

- `422 Unprocessable Content` untuk validasi/login tidak valid
- `500 Internal Server Error`

Frontend menyimpan `token` dan mengirimnya pada endpoint admin.

## `POST /api/logout`

Menghapus token admin aktif.

Headers:

```http
Authorization: Bearer {token}
Accept: application/json
```

Respons:

- `200 OK`: `{ "message": "Logged out" }`
- `401 Unauthorized`

## `POST /api/announcements`

Membuat pengumuman/SOP baru.

Headers:

```http
Authorization: Bearer {token}
Content-Type: application/json
Accept: application/json
```

Request:

```json
{
  "title": "Aturan Pengajuan Reimbursement",
  "category": "sop",
  "content": "Unggah bukti transaksi maksimal 7 hari.",
  "is_pinned": false
}
```

Validasi:

- `title`: wajib, string, maksimal 255 karakter
- `category`: wajib, enum `pengumuman`, `sop`, `info_umum`
- `content`: wajib, string
- `is_pinned`: boolean

Respons:

- `201 Created`
- `422 Unprocessable Content`
- `401 Unauthorized`

## `PUT /api/announcements/{id}`

Mengubah pengumuman/SOP.

Request:

```json
{
  "title": "Aturan Reimbursement Terbaru",
  "category": "sop",
  "content": "Unggah bukti transaksi maksimal 5 hari.",
  "is_pinned": true
}
```

Respons:

- `200 OK`
- `401 Unauthorized`
- `404 Not Found`
- `422 Unprocessable Content`

## `DELETE /api/announcements/{id}`

Menghapus pengumuman/SOP.

Respons:

- `200 OK`: `{ "message": "Announcement deleted" }`
- `401 Unauthorized`
- `404 Not Found`

## State UI yang Dibutuhkan Frontend

Frontend wajib menangani:

1. Loading saat pencarian/live search dan fetch daftar.
2. Empty state untuk pencarian atau filter tanpa hasil.
3. Error state untuk kegagalan API.
4. Disable submit saat proses create/update/delete berjalan.
5. Konfirmasi sebelum delete.
6. Refresh daftar setelah create, update, toggle pin, dan delete.
7. Redirect admin ke login saat login diperlukan atau token gagal.
8. Pesan `401` menghapus token dan meminta login ulang.
