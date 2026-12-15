import type { Announcement } from '../entities/Announcement';

export interface AnnouncementRepository {
  getAll(): Promise<Announcement[]>;
  getById(id: number): Promise<Announcement | undefined>;
  create(input: Omit<Announcement, 'id' | 'slug' | 'updatedAt'>): Promise<Announcement>;
  update(id: number, input: Partial<Omit<Announcement, 'id' | 'slug' | 'updatedAt'>>): Promise<Announcement>;
  delete(id: number): Promise<void>;
}
