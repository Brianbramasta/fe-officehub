import { create } from 'zustand';
import type { AnnouncementCategory } from '../../domain/entities/Announcement';

interface OfficeHubState {
  searchQuery: string;
  selectedCategory: 'semua' | AnnouncementCategory;
  setSearchQuery: (value: string) => void;
  setSelectedCategory: (value: 'semua' | AnnouncementCategory) => void;
}

export const useOfficeHubStore = create<OfficeHubState>((set) => ({
  searchQuery: '',
  selectedCategory: 'semua',
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setSelectedCategory: (selectedCategory) => set({ selectedCategory }),
}));
