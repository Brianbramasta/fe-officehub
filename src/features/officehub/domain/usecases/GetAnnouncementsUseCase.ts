import type { AnnouncementRepository } from '../repositories/AnnouncementRepository.interface';

export class GetAnnouncementsUseCase {
  constructor(private readonly repository: AnnouncementRepository) {}

  execute() {
    return this.repository.getAll();
  }
}
