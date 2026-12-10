import { Link } from '@inertiajs/react';
import ConsolePage from '../../../Components/ConsolePage';

export default function Index({ sections }) {
  return (
    <ConsolePage
      title="Section headers"
      description="Edit the title, description, anchor, and icon for each major section on jed.expert."
    >
      <div className="overflow-hidden rounded-2xl border border-black/10 dark:border-white/10">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-black/[0.08] dark:divide-white/[0.08]">
            <thead className="bg-black/[0.03] dark:bg-white/[0.02]">
              <tr>
                {['Icon', 'Key', 'Title', 'Anchor', 'Actions'].map((heading) => (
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
              {sections.map((section) => (
                <tr key={section.id}>
                  <td className="px-4 py-4">
                    {section.icon_url ? (
                      <img src={section.icon_url} alt={section.title} className="h-10 w-10 rounded-lg bg-black/80 object-contain p-1.5" />
                    ) : (
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-black/[0.04] text-[10px] text-console-muted dark:bg-white/[0.04]">
                        None
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-4 font-mono text-xs text-console-muted dark:text-console-light-muted">{section.key}</td>
                  <td className="px-4 py-4">
                    <p className="text-sm font-medium text-console-ink dark:text-console-light">{section.title}</p>
                    {section.description && (
                      <p className="mt-1 line-clamp-1 max-w-md text-xs text-console-muted dark:text-console-light-muted">
                        {section.description.replace(/<[^>]+>/g, '')}
                      </p>
                    )}
                  </td>
                  <td className="px-4 py-4 font-mono text-xs text-console-muted dark:text-console-light-muted">#{section.anchor}</td>
                  <td className="px-4 py-4 text-right text-sm">
                    <Link
                      href={`/jed/sections/${section.id}/edit`}
                      className="rounded-lg border border-console-blue/40 px-3 py-2 text-console-blue transition hover:bg-console-blue/10 dark:border-console-blue-soft/40 dark:text-console-blue-soft"
                    >
                      Edit
                    </Link>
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
