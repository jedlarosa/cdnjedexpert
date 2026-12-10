import { Link } from '@inertiajs/react';
import AuthenticatedLayout from '../Layouts/AuthenticatedLayout';
import {
  IconBolt,
  IconBriefcase,
  IconFolder,
  IconQuote,
  IconStore,
  IconTag,
  IconUser,
} from '../Components/Icons';

const cards = [
  { key: 'highlights', label: 'Top highlights', href: '/jed/highlights', icon: IconBolt, tone: 'bg-brand-50 text-brand-500 dark:bg-brand-500/10' },
  { key: 'features', label: 'About features', href: '/jed/features', icon: IconUser, tone: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10' },
  { key: 'projects', label: 'Projects', href: '/jed/projects', icon: IconFolder, tone: 'bg-success-50 text-success-600 dark:bg-success-500/10' },
  { key: 'services', label: 'Services', href: '/jed/services', icon: IconBriefcase, tone: 'bg-warning-50 text-warning-600 dark:bg-warning-500/10' },
  { key: 'sections', label: 'Section headers', href: '/jed/sections', icon: IconStore, tone: 'bg-purple-50 text-purple-600 dark:bg-purple-500/10' },
  { key: 'menu_items', label: 'Menu links', href: '/jed/menu', icon: IconTag, tone: 'bg-black/[0.04] text-console-muted dark:bg-white/[0.04] dark:text-console-light-muted' },
  { key: 'contact_links', label: 'Contact links', href: '/jed/contact-links', icon: IconQuote, tone: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10' },
];

export default function Dashboard({ site, counts, content, api }) {
  return (
    <AuthenticatedLayout>
      <div className="px-4 py-6 md:px-6 md:py-8">
        <div className="mb-6 flex flex-col gap-3 border-b border-black/10 pb-5 dark:border-white/10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-medium tracking-[-0.035em] text-console-ink dark:text-console-light">
              jed.expert console
            </h1>
            <p className="mt-1 text-sm text-console-muted dark:text-console-light-muted">
              Manage every piece of content and media served to the Vue.js site via the public API.
            </p>
          </div>
          <Link href="/jed/site" className="console-button console-button-primary self-start">
            Edit site &amp; hero
          </Link>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <Link key={card.key} href={card.href} className="console-panel console-panel-hover p-5">
                <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${card.tone}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <p className="text-3xl font-semibold text-console-ink dark:text-console-light">
                  {counts[card.key] ?? 0}
                </p>
                <p className="mt-1 text-sm text-console-muted dark:text-console-light-muted">{card.label}</p>
              </Link>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {/* Site identity preview */}
          <div className="console-panel p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-base font-semibold text-console-ink dark:text-console-light">Site identity</h3>
              <Link href="/jed/site" className="text-sm font-medium text-console-blue dark:text-console-blue-soft">
                Edit
              </Link>
            </div>
            {site ? (
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  {site.about_image_url ? (
                    <img src={site.about_image_url} alt={site.full_name} className="h-16 w-16 rounded-2xl object-cover" />
                  ) : (
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-black/[0.04] dark:bg-white/[0.04]">
                      <IconUser className="h-7 w-7 text-console-muted dark:text-console-light-muted" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-lg font-semibold text-console-ink dark:text-console-light">
                      {site.full_name}
                    </p>
                    <p className="mt-1 line-clamp-2 text-sm text-console-muted dark:text-console-light-muted">
                      {site.hero_headline}
                    </p>
                  </div>
                </div>
                {site.hero_description && (
                  <p className="line-clamp-3 text-sm leading-6 text-console-muted dark:text-console-light-muted">
                    {site.hero_description}
                  </p>
                )}
              </div>
            ) : (
              <p className="text-sm text-console-muted dark:text-console-light-muted">No site settings yet.</p>
            )}
          </div>

          {/* Projects preview */}
          <div className="console-panel p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-base font-semibold text-console-ink dark:text-console-light">Projects</h3>
              <Link href="/jed/projects" className="text-sm font-medium text-console-blue dark:text-console-blue-soft">
                View all
              </Link>
            </div>
            {content.projects.length > 0 ? (
              <ul className="space-y-3">
                {content.projects.map((project) => (
                  <li key={project.id} className="flex items-center gap-3">
                    {project.image_url ? (
                      <img src={project.image_url} alt={project.title} className="h-10 w-12 rounded-xl object-cover" />
                    ) : (
                      <div className="flex h-10 w-12 items-center justify-center rounded-xl bg-black/[0.04] dark:bg-white/[0.04]">
                        <IconFolder className="h-5 w-5 text-console-muted dark:text-console-light-muted" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-console-ink dark:text-console-light">{project.title}</p>
                      <p className="truncate text-xs text-console-muted dark:text-console-light-muted">{project.link ?? 'No URL'}</p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-console-muted dark:text-console-light-muted">No projects yet.</p>
            )}
          </div>

          {/* Public API */}
          <div className="console-panel p-6">
            <h3 className="mb-4 text-base font-semibold text-console-ink dark:text-console-light">Public API</h3>
            <p className="mb-4 text-sm text-console-muted dark:text-console-light-muted">
              Point the Vue.js frontend at the aggregate endpoint, or fetch individual sections.
            </p>
            <div className="space-y-2">
              <div className="rounded-xl border border-black/10 p-3 dark:border-white/10">
                <p className="text-xs font-medium uppercase tracking-wide text-console-muted dark:text-console-light-muted">
                  Full payload
                </p>
                <a
                  href={api.base}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 block break-all text-sm text-console-blue hover:underline dark:text-console-blue-soft"
                >
                  {api.base}
                </a>
              </div>
              {Object.entries(api.endpoints).map(([label, endpoint]) => (
                <div key={label} className="rounded-xl border border-black/10 p-3 dark:border-white/10">
                  <p className="text-xs font-medium uppercase tracking-wide text-console-muted dark:text-console-light-muted">
                    {label}
                  </p>
                  <a
                    href={endpoint}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 block break-all text-sm text-console-blue hover:underline dark:text-console-blue-soft"
                  >
                    {endpoint}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AuthenticatedLayout>
  );
}
