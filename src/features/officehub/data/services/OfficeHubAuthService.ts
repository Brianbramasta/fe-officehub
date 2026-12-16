import apiService from '../../../../services/api';

export interface OfficeHubUser {
  id: number;
  name: string;
  email: string;
}

interface LoginResponse {
  token: string;
  user: OfficeHubUser;
}

export class OfficeHubAuthService {
  async login(email: string, password: string): Promise<OfficeHubUser> {
    const response = await apiService.postRaw<LoginResponse>('/login', {
      email,
      password,
    });

    apiService.setToken(response.token);
    return response.user;
  }

  async logout(): Promise<void> {
    try {
      await apiService.postRaw<{ message: string }>('/logout');
    } finally {
      apiService.removeTokens();
    }
  }
}
