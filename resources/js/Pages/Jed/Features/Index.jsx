import { Link } from '@inertiajs/react';
import ConsolePage from '../../../Components/ConsolePage';
import { IconDragHandle } from '../../../Components/Icons';
import RowActions from '../../../Components/RowActions';
import useRowReorder from '../../../lib/useRowReorder';

export default function Index({ features }) {
  const { rows, draggingId, start, over, drop, end } = useRowReorder(features, '/jed/features/reorder');

  return (
    <ConsolePage
      title="About features"
      description="The value-proposition items listed in the About Me section."
      actions={
        <Link href="/jed/features/create" className="console-button console-button-primary">
          Add feature
        </Link>
      }
    >
      <div className="overflow-hidden rounded-2xl border border-black/10 dark:border-white/10">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-black/[0.08] dark:divide-white/[0.08]">
            <thead className="bg-black/[0.03] dark:bg-white/[0.02]">
              <tr>
                {['Order', 'Title', 'Active', 'Actions'].map((heading) => (
                  <th
                    key={heading}
                    className={`px-4 py-3 text-xs font-semibold uppercase tracking-wider text-console-muted dark:text-console-light-muted ${
                      heading === 'Actions' ? 'text-right' : 'text-left'
                    }`}
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.08] dark:divide-white/[0.08]">
              {rows.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-sm text-console-muted dark:text-console-light-muted">
                    No features yet.
                  </td>
                </tr>
              )}
              {rows.map((item, index) => (
                <tr
                  key={item.id}
                  onDragOver={over}
                  onDrop={() => drop(index)}
                  className={draggingId === item.id ? 'opacity-50' : undefined}
                >
                  <td className="px-4 py-4">
                    <button
                      type="button"
                      draggable
                      onDragStart={(e) => start(e, index, item.id)}
                      onDragEnd={end}
                      aria-label={`Reorder ${item.title}`}
                      className="cursor-grab rounded-lg p-1.5 text-console-muted hover:bg-black/[0.04] dark:text-console-light-muted dark:hover:bg-white/[0.05]"
                    >
                      <IconDragHandle className="size-5" />
                    </button>
                  </td>
                  <td className="px-4 py-4">
                    <p className="text-sm font-medium text-console-ink dark:text-console-light">{item.title}</p>
                    {item.description && (
                      <p className="mt-1 line-clamp-1 max-w-lg text-xs text-console-muted dark:text-console-light-muted">
                        {item.description}
                      </p>
                    )}
                  </td>
                  <td className="px-4 py-4 text-sm text-console-muted dark:text-console-light-muted">
                    {item.is_active ? 'Active' : 'Hidden'}
                  </td>
                  <td className="px-4 py-4 text-right text-sm">
                    <RowActions editHref={`/jed/features/${item.id}/edit`} deleteHref={`/jed/features/${item.id}`} name={item.title} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </ConsolePage>
  );
}
