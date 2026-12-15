interface OfficeHubHeaderProps {
  isAdminLoggedIn: boolean;
  isAdminView: boolean;
  onHome: () => void;
  onLogin: () => void;
  onToggleAdminView: () => void;
  onLogout: () => void;
}

export function OfficeHubHeader({
  isAdminLoggedIn,
  isAdminView,
  onHome,
  onLogin,
  onToggleAdminView,
  onLogout,
}: OfficeHubHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-4xl items-center justify-between gap-4 px-4 sm:px-6">
        <button type="button" onClick={onHome} className="group flex items-center gap-2.5 text-left">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-base font-bold text-white shadow-sm transition-colors group-hover:bg-indigo-700">OH</span>
          <span>
            <span className="block text-lg font-bold leading-none tracking-tight text-slate-900">OfficeHub</span>
            <span className="hidden text-xs text-slate-500 sm:inline">Papan Pengumuman &amp; SOP</span>
          </span>
        </button>
        <div className="flex items-center gap-2 sm:gap-3">
          {!isAdminLoggedIn ? (
            <button type="button" onClick={onLogin} className="rounded-xl bg-slate-100 px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-200">Login Admin</button>
          ) : (
            <>
              <button type="button" onClick={onToggleAdminView} className={`rounded-xl px-3.5 py-2 text-sm font-medium transition ${isAdminView ? 'bg-slate-100 text-slate-700 hover:bg-slate-200' : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'}`}>
                {isAdminView ? 'Lihat Halaman Publik' : 'Dashboard Admin'}
              </button>
              <button type="button" onClick={onLogout} className="rounded-xl px-3 py-2 text-sm font-medium text-rose-700 transition hover:bg-rose-50">Keluar</button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
