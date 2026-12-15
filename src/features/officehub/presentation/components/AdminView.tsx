import type { Announcement } from '../../domain/entities/Announcement';
import { CATEGORY_META } from './CategoryMeta';

interface AdminViewProps {
  items: Announcement[];
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onCreate: () => void;
  onEdit: (item: Announcement) => void;
  onDelete: (item: Announcement) => void;
  onTogglePin: (item: Announcement) => void;
}

export function AdminView({ items, searchQuery, onSearchChange, onCreate, onEdit, onDelete, onTogglePin }: AdminViewProps) {
  const filtered = items.filter((item) => !searchQuery.trim() || item.title.toLowerCase().includes(searchQuery.trim().toLowerCase())).sort((a, b) => (a.isPinned === b.isPinned ? b.id - a.id : a.isPinned ? -1 : 1));
  return (
    <section className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:p-6">
        <div><h1 className="text-xl font-bold text-slate-900">Kelola Pengumuman &amp; SOP</h1><p className="mt-0.5 text-sm text-slate-600">Buat informasi baru, sematkan info prioritas, atau perbarui SOP lama.</p></div>
        <button type="button" onClick={onCreate} className="shrink-0 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700">+ Buat Info Baru</button>
      </div>
      <input value={searchQuery} onChange={(event) => onSearchChange(event.target.value)} placeholder="Filter daftar di dashboard..." className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 sm:max-w-xs" />
      <div className="space-y-3">
        {filtered.map((item) => (
          <div key={item.id} className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:p-5">
            <div className="min-w-0 space-y-1.5"><div className="flex flex-wrap items-center gap-2">{item.isPinned && <span className="rounded-lg border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700">Disematkan</span>}<span className={`rounded-lg px-2 py-0.5 text-xs font-medium ${CATEGORY_META[item.category].badgeClass}`}>{CATEGORY_META[item.category].label}</span><span className="text-xs text-slate-500">Diperbarui {item.updatedAt}</span></div><h3 className="truncate text-base font-bold text-slate-900">{item.title}</h3></div>
            <div className="flex shrink-0 items-center gap-3 border-t border-slate-100 pt-2 sm:border-t-0 sm:pt-0"><button type="button" onClick={() => onTogglePin(item)} className={`rounded-xl border px-3 py-2 text-xs font-medium sm:text-sm ${item.isPinned ? 'border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100' : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'}`}>{item.isPinned ? 'Lepas Pin' : 'Sematkan'}</button><button type="button" onClick={() => onEdit(item)} className="rounded-xl bg-slate-100 px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-slate-200 sm:text-sm">Edit</button><button type="button" onClick={() => onDelete(item)} className="ml-1 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-medium text-rose-700 hover:bg-rose-100 sm:text-sm">Hapus</button></div>
          </div>
        ))}
        {filtered.length === 0 && <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">Tidak ada data pengumuman yang cocok.</div>}
      </div>
    </section>
  );
}
