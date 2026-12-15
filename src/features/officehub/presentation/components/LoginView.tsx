import type { FormEvent } from 'react';

interface LoginViewProps {
  loginError: boolean;
  onLogin: (event: FormEvent<HTMLFormElement>) => void;
  onCancel: () => void;
}

export function LoginView({ loginError, onLogin, onCancel }: LoginViewProps) {
  return (
    <section className="mx-auto max-w-md pt-4 sm:pt-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <span className="inline-block rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-700">Akses Pengelola</span>
        <h1 className="mt-2 text-xl font-bold text-slate-900 sm:text-2xl">Masuk sebagai Admin / HR</h1>
        <p className="mt-1 text-sm text-slate-600">Kelola pengumuman, perbarui SOP, atau sematkan info penting untuk karyawan.</p>
        {loginError && <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-800">Email atau kata sandi tidak sesuai. Silakan periksa kembali.</div>}
        <form onSubmit={onLogin} className="mt-6 space-y-4">
          <div><label className="mb-1.5 block text-sm font-medium text-slate-800">Email Kantor</label><input name="email" type="email" required defaultValue="admin@officehub.id" className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500" /></div>
          <div><label className="mb-1.5 block text-sm font-medium text-slate-800">Kata Sandi</label><input name="password" type="password" required defaultValue="admin123" className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500" /></div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600">Akun demo: <strong>admin@officehub.id</strong> / <strong>admin123</strong></div>
          <div className="flex items-center gap-3 pt-2"><button type="button" onClick={onCancel} className="w-1/3 rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-200">Batal</button><button type="submit" className="w-2/3 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700">Masuk ke Dashboard</button></div>
        </form>
      </div>
    </section>
  );
}
