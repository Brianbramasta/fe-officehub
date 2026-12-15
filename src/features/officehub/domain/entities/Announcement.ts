export type AnnouncementCategory = 'pengumuman' | 'sop' | 'info_umum';

export interface Announcement {
  id: number;
  authorName: string;
  title: string;
  slug: string;
  category: AnnouncementCategory;
  content: string;
  isPinned: boolean;
  updatedAt: string;
}
