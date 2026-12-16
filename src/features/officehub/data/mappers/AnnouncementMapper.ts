import type { Announcement } from '../../domain/entities/Announcement';
import type { AnnouncementDTO } from '../dtos/AnnouncementDTO';

export class AnnouncementMapper {
  static toEntity(dto: AnnouncementDTO): Announcement {
    const updatedAt = new Date(dto.updated_at);

    return {
      id: dto.id,
      authorName: dto.author_name,
      title: dto.title,
      slug: dto.slug,
      category: dto.category,
      content: dto.content,
      isPinned: dto.is_pinned,
      updatedAt: Number.isNaN(updatedAt.getTime())
        ? dto.updated_at
        : new Intl.DateTimeFormat('id-ID', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          }).format(updatedAt),
    };
  }
}
