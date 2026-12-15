## 6. Use Case Diagram

```mermaid
flowchart LR
    %% Definisi Aktor
    Karyawan(["👤 Karyawan\n(Public Reader)"])
    Admin(["🛡️ Admin / HR\n(Content Manager)"])

    %% Batas Sistem
    subgraph System ["Sistem OfficeHub (Papan Pengumuman & SOP)"]
        direction TB
        UC1([Melihat Daftar Pengumuman & SOP])
        UC2([Mencari Info / Live Search])
        UC3([Filter Berdasarkan Kategori])
        UC4([Membaca Detail Konten])
        
        UC5([Login Admin])
        UC6([Membuat Pengumuman / SOP])
        UC7([Mengedit Pengumuman / SOP])
        UC8([Menghapus Pengumuman / SOP])
        UC9([Sematkan / Pin Pengumuman])
        UC10([Logout])
    end

    %% Relasi Karyawan (Tanpa Login)
    Karyawan --> UC1
    Karyawan --> UC2
    Karyawan --> UC3
    Karyawan --> UC4

    %% Relasi Admin (Wajib Login)
    Admin --> UC5
    Admin --> UC6
    Admin --> UC7
    Admin --> UC8
    Admin --> UC9
    Admin --> UC10

    %% Relasi Include (Syarat Autentikasi)
    UC6 -.->|<<include>>| UC5
    UC7 -.->|<<include>>| UC5
    UC8 -.->|<<include>>| UC5
    UC9 -.->|<<include>>| UC5
```
