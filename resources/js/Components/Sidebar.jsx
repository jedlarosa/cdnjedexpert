import { Link, usePage } from '@inertiajs/react';
import BrandMark from './BrandMark';
import {
  IconBolt,
  IconBriefcase,
  IconFolder,
  IconGrid,
  IconQuote,
  IconSettings,
  IconStore,
  IconTag,
  IconUser,
  IconUsers,
} from './Icons';

const navGroups = [
  {
    key: 'main',
    label: 'Console',
    items: [
      { key: 'dashboard', label: 'Overview', href: '/dashboard', icon: IconGrid, exact: true },
      { key: 'crud', label: 'Users', href: '/crud', icon: IconUsers },
    ],
  },
  {
    key: 'jed',
    label: 'Jed.expert content',
    items: [
      { key: 'jed-overview', label: 'Content hub', href: '/jed', icon: IconGrid, exact: true },
      { key: 'jed-site', label: 'Site & Hero', href: '/jed/site', icon: IconSettings },
      { key: 'jed-menu', label: 'Navigation', href: '/jed/menu', icon: IconTag },
      { key: 'jed-sections', label: 'Section headers', href: '/jed/sections', icon: IconStore },
      { key: 'jed-highlights', label: 'Top highlights', href: '/jed/highlights', icon: IconBolt },
      { key: 'jed-features', label: 'About features', href: '/jed/features', icon: IconUser },
      { key: 'jed-projects', label: 'Projects', href: '/jed/projects', icon: IconFolder },
      { key: 'jed-services', label: 'Services', href: '/jed/services', icon: IconBriefcase },
      { key: 'jed-contact-links', label: 'Contact links', href: '/jed/contact-links', icon: IconQuote },
    ],
  },
];

export default function Sidebar({ sidebarToggle }) {
  const { url } = usePage();
  const currentPath = url.split('?')[0];

  const isActive = (href, exact = false) =>
    exact ? currentPath === href : currentPath === href || currentPath.startsWith(`${href}/`);

  return (
    <aside
      className={`sidebar fixed left-0 top-0 z-9999 flex h-screen w-[280px] flex-col overflow-y-hidden border-r border-black/10 bg-console-paper/95 px-4 py-5 backdrop-blur-xl dark:border-white/10 dark:bg-console-night/95 lg:static lg:translate-x-0 ${
        sidebarToggle ? 'translate-x-0 lg:w-[88px]' : '-translate-x-full'
      }`}
    >
      <div
        className={`sidebar-header flex items-center gap-3 pb-8 pt-2 ${
          sidebarToggle ? 'justify-center' : 'justify-between'
        }`}
      >
        <Link href="/dashboard" className="flex min-w-0 items-center gap-3 rounded-xl">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-black/10 bg-white/60 dark:border-white/10 dark:bg-white/[0.03]">
            <BrandMark className="block size-7" />
          </span>

          <span className={`sidebar-brand-text leading-tight ${sidebarToggle ? 'lg:hidden' : ''}`}>
            <span className="block text-[15px] font-medium tracking-tight text-console-ink dark:text-console-light">
              jed.expert
            </span>
            <span className="block font-mono text-[9.5px] uppercase tracking-[0.22em] text-console-muted dark:text-console-light-muted">
              Data console
            </span>
          </span>
        </Link>
      </div>

      <div className="no-scrollbar flex flex-1 flex-col overflow-y-auto duration-300 ease-linear">
        <nav className="space-y-7">
          {navGroups.map((group) => (
            <div key={group.key}>
              <h3 className="flex h-5 items-center px-2">
                <span className={`menu-group-title console-label ${sidebarToggle ? 'lg:hidden' : ''}`}>
                  {group.label}
                </span>

                <span
                  className={`menu-group-icon mx-auto hidden h-px w-6 bg-black/10 dark:bg-white/10 ${
                    sidebarToggle ? 'lg:block' : ''
                  }`}
                />
              </h3>

              <ul className="mt-3 flex flex-col gap-1">
                {group.items.map((item) => {
                  const active = isActive(item.href, item.exact);
                  const Icon = item.icon;

                  return (
                    <li key={item.key}>
                      <Link
                        href={item.href}
                        className={`menu-item group ${active ? 'menu-item-active' : 'menu-item-inactive'}`}
                      >
                        <Icon
                          className={`size-[18px] shrink-0 ${
                            active ? 'menu-item-icon-active' : 'menu-item-icon-inactive'
                          }`}
                        />

                        <span className={`menu-item-text ${sidebarToggle ? 'lg:hidden' : ''}`}>
                          {item.label}
                        </span>

                        {active && (
                          <span
                            aria-hidden="true"
                            className="ml-auto size-1.5 shrink-0 rounded-full bg-console-blue dark:bg-console-blue-soft"
                          />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="mt-4 border-t border-black/10 pt-4 dark:border-white/10">
        <a
          href="/api/jed"
          target="_blank"
          rel="noreferrer"
          className="group flex items-center gap-3 rounded-xl border border-black/10 bg-white/50 p-3 transition hover:border-console-blue/30 hover:bg-white dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-console-blue-soft/20 dark:hover:bg-white/[0.05]"
        >
          <span className="relative grid size-8 shrink-0 place-items-center">
            <span
              aria-hidden="true"
              className="absolute size-2 rounded-full bg-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,0.12)] dark:bg-emerald-400"
            />
          </span>

          <span className={`min-w-0 ${sidebarToggle ? 'hidden lg:block' : ''}`}>
            <span className="block text-[12px] font-medium text-console-ink dark:text-console-light">
              API live
            </span>
            <span className="block truncate font-mono text-[9.5px] uppercase tracking-[0.14em] text-console-muted dark:text-console-light-muted">
              /api/jed
            </span>
          </span>
        </a>
      </div>
    </aside>
  );
}
