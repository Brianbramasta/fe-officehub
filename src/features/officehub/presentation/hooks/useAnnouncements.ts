import { useEffect, useState } from 'react';
import type { Announcement } from '../../domain/entities/Announcement';
import { getAnnouncementsUseCase } from '../../di/AnnouncementContainer';

export function useAnnouncements() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = async () => {
    setIsLoading(true);
    setError(null);
    try {
      setAnnouncements(await getAnnouncementsUseCase.execute());
    } catch {
      setError('Informasi tidak dapat dimuat.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void refresh();
  }, []);

  return { announcements, isLoading, error, refresh };
}
