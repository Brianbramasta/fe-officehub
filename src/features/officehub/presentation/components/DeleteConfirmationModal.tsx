interface DeleteConfirmationModalProps {
  title: string;
  onClose: () => void;
  onConfirm: () => void;
}

export function DeleteConfirmationModal({ title, onClose, onConfirm }: DeleteConfirmationModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm" role="dialog" aria-modal="true">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-rose-50 text-xl text-rose-600">!</div>
        <h2 className="text-lg font-bold text-slate-900">Hapus informasi ini?</h2>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">Anda akan menghapus <strong className="font-semibold text-slate-900">"{title}"</strong>. Tindakan ini tidak dapat dibatalkan.</p>
        <div className="mt-6 flex items-center justify-end gap-3"><button type="button" onClick={onClose} className="rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-200">Batal</button><button type="button" onClick={onConfirm} className="rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-rose-700">Ya, Hapus Permanen</button></div>
      </div>
    </div>
  );
}
