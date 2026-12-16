import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import type { Announcement, AnnouncementCategory } from '../../domain/entities/Announcement';
import {
  manageAnnouncementUseCase,
  officeHubAuthService,
} from '../../di/AnnouncementContainer';
import { useAnnouncements } from './useAnnouncements';
import { useOfficeHubStore } from '../store/useOfficeHubStore';

export type OfficeHubView = 'home' | 'detail' | 'login' | 'admin';

export function useOfficeHubController() {
  const location = useLocation();
  const navigate = useNavigate();
  const announcementsQuery = useAnnouncements();
  const officeHubStore = useOfficeHubStore();
  const [view, setView] = useState<OfficeHubView>('home');
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(
    () => Boolean(localStorage.getItem('access_token')),
  );
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [toast, setToast] = useState('');
  const [adminSearch, setAdminSearch] = useState('');
  const [formTitle, setFormTitle] = useState('');
  const [formCategory, setFormCategory] =
    useState<AnnouncementCategory>('pengumuman');
  const [formContent, setFormContent] = useState('');
  const [formPinned, setFormPinned] = useState(false);

  useEffect(() => {
    const path = location.pathname;
    if (path.includes('/detail/')) {
      const id = Number(path.split('/detail/')[1]);
      setSelectedId(Number.isFinite(id) ? id : null);
      setView('detail');
    } else if (path.endsWith('/login')) {
      setView('login');
    } else if (path.endsWith('/admin')) {
      if (isAdminLoggedIn) {
        setView('admin');
      } else {
        navigate('/officehub/login', { replace: true });
      }
    } else {
      setView('home');
      const category = path.endsWith('/pengumuman')
        ? 'pengumuman'
        : path.endsWith('/sop')
          ? 'sop'
          : path.endsWith('/info-umum')
            ? 'info_umum'
            : 'semua';
      officeHubStore.setSelectedCategory(category);
    }
  }, [location.pathname, isAdminLoggedIn, navigate]);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(''), 2600);
  };

  const goHome = () => {
    setView('home');
    setSelectedId(null);
    navigate('/officehub');
  };

  const openDetail = (id: number) => {
    setSelectedId(id);
    setView('detail');
    navigate(`/officehub/detail/${id}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openLogin = () => navigate('/officehub/login');

  const changeCategory = (
    category: 'semua' | AnnouncementCategory,
  ) => {
    officeHubStore.setSelectedCategory(category);
    if (category === 'semua') {
      navigate('/officehub');
    } else if (category === 'pengumuman') {
      navigate('/officehub/pengumuman');
    } else if (category === 'sop') {
      navigate('/officehub/sop');
    } else {
      navigate('/officehub/info-umum');
    }
  };

  const openForm = (item?: Announcement) => {
    setEditingId(item?.id ?? null);
    setFormTitle(item?.title ?? '');
    setFormCategory(item?.category ?? 'pengumuman');
    setFormContent(item?.content ?? '');
    setFormPinned(item?.isPinned ?? false);
    setFormOpen(true);
  };

  const openDelete = (id: number) => setDeleteId(id);
  const closeDelete = () => setDeleteId(null);

  const closeForm = () => setFormOpen(false);

  const saveAnnouncement = async (event: FormEvent) => {
    event.preventDefault();
    if (!formTitle.trim() || !formContent.trim()) return;

    const input = {
      title: formTitle.trim(),
      category: formCategory,
      content: formContent.trim(),
      isPinned: formPinned,
    };

    if (editingId === null) {
      await manageAnnouncementUseCase.create(input);
      showToast('Informasi baru berhasil diterbitkan');
    } else {
      await manageAnnouncementUseCase.update(editingId, input);
      showToast('Perubahan berhasil disimpan');
    }

    closeForm();
    await announcementsQuery.refresh();
  };

  const confirmDelete = async () => {
    if (deleteId === null) return;
    await manageAnnouncementUseCase.delete(deleteId);
    setDeleteId(null);
    showToast('Informasi berhasil dihapus');
    await announcementsQuery.refresh();
  };

  const togglePin = async (item: Announcement) => {
    await manageAnnouncementUseCase.togglePin(item.id, !item.isPinned);
    showToast('Status sematan diperbarui');
    await announcementsQuery.refresh();
  };

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setIsLoggingIn(true);
    setLoginError(null);

    try {
      await officeHubAuthService.login(
        String(data.get('email') ?? ''),
        String(data.get('password') ?? ''),
      );
      setIsAdminLoggedIn(true);
      setView('admin');
      navigate('/officehub/admin');
      showToast('Berhasil masuk sebagai Admin');
    } catch (error) {
      const apiError = error as {
        meta?: { status?: number; message?: string };
      };
      setLoginError(
        apiError.meta?.status === 422
          ? 'Email atau kata sandi tidak sesuai. Silakan periksa kembali.'
          : apiError.meta?.message ??
              'Login gagal. Periksa koneksi dan coba lagi.',
      );
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    let logoutFailed = false;
    try {
      await officeHubAuthService.logout();
    } catch {
      logoutFailed = true;
    }
    setIsAdminLoggedIn(false);
    setView('home');
    navigate('/officehub');
    showToast(
      logoutFailed
        ? 'Token lokal dihapus, tetapi server gagal dihubungi saat logout'
        : 'Anda telah keluar dari mode Admin',
    );
  };

  const toggleAdminView = () => {
    if (view === 'admin') {
      navigate('/officehub');
    } else {
      navigate(isAdminLoggedIn ? '/officehub/admin' : '/officehub/login');
    }
  };

  const copyContent = async (item: Announcement) => {
    try {
      await navigator.clipboard.writeText(`${item.title}\n\n${item.content}`);
      showToast('Isi informasi disalin ke clipboard');
    } catch {
      showToast('Clipboard tidak tersedia');
    }
  };

  const resetFilters = () => {
    officeHubStore.setSearchQuery('');
    officeHubStore.setSelectedCategory('semua');
    navigate('/officehub');
  };

  const selectedItem =
    selectedId === null
      ? undefined
      : announcementsQuery.announcements.find(
          (item) => item.id === selectedId,
        );
  const deleteItem =
    deleteId === null
      ? undefined
      : announcementsQuery.announcements.find((item) => item.id === deleteId);

  return {
    ...announcementsQuery,
    searchQuery: officeHubStore.searchQuery,
    selectedCategory: officeHubStore.selectedCategory,
    setSearchQuery: officeHubStore.setSearchQuery,
    setSelectedCategory: changeCategory,
    view,
    isAdminLoggedIn,
    loginError,
    isLoggingIn,
    formOpen,
    editingId,
    deleteId,
    setDeleteId,
    toast,
    adminSearch,
    setAdminSearch,
    formTitle,
    setFormTitle,
    formCategory,
    setFormCategory,
    formContent,
    setFormContent,
    formPinned,
    setFormPinned,
    selectedItem,
    deleteItem,
    goHome,
    openDetail,
    openLogin,
    openForm,
    openDelete,
    closeDelete,
    closeForm,
    saveAnnouncement,
    confirmDelete,
    togglePin,
    handleLogin,
    handleLogout,
    toggleAdminView,
    copyContent,
    resetFilters,
  };
}
