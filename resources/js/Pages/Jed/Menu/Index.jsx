import { Link } from '@inertiajs/react';
import ConsolePage from '../../../Components/ConsolePage';
import { IconDragHandle } from '../../../Components/Icons';
import RowActions from '../../../Components/RowActions';
import useRowReorder from '../../../lib/useRowReorder';

export default function Index({ items }) {
  const { rows, draggingId, start, over, drop, end } = useRowReorder(items, '/jed/menu/reorder');

  return (
    <ConsolePage
      title="Navigation menu"
      description="Drag to reorder header navigation links served to the Vue.js navbar."
      actions={
        <Link href="/jed/menu/create" className="console-button console-button-primary">
          Add link
        </Link>
      }
    >
      <div className="overflow-hidden rounded-2xl border border-black/10 dark:border-white/10">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-black/[0.08] dark:divide-white/[0.08]">
            <thead className="bg-black/[0.03] dark:bg-white/[0.02]">
              <tr>
                {['Order', 'Label', 'Href', 'Active', 'Actions'].map((heading) => (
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
                  <td colSpan={5} className="px-4 py-8 text-center text-sm text-console-muted dark:text-console-light-muted">
                    No menu links yet.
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
                      aria-label={`Reorder ${item.label}`}
                      className="cursor-grab rounded-lg p-1.5 text-console-muted hover:bg-black/[0.04] dark:text-console-light-muted dark:hover:bg-white/[0.05]"
                    >
                      <IconDragHandle className="size-5" />
                    </button>
                  </td>
                  <td className="px-4 py-4 text-sm font-medium text-console-ink dark:text-console-light">{item.label}</td>
                  <td className="px-4 py-4 font-mono text-xs text-console-muted dark:text-console-light-muted">{item.href}</td>
                  <td className="px-4 py-4 text-sm text-console-muted dark:text-console-light-muted">
                    {item.is_active ? 'Active' : 'Hidden'}
                  </td>
                  <td className="px-4 py-4 text-right text-sm">
                    <RowActions editHref={`/jed/menu/${item.id}/edit`} deleteHref={`/jed/menu/${item.id}`} name={item.label} />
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
