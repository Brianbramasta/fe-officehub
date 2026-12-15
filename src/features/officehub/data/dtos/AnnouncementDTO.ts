export interface AnnouncementDTO {
  id: number;
  author_name: string;
  title: string;
  slug: string;
  category: 'pengumuman' | 'sop' | 'info_umum';
  content: string;
  is_pinned: boolean;
  updated_at: string;
}
