import type { Announcement, AnnouncementCategory } from '../entities/Announcement';
import type { AnnouncementRepository } from '../repositories/AnnouncementRepository.interface';

export interface AnnouncementInput {
  title: string;
  category: AnnouncementCategory;
  content: string;
  isPinned: boolean;
  authorName?: string;
}

export class ManageAnnouncementUseCase {
  constructor(private readonly repository: AnnouncementRepository) {}

  create(input: AnnouncementInput) {
    return this.repository.create({
      title: input.title,
      category: input.category,
      content: input.content,
      isPinned: input.isPinned,
      authorName: input.authorName ?? 'Admin / HR',
    });
  }

  update(id: number, input: AnnouncementInput): Promise<Announcement> {
    return this.repository.update(id, input);
  }

  delete(id: number) {
    return this.repository.delete(id);
  }

  togglePin(id: number, isPinned: boolean) {
    return this.repository.update(id, { isPinned });
  }
}
