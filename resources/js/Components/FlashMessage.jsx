export default function FlashMessage({ message }) {
  if (!message) {
    return null;
  }

  return (
    <div className="mb-4 flex items-center gap-3 rounded-xl border border-emerald-600/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300">
      <span aria-hidden="true" className="size-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
      {message}
    </div>
  );
}
