import { Link } from '@inertiajs/react';
import ConsolePage from '../../../Components/ConsolePage';
import { IconDragHandle } from '../../../Components/Icons';
import RowActions from '../../../Components/RowActions';
import useRowReorder from '../../../lib/useRowReorder';

export default function Index({ projects }) {
  const { rows, draggingId, start, over, drop, end } = useRowReorder(projects, '/jed/projects/reorder');

  return (
    <ConsolePage
      title="Projects"
      description="Portfolio items shown in the Projects carousel and lightbox."
      actions={
        <Link href="/jed/projects/create" className="console-button console-button-primary">
          Add project
        </Link>
      }
    >
      <div className="overflow-hidden rounded-2xl border border-black/10 dark:border-white/10">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-black/[0.08] dark:divide-white/[0.08]">
            <thead className="bg-black/[0.03] dark:bg-white/[0.02]">
              <tr>
                {['Order', 'Preview', 'Project', 'Date', 'Active', 'Actions'].map((heading) => (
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
                  <td colSpan={6} className="px-4 py-8 text-center text-sm text-console-muted dark:text-console-light-muted">
                    No projects yet.
                  </td>
                </tr>
              )}
              {rows.map((project, index) => (
                <tr
                  key={project.id}
                  onDragOver={over}
                  onDrop={() => drop(index)}
                  className={draggingId === project.id ? 'opacity-50' : undefined}
                >
                  <td className="px-4 py-4">
                    <button
                      type="button"
                      draggable
                      onDragStart={(e) => start(e, index, project.id)}
                      onDragEnd={end}
                      aria-label={`Reorder ${project.title}`}
                      className="cursor-grab rounded-lg p-1.5 text-console-muted hover:bg-black/[0.04] dark:text-console-light-muted dark:hover:bg-white/[0.05]"
                    >
                      <IconDragHandle className="size-5" />
                    </button>
                  </td>
                  <td className="px-4 py-4">
                    {project.image_url ? (
                      <img src={project.image_url} alt={project.title} className="h-12 w-16 rounded-lg object-cover" />
                    ) : (
                      <div className="flex h-12 w-16 items-center justify-center rounded-lg bg-black/[0.04] text-xs text-console-muted dark:bg-white/[0.04]">
                        No image
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-4">
                    <p className="text-sm font-medium text-console-ink dark:text-console-light">{project.title}</p>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-0.5 block max-w-xs truncate text-xs text-console-blue hover:underline dark:text-console-blue-soft"
                      >
                        {project.link.replace(/^https?:\/\//, '')}
                      </a>
                    )}
                  </td>
                  <td className="px-4 py-4 font-mono text-xs text-console-muted dark:text-console-light-muted">
                    {project.completed_on ? String(project.completed_on).slice(0, 10) : '—'}
                  </td>
                  <td className="px-4 py-4 text-sm text-console-muted dark:text-console-light-muted">
                    {project.is_active ? 'Active' : 'Hidden'}
                  </td>
                  <td className="px-4 py-4 text-right text-sm">
                    <RowActions editHref={`/jed/projects/${project.id}/edit`} deleteHref={`/jed/projects/${project.id}`} name={project.title} />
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
