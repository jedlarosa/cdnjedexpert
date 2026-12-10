import { Link, router } from '@inertiajs/react';

export default function RowActions({ editHref, deleteHref, name }) {
  const destroy = () => {
    if (confirm(`Delete ${name}?`)) {
      router.delete(deleteHref);
    }
  };

  return (
    <div className="inline-flex items-center gap-2">
      <Link
        href={editHref}
        className="rounded-lg border border-console-blue/40 px-3 py-2 text-console-blue transition hover:bg-console-blue/10 dark:border-console-blue-soft/40 dark:text-console-blue-soft dark:hover:bg-console-blue-soft/10"
      >
        Edit
      </Link>

      <button
        type="button"
        onClick={destroy}
        className="rounded-lg border border-error-500/40 px-3 py-2 text-error-600 transition hover:bg-error-500/10 dark:border-error-400/40 dark:text-error-400 dark:hover:bg-error-400/10"
      >
        Delete
      </button>
    </div>
  );
}
