import { AnnouncementRepositoryImpl } from '../data/repositories/AnnouncementRepositoryImpl';
import { AnnouncementService } from '../data/services/AnnouncementService';
import { OfficeHubAuthService } from '../data/services/OfficeHubAuthService';
import { GetAnnouncementsUseCase } from '../domain/usecases/GetAnnouncementsUseCase';
import { ManageAnnouncementUseCase } from '../domain/usecases/ManageAnnouncementUseCase';

const service = new AnnouncementService();
export const officeHubAuthService = new OfficeHubAuthService();
const repository = new AnnouncementRepositoryImpl(service);

export const getAnnouncementsUseCase = new GetAnnouncementsUseCase(repository);
export const manageAnnouncementUseCase = new ManageAnnouncementUseCase(repository);
