import { Link } from '@inertiajs/react';
import ConsolePage from '../../../Components/ConsolePage';
import { IconDragHandle } from '../../../Components/Icons';
import RowActions from '../../../Components/RowActions';
import useRowReorder from '../../../lib/useRowReorder';

export default function Index({ services }) {
  const { rows, draggingId, start, over, drop, end } = useRowReorder(services, '/jed/services/reorder');

  return (
    <ConsolePage
      title="Services"
      description="Service cards and their dynamic booking modal questions."
      actions={
        <Link href="/jed/services/create" className="console-button console-button-primary">
          Add service
        </Link>
      }
    >
      <div className="overflow-hidden rounded-2xl border border-black/10 dark:border-white/10">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-black/[0.08] dark:divide-white/[0.08]">
            <thead className="bg-black/[0.03] dark:bg-white/[0.02]">
              <tr>
                {['Order', 'Artwork', 'Service', 'Active', 'Actions'].map((heading) => (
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
                    No services yet.
                  </td>
                </tr>
              )}
              {rows.map((service, index) => (
                <tr
                  key={service.id}
                  onDragOver={over}
                  onDrop={() => drop(index)}
                  className={draggingId === service.id ? 'opacity-50' : undefined}
                >
                  <td className="px-4 py-4">
                    <button
                      type="button"
                      draggable
                      onDragStart={(e) => start(e, index, service.id)}
                      onDragEnd={end}
                      aria-label={`Reorder ${service.title}`}
                      className="cursor-grab rounded-lg p-1.5 text-console-muted hover:bg-black/[0.04] dark:text-console-light-muted dark:hover:bg-white/[0.05]"
                    >
                      <IconDragHandle className="size-5" />
                    </button>
                  </td>
                  <td className="px-4 py-4">
                    {service.icon_url ? (
                      <img src={service.icon_url} alt={service.title} className="h-12 w-16 rounded-lg object-cover" />
                    ) : (
                      <div className="flex h-12 w-16 items-center justify-center rounded-lg bg-black/[0.04] text-xs text-console-muted dark:bg-white/[0.04]">
                        No image
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-4">
                    <p className="text-sm font-medium text-console-ink dark:text-console-light">{service.title}</p>
                    <p className="mt-0.5 font-mono text-xs text-console-muted dark:text-console-light-muted">{service.slug}</p>
                  </td>
                  <td className="px-4 py-4 text-sm text-console-muted dark:text-console-light-muted">
                    {service.is_active ? 'Active' : 'Hidden'}
                  </td>
                  <td className="px-4 py-4 text-right text-sm">
                    <RowActions editHref={`/jed/services/${service.id}/edit`} deleteHref={`/jed/services/${service.id}`} name={service.title} />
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
