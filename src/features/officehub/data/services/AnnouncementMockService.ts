import type { AnnouncementDTO } from '../dtos/AnnouncementDTO';

const INITIAL_ANNOUNCEMENTS: AnnouncementDTO[] = [
  {
    id: 1,
    author_name: 'HR & General Affairs',
    title: 'Password Wi-Fi Kantor & Ruang Meeting Terbaru (2026)',
    slug: 'password-wifi-kantor-ruang-meeting',
    category: 'info_umum',
    is_pinned: true,
    updated_at: '14 Des 2026',
    content: 'Berikut adalah akses jaringan Wi-Fi resmi kantor yang berlaku mulai bulan ini:\n\nArea Kerja Utama (Lantai 1 & 2)\nNama SSID: OfficeHub_Staff_5G\nPassword: KerjaNyaman#2026\n\nRuang Meeting & Tamu\nNama SSID: OfficeHub_Guest\nPassword: TamuKantor88\n\nCatatan Keamanan:\n- Dilarang membagikan password Wi-Fi Staff kepada pihak eksternal.\n- Jika koneksi melambat atau perangkat gagal terhubung, hubungi tim IT Support.',
  },
  {
    id: 2,
    author_name: 'HR & General Affairs',
    title: 'SOP Pengajuan Cuti Tahunan, Cuti Sakit, dan Izin Mendadak',
    slug: 'sop-pengajuan-cuti-tahunan-sakit',
    category: 'sop',
    is_pinned: true,
    updated_at: '10 Des 2026',
    content: 'Agar operasional tim tetap berjalan lancar, seluruh karyawan wajib mengikuti alur pengajuan cuti berikut:\n\n1. Cuti Tahunan\nWajib diajukan minimal H-5 hari kerja sebelum tanggal cuti dan mendapat persetujuan Team Lead serta HR.\n\n2. Cuti Sakit\nInformasikan kepada atasan maksimal pukul 09.00 WIB pada hari kerja. Lampirkan surat dokter jika lebih dari satu hari.\n\n3. Keadaan Darurat\nSegera hubungi Team Lead dan lengkapi administrasi setelah kondisi memungkinkan.',
  },
  {
    id: 3,
    author_name: 'Finance & Accounting',
    title: 'SOP Klaim Reimbursement Transportasi & Konsumsi Dinas',
    slug: 'sop-klaim-reimbursement-transportasi',
    category: 'sop',
    is_pinned: false,
    updated_at: '05 Des 2026',
    content: 'Prosedur pengajuan penggantian biaya operasional:\n\n1. Unggah bukti transaksi maksimal 7 hari kalender setelah transaksi.\n2. Struk atau invoice harus jelas dan mencantumkan merchant, tanggal, rincian, serta total.\n3. Finance memverifikasi pengajuan setiap hari Rabu dan dana ditransfer setiap Jumat.',
  },
  {
    id: 4,
    author_name: 'HR & General Affairs',
    title: 'Jadwal Libur Nasional & Cuti Bersama Akhir Tahun',
    slug: 'jadwal-libur-nasional-cuti-bersama',
    category: 'pengumuman',
    is_pinned: false,
    updated_at: '01 Des 2026',
    content: 'Berikut jadwal libur operasional kantor:\n\n- Kamis, 24 Desember 2026: Cuti Bersama\n- Jumat, 25 Desember 2026: Libur Nasional Hari Raya Natal\n- Kamis, 31 Desember 2026: Operasional Half-Day\n- Jumat, 1 Januari 2027: Libur Tahun Baru Masehi',
  },
  {
    id: 5,
    author_name: 'General Affairs',
    title: 'Tata Tertib Pemesanan Ruang Meeting & Pantry Bersama',
    slug: 'tata-tertib-ruang-meeting-pantry',
    category: 'info_umum',
    is_pinned: false,
    updated_at: '24 Nov 2026',
    content: 'Demi kenyamanan bersama:\n\n1. Pesan ruang meeting melalui kalender bersama minimal 1 jam sebelum digunakan.\n2. Kembalikan kursi, matikan proyektor/AC, dan hapus papan tulis setelah selesai.\n3. Cuci peralatan makan pribadi dan beri label pada makanan yang disimpan di kulkas.',
  },
];

export class AnnouncementMockService {
  private announcements = INITIAL_ANNOUNCEMENTS.map((item) => ({ ...item }));

  async fetchAll(): Promise<AnnouncementDTO[]> {
    await Promise.resolve();
    return this.announcements.map((item) => ({ ...item }));
  }

  async fetchById(id: number): Promise<AnnouncementDTO | undefined> {
    await Promise.resolve();
    const item = this.announcements.find((announcement) => announcement.id === id);
    return item ? { ...item } : undefined;
  }

  async create(dto: AnnouncementDTO): Promise<AnnouncementDTO> {
    await Promise.resolve();
    this.announcements.unshift({ ...dto });
    return { ...dto };
  }

  async update(id: number, dto: Partial<AnnouncementDTO>): Promise<AnnouncementDTO> {
    await Promise.resolve();
    const index = this.announcements.findIndex((announcement) => announcement.id === id);
    if (index < 0) throw new Error('Informasi tidak ditemukan');
    this.announcements[index] = { ...this.announcements[index], ...dto };
    return { ...this.announcements[index] };
  }

  async delete(id: number): Promise<void> {
    await Promise.resolve();
    this.announcements = this.announcements.filter((announcement) => announcement.id !== id);
  }
}
