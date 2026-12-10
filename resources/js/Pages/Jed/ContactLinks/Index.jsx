import { Link } from '@inertiajs/react';
import ConsolePage from '../../../Components/ConsolePage';
import { IconDragHandle } from '../../../Components/Icons';
import RowActions from '../../../Components/RowActions';
import useRowReorder from '../../../lib/useRowReorder';

export default function Index({ links }) {
  const { rows, draggingId, start, over, drop, end } = useRowReorder(links, '/jed/contact-links/reorder');

  return (
    <ConsolePage
      title="Contact links"
      description="External profile links shown beside the contact form."
      actions={
        <Link href="/jed/contact-links/create" className="console-button console-button-primary">
          Add link
        </Link>
      }
    >
      <div className="overflow-hidden rounded-2xl border border-black/10 dark:border-white/10">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-black/[0.08] dark:divide-white/[0.08]">
            <thead className="bg-black/[0.03] dark:bg-white/[0.02]">
              <tr>
                {['Order', 'Label', 'Display text', 'Active', 'Actions'].map((heading) => (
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
                    No contact links yet.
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
                  <td className="px-4 py-4 text-sm text-console-muted dark:text-console-light-muted">
                    <a href={item.url} target="_blank" rel="noreferrer" className="text-console-blue hover:underline dark:text-console-blue-soft">
                      {item.value}
                    </a>
                  </td>
                  <td className="px-4 py-4 text-sm text-console-muted dark:text-console-light-muted">
                    {item.is_active ? 'Active' : 'Hidden'}
                  </td>
                  <td className="px-4 py-4 text-right text-sm">
                    <RowActions editHref={`/jed/contact-links/${item.id}/edit`} deleteHref={`/jed/contact-links/${item.id}`} name={item.label} />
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
