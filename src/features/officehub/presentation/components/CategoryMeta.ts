import type { AnnouncementCategory } from '../../domain/entities/Announcement';

export const CATEGORY_META: Record<AnnouncementCategory, { label: string; badgeClass: string }> = {
  pengumuman: { label: 'Pengumuman', badgeClass: 'border border-amber-200/80 bg-amber-50 text-amber-800' },
  sop: { label: 'SOP Kerja', badgeClass: 'border border-sky-200/80 bg-sky-50 text-sky-800' },
  info_umum: { label: 'Info Umum', badgeClass: 'border border-emerald-200/80 bg-emerald-50 text-emerald-800' },
};
