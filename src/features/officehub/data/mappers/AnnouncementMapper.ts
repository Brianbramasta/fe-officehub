import type { Announcement } from '../../domain/entities/Announcement';
import type { AnnouncementDTO } from '../dtos/AnnouncementDTO';

export class AnnouncementMapper {
  static toEntity(dto: AnnouncementDTO): Announcement {
    return {
      id: dto.id,
      authorName: dto.author_name,
      title: dto.title,
      slug: dto.slug,
      category: dto.category,
      content: dto.content,
      isPinned: dto.is_pinned,
      updatedAt: dto.updated_at,
    };
  }
}
