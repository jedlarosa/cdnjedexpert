import { Link } from '@inertiajs/react';
import ConsolePage from '../../Components/ConsolePage';
import {
  IconBolt,
  IconBriefcase,
  IconFolder,
  IconQuote,
  IconStore,
  IconTag,
  IconUser,
} from '../../Components/Icons';

const cards = [
  { key: 'highlights', label: 'Top highlights', href: '/jed/highlights', icon: IconBolt, tone: 'bg-brand-50 text-brand-500 dark:bg-brand-500/10' },
  { key: 'features', label: 'About features', href: '/jed/features', icon: IconUser, tone: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10' },
  { key: 'projects', label: 'Projects', href: '/jed/projects', icon: IconFolder, tone: 'bg-success-50 text-success-600 dark:bg-success-500/10' },
  { key: 'services', label: 'Services', href: '/jed/services', icon: IconBriefcase, tone: 'bg-warning-50 text-warning-600 dark:bg-warning-500/10' },
  { key: 'sections', label: 'Section headers', href: '/jed/sections', icon: IconStore, tone: 'bg-purple-50 text-purple-600 dark:bg-purple-500/10' },
  { key: 'menu_items', label: 'Menu links', href: '/jed/menu', icon: IconTag, tone: 'bg-black/[0.04] text-console-muted dark:bg-white/[0.04] dark:text-console-light-muted' },
  { key: 'contact_links', label: 'Contact links', href: '/jed/contact-links', icon: IconQuote, tone: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10' },
];

export default function Overview({ site, counts, api }) {
  return (
    <ConsolePage
      title="jed.expert"
      description="Everything the public API serves to the Vue.js frontend. Edits take effect on the next request."
      actions={
        <Link href="/jed/site" className="console-button console-button-primary">
          Edit site &amp; hero
        </Link>
      }
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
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

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-5">
        <div className="console-panel p-5 xl:col-span-2">
          <div className="mb-5 flex items-center justify-between">
            <h4 className="text-base font-semibold text-console-ink dark:text-console-light">Site preview</h4>
            <Link href="/jed/site" className="text-sm font-medium text-console-blue dark:text-console-blue-soft">
              Edit
            </Link>
          </div>

          {site ? (
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                {site.about_image_url ? (
                  <img src={site.about_image_url} alt={site.full_name} className="h-20 w-20 rounded-2xl object-cover" />
                ) : (
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-black/[0.04] dark:bg-white/[0.04]">
                    <IconUser className="h-8 w-8 text-console-muted dark:text-console-light-muted" />
                  </div>
                )}

                <div className="min-w-0">
                  <p className="truncate text-lg font-semibold text-console-ink dark:text-console-light">{site.full_name}</p>
                  <p className="mt-1 text-sm text-console-muted dark:text-console-light-muted">{site.hero_headline}</p>
                </div>
              </div>

              {site.hero_description && (
                <p className="line-clamp-4 text-sm leading-6 text-console-muted dark:text-console-light-muted">
                  {site.hero_description}
                </p>
              )}
            </div>
          ) : (
            <p className="text-sm text-console-muted dark:text-console-light-muted">No site settings yet.</p>
          )}
        </div>

        <div className="console-panel p-5 xl:col-span-3">
          <div className="mb-5">
            <h4 className="text-base font-semibold text-console-ink dark:text-console-light">Public API</h4>
            <p className="mt-1 text-sm text-console-muted dark:text-console-light-muted">
              Set <code className="font-mono text-xs">VUE_APP_CDN_URL</code> in the Vue.js app to this host.
            </p>
          </div>

          <div className="space-y-3">
            <div className="rounded-xl bg-black/[0.03] p-4 dark:bg-white/[0.03]">
              <p className="text-xs font-medium uppercase tracking-wide text-console-muted dark:text-console-light-muted">
                Aggregate endpoint
              </p>
              <a
                href={api.base}
                target="_blank"
                rel="noreferrer"
                className="mt-1 block break-all font-mono text-sm text-console-blue hover:underline dark:text-console-blue-soft"
              >
                {api.base}
              </a>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {Object.entries(api.endpoints).map(([label, endpoint]) => (
                <a
                  key={label}
                  href={endpoint}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-black/10 p-4 transition hover:border-console-blue/30 dark:border-white/10 dark:hover:border-console-blue-soft/30"
                >
                  <p className="text-sm font-medium text-console-ink dark:text-console-light">{label}</p>
                  <p className="mt-1 break-all font-mono text-xs text-console-muted dark:text-console-light-muted">
                    {endpoint}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </ConsolePage>
  );
}
