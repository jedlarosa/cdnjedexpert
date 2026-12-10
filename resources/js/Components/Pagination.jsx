import { Link } from '@inertiajs/react';

function decodeLabel(label) {
  if (typeof document === 'undefined') {
    return label;
  }

  const el = document.createElement('div');
  el.innerHTML = label;

  return el.textContent;
}

export default function Pagination({ links }) {
  const items = links.filter((link, index) => {
    // Keep the previous/next links plus page numbers, dropping the "..." spacers.
    return index === 0 || index === links.length - 1 || link.label !== '...';
  });

  if (items.length <= 3) {
    return null;
  }

  return (
    <div className="mt-6 flex flex-wrap items-center gap-1">
      {items.map((link, index) => (
        <Link
          key={index}
          href={link.url ?? '#'}
          preserveScroll
          className={`rounded-lg border px-3 py-2 text-sm transition ${
            link.active
              ? 'border-console-blue bg-console-blue text-white'
              : link.url
                ? 'border-black/10 text-console-ink hover:bg-black/[0.04] dark:border-white/10 dark:text-console-light dark:hover:bg-white/[0.05]'
                : 'cursor-not-allowed border-black/10 text-console-muted dark:border-white/10 dark:text-console-light-muted'
          }`}
        >
          {decodeLabel(link.label)}
        </Link>
      ))}
    </div>
  );
}
