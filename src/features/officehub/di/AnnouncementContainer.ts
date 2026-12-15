import { AnnouncementRepositoryImpl } from '../data/repositories/AnnouncementRepositoryImpl';
import { AnnouncementMockService } from '../data/services/AnnouncementMockService';
import { GetAnnouncementsUseCase } from '../domain/usecases/GetAnnouncementsUseCase';
import { ManageAnnouncementUseCase } from '../domain/usecases/ManageAnnouncementUseCase';

const service = new AnnouncementMockService();
const repository = new AnnouncementRepositoryImpl(service);

export const getAnnouncementsUseCase = new GetAnnouncementsUseCase(repository);
export const manageAnnouncementUseCase = new ManageAnnouncementUseCase(repository);
