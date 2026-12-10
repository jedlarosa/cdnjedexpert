import { Link } from '@inertiajs/react';
import { IconChevronRight } from './Icons';

export default function Breadcrumb({ pageName }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-black/10 pb-5 dark:border-white/10">
      <h2 className="text-2xl font-medium tracking-[-0.035em] text-console-ink dark:text-console-light">
        {pageName}
      </h2>

      <nav aria-label="Breadcrumb">
        <ol className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-console-muted dark:text-console-light-muted">
          <li>
            <Link
              className="inline-flex items-center gap-1.5 rounded transition hover:text-console-ink dark:hover:text-console-light"
              href="/dashboard"
            >
              Console
              <IconChevronRight className="size-3" />
            </Link>
          </li>
          <li className="text-console-ink dark:text-console-light">{pageName}</li>
        </ol>
      </nav>
    </div>
  );
}
