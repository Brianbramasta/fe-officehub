import type { Announcement } from '../../domain/entities/Announcement';
import { CATEGORY_META } from './CategoryMeta';

interface DetailViewProps {
  item: Announcement;
  isAdminLoggedIn: boolean;
  onBack: () => void;
  onCopy: () => void;
  onEdit: () => void;
}

export function DetailView({ item, isAdminLoggedIn, onBack, onCopy, onEdit }: DetailViewProps) {
  return (
    <section>
      <button type="button" onClick={onBack} className="mb-4 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-600 shadow-sm transition hover:text-slate-900">← Kembali ke Daftar</button>
      <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 pb-4">
          {item.isPinned && <span className="rounded-lg border border-indigo-200/80 bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">Disematkan</span>}
          <span className={`rounded-lg px-2.5 py-0.5 text-xs font-medium ${CATEGORY_META[item.category].badgeClass}`}>{CATEGORY_META[item.category].label}</span>
          <span className="text-xs text-slate-500 sm:text-sm">• Oleh {item.authorName} • Diperbarui {item.updatedAt}</span>
        </div>
        <h1 className="mt-5 text-2xl font-bold leading-tight text-slate-900 sm:text-3xl">{item.title}</h1>
        <div className="mt-6 whitespace-pre-line rounded-xl border border-slate-200/80 bg-slate-50/70 p-5 text-base leading-relaxed text-slate-800 sm:p-6">{item.content}</div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
          <button type="button" onClick={onCopy} className="rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-200">Salin Teks Informasi</button>
          {isAdminLoggedIn && <button type="button" onClick={onEdit} className="rounded-xl bg-indigo-50 px-4 py-2.5 text-sm font-semibold text-indigo-700 hover:bg-indigo-100">Edit Informasi Ini</button>}
        </div>
      </article>
    </section>
  );
}
