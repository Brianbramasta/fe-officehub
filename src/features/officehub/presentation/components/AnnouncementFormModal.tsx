import type { FormEvent } from 'react';
import type { AnnouncementCategory } from '../../domain/entities/Announcement';

interface AnnouncementFormModalProps {
  isEditing: boolean;
  title: string;
  category: AnnouncementCategory;
  content: string;
  isPinned: boolean;
  onTitleChange: (value: string) => void;
  onCategoryChange: (value: AnnouncementCategory) => void;
  onContentChange: (value: string) => void;
  onPinnedChange: (value: boolean) => void;
  onClose: () => void;
  onSubmit: (event: FormEvent) => void;
}

export function AnnouncementFormModal({ isEditing, title, category, content, isPinned, onTitleChange, onCategoryChange, onContentChange, onPinnedChange, onClose, onSubmit }: AnnouncementFormModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm" role="dialog" aria-modal="true">
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4"><h2 className="text-lg font-bold text-slate-900">{isEditing ? 'Edit Pengumuman / SOP' : 'Buat Pengumuman / SOP Baru'}</h2><button type="button" onClick={onClose} className="rounded-lg p-1.5 text-slate-400 hover:text-slate-700" aria-label="Tutup">✕</button></div>
        <form onSubmit={onSubmit} className="mt-4 space-y-4">
          <div><label className="mb-1.5 block text-sm font-medium text-slate-800">Judul Informasi</label><input value={title} onChange={(event) => onTitleChange(event.target.value)} required placeholder="Contoh: Password Wi-Fi Lantai 2" className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base focus:outline-none focus:ring-2 focus:ring-indigo-500" /></div>
          <div><label className="mb-1.5 block text-sm font-medium text-slate-800">Kategori</label><select value={category} onChange={(event) => onCategoryChange(event.target.value as AnnouncementCategory)} className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base focus:outline-none focus:ring-2 focus:ring-indigo-500"><option value="pengumuman">Pengumuman</option><option value="sop">SOP Kerja</option><option value="info_umum">Info Umum</option></select></div>
          <div><label className="mb-1.5 block text-sm font-medium text-slate-800">Isi Lengkap Pengumuman / SOP</label><textarea value={content} onChange={(event) => onContentChange(event.target.value)} required rows={6} placeholder="Tulis rincian informasi atau langkah-langkah SOP..." className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-500" /></div>
          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5"><input type="checkbox" checked={isPinned} onChange={(event) => onPinnedChange(event.target.checked)} className="mt-0.5 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" /><span><span className="block text-sm font-medium text-slate-900">Sematkan di posisi paling atas (Pin)</span><span className="text-xs text-slate-500">Gunakan untuk info krusial seperti Wi-Fi kantor atau kebijakan mendesak.</span></span></label>
          <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-3"><button type="button" onClick={onClose} className="rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-200">Batal</button><button type="submit" className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700">Simpan Informasi</button></div>
        </form>
      </div>
    </div>
  );
}
