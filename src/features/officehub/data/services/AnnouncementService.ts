import apiService from '../../../../services/api';
import type { AnnouncementDTO } from '../dtos/AnnouncementDTO';

type CreateAnnouncementInput = Pick<
  AnnouncementDTO,
  'title' | 'category' | 'content' | 'is_pinned'
>;
type UpdateAnnouncementInput = Partial<CreateAnnouncementInput>;

export class AnnouncementService {
  async fetchAll(): Promise<AnnouncementDTO[]> {
    const response = await apiService.get<AnnouncementDTO[]>('/announcements');
    const announcements = response.data;

    return announcements.sort((first, second) => {
      if (first.is_pinned !== second.is_pinned) {
        return first.is_pinned ? -1 : 1;
      }

      return Date.parse(second.updated_at) - Date.parse(first.updated_at);
    });
  }

  async fetchById(id: number): Promise<AnnouncementDTO | undefined> {
    const announcements = await this.fetchAll();
    return announcements.find((announcement) => announcement.id === id);
  }

  async create(input: CreateAnnouncementInput): Promise<AnnouncementDTO> {
    const response = await apiService.post<AnnouncementDTO>(
      '/announcements',
      input,
    );
    return response.data;
  }

  async update(
    id: number,
    input: UpdateAnnouncementInput,
  ): Promise<AnnouncementDTO> {
    const response = await apiService.put<AnnouncementDTO>(
      `/announcements/${id}`,
      input,
    );
    return response.data;
  }

  async delete(id: number): Promise<void> {
    await apiService.delete<{ message: string }>(`/announcements/${id}`);
  }
}
