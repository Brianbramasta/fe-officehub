import type { Announcement, AnnouncementCategory } from '../../domain/entities/Announcement';
import { CATEGORY_META } from './CategoryMeta';

interface HomeViewProps {
  announcements: Announcement[];
  searchQuery: string;
  selectedCategory: 'semua' | AnnouncementCategory;
  isLoading: boolean;
  error: string | null;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: 'semua' | AnnouncementCategory) => void;
  onResetFilters: () => void;
  onOpenDetail: (id: number) => void;
}

export function HomeView({
  announcements,
  searchQuery,
  selectedCategory,
  isLoading,
  error,
  onSearchChange,
  onCategoryChange,
  onResetFilters,
  onOpenDetail,
}: HomeViewProps) {
  const keyword = searchQuery.trim().toLowerCase();
  const filtered = announcements
    .filter((item) =>
      (selectedCategory === 'semua' || item.category === selectedCategory) &&
      (!keyword || item.title.toLowerCase().includes(keyword) || item.content.toLowerCase().includes(keyword)),
    )
    .sort((a, b) => (a.isPinned !== b.isPinned ? (a.isPinned ? -1 : 1) : b.id - a.id));

  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">Cari informasi kantor &amp; SOP lebih cepat</h1>
        <p className="mt-1 text-sm text-slate-600 sm:text-base">Ketik kata kunci seperti <button type="button" onClick={() => onSearchChange('Wi-Fi')} className="font-medium text-indigo-600 hover:underline">Wi-Fi</button>, <button type="button" onClick={() => onSearchChange('Cuti')} className="font-medium text-indigo-600 hover:underline">Cuti</button>, atau <button type="button" onClick={() => onSearchChange('Reimbursement')} className="font-medium text-indigo-600 hover:underline">Reimbursement</button>.</p>
        <div className="relative mt-4">
          <span className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-slate-400">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 103.5 10.5a7.5 7.5 0 0013.15 6.15z" /></svg>
          </span>
          <input value={searchQuery} onChange={(event) => onSearchChange(event.target.value)} placeholder="Ketik kata kunci judul atau isi informasi..." className="w-full rounded-xl border border-slate-300 bg-slate-50 py-3.5 pl-11 pr-20 text-base text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 sm:py-4" />
          {searchQuery && <button type="button" onClick={() => onSearchChange('')} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg bg-slate-200/80 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-300">Hapus</button>}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2" role="tablist">
          {([['semua', 'Semua'], ['pengumuman', 'Pengumuman'], ['sop', 'SOP Kerja'], ['info_umum', 'Info Umum']] as const).map(([category, label]) => (
            <button key={category} type="button" onClick={() => onCategoryChange(category)} className={`rounded-xl px-3.5 py-2 text-sm transition ${selectedCategory === category ? 'bg-slate-900 font-semibold text-white' : 'bg-slate-100 font-medium text-slate-700 hover:bg-slate-200/80'}`}>{label}</button>
          ))}
        </div>
      </div>
      <div className="px-1 text-sm text-slate-600">{isLoading ? 'Memuat informasi...' : `Menampilkan ${filtered.length} informasi`}</div>
      {error && <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">{error}</div>}
      {isLoading ? (
        <div className="space-y-3">{[0, 1].map((item) => <div key={item} className="animate-pulse rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"><div className="h-5 w-32 rounded-md bg-slate-200" /><div className="mt-3 h-6 w-3/4 rounded-md bg-slate-200" /><div className="mt-3 h-4 w-full rounded-md bg-slate-100" /></div>)}</div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center sm:p-12"><h2 className="text-lg font-semibold text-slate-900">Info tidak ditemukan</h2><p className="mx-auto mt-1 max-w-md text-sm text-slate-600">Coba gunakan kata kunci yang lebih singkat atau ganti filter kategori di atas.</p><button type="button" onClick={onResetFilters} className="mt-5 rounded-xl bg-indigo-50 px-4 py-2.5 text-sm font-medium text-indigo-700 hover:bg-indigo-100">Tampilkan Semua Informasi</button></div>
      ) : (
        <div className="space-y-3.5">
          {filtered.map((item) => (
            <article key={item.id} role="button" tabIndex={0} onClick={() => onOpenDetail(item.id)} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') onOpenDetail(item.id); }} className={`group cursor-pointer rounded-2xl border bg-white p-5 shadow-sm transition hover:shadow sm:p-6 ${item.isPinned ? 'border-indigo-200 ring-1 ring-indigo-100 hover:border-indigo-300' : 'border-slate-200 hover:border-indigo-300'}`}>
              <div className="mb-2.5 flex flex-wrap items-center gap-2">{item.isPinned && <span className="rounded-lg border border-indigo-200/80 bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">★ Disematkan</span>}<span className={`rounded-lg px-2.5 py-0.5 text-xs font-medium ${CATEGORY_META[item.category].badgeClass}`}>{CATEGORY_META[item.category].label}</span><span className="ml-auto text-xs text-slate-500">Diperbarui {item.updatedAt}</span></div>
              <h2 className="text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-indigo-700 sm:text-xl">{item.title}</h2>
              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600 sm:text-base">{item.content.replace(/\n+/g, ' ')}</p>
              <div className="mt-3.5 text-xs font-semibold text-indigo-600 group-hover:text-indigo-700 sm:text-sm">Baca selengkapnya →</div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
