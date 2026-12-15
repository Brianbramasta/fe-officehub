import { useState } from 'react';
import type { FormEvent } from 'react';
import type { Announcement, AnnouncementCategory } from '../../domain/entities/Announcement';
import { manageAnnouncementUseCase } from '../../di/AnnouncementContainer';
import { useAnnouncements } from '../hooks/useAnnouncements';
import { useOfficeHubStore } from '../store/useOfficeHubStore';
import { OfficeHubHeader } from '../components/OfficeHubHeader';
import { OfficeHubFooter } from '../components/OfficeHubFooter';
import { HomeView } from '../components/HomeView';
import { DetailView } from '../components/DetailView';
import { LoginView } from '../components/LoginView';
import { AdminView } from '../components/AdminView';
import { AnnouncementFormModal } from '../components/AnnouncementFormModal';
import { DeleteConfirmationModal } from '../components/DeleteConfirmationModal';

type View = 'home' | 'detail' | 'login' | 'admin';

export function OfficeHubPage() {
  const { announcements, isLoading, error, refresh } = useAnnouncements();
  const { searchQuery, selectedCategory, setSearchQuery, setSelectedCategory } = useOfficeHubStore();
  const [view, setView] = useState<View>('home');
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [loginError, setLoginError] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [toast, setToast] = useState('');
  const [adminSearch, setAdminSearch] = useState('');
  const [formTitle, setFormTitle] = useState('');
  const [formCategory, setFormCategory] = useState<AnnouncementCategory>('pengumuman');
  const [formContent, setFormContent] = useState('');
  const [formPinned, setFormPinned] = useState(false);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(''), 2600);
  };
  const goHome = () => { setView('home'); setSelectedId(null); };
  const openDetail = (id: number) => { setSelectedId(id); setView('detail'); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const selectedItem = selectedId === null ? undefined : announcements.find((item) => item.id === selectedId);
  const deleteItem = deleteId === null ? undefined : announcements.find((item) => item.id === deleteId);

  const openForm = (item?: Announcement) => {
    setEditingId(item?.id ?? null);
    setFormTitle(item?.title ?? '');
    setFormCategory(item?.category ?? 'pengumuman');
    setFormContent(item?.content ?? '');
    setFormPinned(item?.isPinned ?? false);
    setFormOpen(true);
  };

  const saveAnnouncement = async (event: FormEvent) => {
    event.preventDefault();
    if (!formTitle.trim() || !formContent.trim()) return;
    const input = { title: formTitle.trim(), category: formCategory, content: formContent.trim(), isPinned: formPinned };
    if (editingId === null) {
      await manageAnnouncementUseCase.create(input);
      showToast('Informasi baru berhasil diterbitkan');
    } else {
      await manageAnnouncementUseCase.update(editingId, input);
      showToast('Perubahan berhasil disimpan');
    }
    setFormOpen(false);
    await refresh();
  };

  const confirmDelete = async () => {
    if (deleteId === null) return;
    await manageAnnouncementUseCase.delete(deleteId);
    setDeleteId(null);
    showToast('Informasi berhasil dihapus');
    await refresh();
  };

  const togglePin = async (item: Announcement) => {
    await manageAnnouncementUseCase.togglePin(item.id, !item.isPinned);
    showToast('Status sematan diperbarui');
    await refresh();
  };

  const handleLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (data.get('email') === 'admin@officehub.id' && data.get('password') === 'admin123') {
      setIsAdminLoggedIn(true);
      setLoginError(false);
      setView('admin');
      showToast('Berhasil masuk sebagai Admin');
    } else {
      setLoginError(true);
    }
  };

  const handleLogout = () => {
    setIsAdminLoggedIn(false);
    setView('home');
    showToast('Anda telah keluar dari mode Admin');
  };

  const copyContent = async (item: Announcement) => {
    try {
      await navigator.clipboard.writeText(`${item.title}\n\n${item.content}`);
      showToast('Isi informasi disalin ke clipboard');
    } catch {
      showToast('Clipboard tidak tersedia');
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 antialiased">
      <OfficeHubHeader isAdminLoggedIn={isAdminLoggedIn} isAdminView={view === 'admin'} onHome={goHome} onLogin={() => setView('login')} onToggleAdminView={() => setView(view === 'admin' ? 'home' : 'admin')} onLogout={handleLogout} />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {view === 'home' && (
          <HomeView announcements={announcements} searchQuery={searchQuery} selectedCategory={selectedCategory} isLoading={isLoading} error={error} onSearchChange={setSearchQuery} onCategoryChange={setSelectedCategory} onResetFilters={() => { setSearchQuery(''); setSelectedCategory('semua'); }} onOpenDetail={openDetail} />
        )}
        {view === 'detail' && selectedItem && (
          <DetailView item={selectedItem} isAdminLoggedIn={isAdminLoggedIn} onBack={goHome} onCopy={() => void copyContent(selectedItem)} onEdit={() => openForm(selectedItem)} />
        )}
        {view === 'login' && <LoginView loginError={loginError} onLogin={handleLogin} onCancel={goHome} />}
        {view === 'admin' && isAdminLoggedIn && (
          <AdminView items={announcements} searchQuery={adminSearch} onSearchChange={setAdminSearch} onCreate={() => openForm()} onEdit={openForm} onDelete={(item) => setDeleteId(item.id)} onTogglePin={(item) => void togglePin(item)} />
        )}
      </main>
      <OfficeHubFooter />
      {formOpen && <AnnouncementFormModal isEditing={editingId !== null} title={formTitle} category={formCategory} content={formContent} isPinned={formPinned} onTitleChange={setFormTitle} onCategoryChange={setFormCategory} onContentChange={setFormContent} onPinnedChange={setFormPinned} onClose={() => setFormOpen(false)} onSubmit={(event) => void saveAnnouncement(event)} />}
      {deleteId !== null && deleteItem && <DeleteConfirmationModal title={deleteItem.title} onClose={() => setDeleteId(null)} onConfirm={() => void confirmDelete()} />}
      {toast && <div className="fixed bottom-5 right-5 z-50 rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-lg">{toast}</div>}
    </div>
  );
}
