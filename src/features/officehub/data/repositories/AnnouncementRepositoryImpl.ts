import type { Announcement } from '../../domain/entities/Announcement';
import type { AnnouncementRepository } from '../../domain/repositories/AnnouncementRepository.interface';
import type { AnnouncementDTO } from '../dtos/AnnouncementDTO';
import { AnnouncementMapper } from '../mappers/AnnouncementMapper';
import { AnnouncementService } from '../services/AnnouncementService';

export class AnnouncementRepositoryImpl implements AnnouncementRepository {
  constructor(private readonly service: AnnouncementService) {}

  async getAll(): Promise<Announcement[]> {
    const dtos = await this.service.fetchAll();
    return dtos.map(AnnouncementMapper.toEntity);
  }

  async getById(id: number): Promise<Announcement | undefined> {
    const dto = await this.service.fetchById(id);
    return dto ? AnnouncementMapper.toEntity(dto) : undefined;
  }

  async create(input: Omit<Announcement, 'id' | 'slug' | 'updatedAt'>): Promise<Announcement> {
    const dto = {
      title: input.title,
      category: input.category,
      content: input.content,
      is_pinned: input.isPinned,
    };
    return AnnouncementMapper.toEntity(await this.service.create(dto));
  }

  async update(
    id: number,
    input: Partial<Omit<Announcement, 'id' | 'slug' | 'updatedAt'>>,
  ): Promise<Announcement> {
    const dtoInput: Partial<
      Pick<AnnouncementDTO, 'title' | 'category' | 'content' | 'is_pinned'>
    > = {
      ...(input.title !== undefined ? { title: input.title } : {}),
      ...(input.category !== undefined ? { category: input.category } : {}),
      ...(input.content !== undefined ? { content: input.content } : {}),
      ...(input.isPinned !== undefined ? { is_pinned: input.isPinned } : {}),
    };
    return AnnouncementMapper.toEntity(await this.service.update(id, dtoInput));
  }

  async delete(id: number): Promise<void> {
    await this.service.delete(id);
  }
}
