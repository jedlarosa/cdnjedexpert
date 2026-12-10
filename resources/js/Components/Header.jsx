import { useEffect, useRef, useState } from 'react';
import { Link, router, usePage } from '@inertiajs/react';
import useClickOutside from '../lib/useClickOutside';
import BrandMark from './BrandMark';
import ThemeToggle from './ThemeToggle';
import {
  IconChevronDown,
  IconClose,
  IconHamburger,
  IconLogout,
  IconMenuLines,
  IconSearch,
  IconUsers,
} from './Icons';

export default function Header({ sidebarToggle, onToggleSidebar }) {
  const { auth } = usePage().props;
  const user = auth?.user;

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  const dropdownRef = useRef(null);
  const searchRef = useRef(null);

  useClickOutside(dropdownRef, () => setDropdownOpen(false), dropdownOpen);

  useEffect(() => {
    function onKeyDown(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchRef.current?.focus();
      }
    }

    document.addEventListener('keydown', onKeyDown);

    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const logout = () => {
    router.post('/logout');
  };

  const initial = user?.name?.charAt(0)?.toUpperCase() ?? 'C';

  return (
    <header className="sticky top-0 z-99999 border-b border-black/10 bg-console-paper/80 backdrop-blur-xl dark:border-white/10 dark:bg-console-night/80">
      <div className="flex items-center justify-between gap-3 px-4 py-3 lg:px-6 lg:py-4">
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <button
            onClick={onToggleSidebar}
            aria-label={sidebarToggle ? 'Collapse sidebar' : 'Expand sidebar'}
            className="console-button console-button-ghost size-10 shrink-0 px-0"
          >
            <IconHamburger className="hidden lg:block" />
            <IconMenuLines className={`lg:hidden ${sidebarToggle ? 'hidden' : 'block'}`} />
            <IconClose className={`lg:hidden ${sidebarToggle ? 'block' : 'hidden'}`} />
          </button>

          <Link href="/dashboard" className="flex items-center gap-2.5 rounded-xl lg:hidden">
            <span className="grid size-9 place-items-center rounded-xl border border-black/10 bg-white/60 dark:border-white/10 dark:bg-white/[0.03]">
              <BrandMark className="block size-6" />
            </span>
            <span className="text-[14px] font-medium tracking-tight text-console-ink dark:text-console-light">
              jed.expert
            </span>
          </Link>

          <div className="hidden lg:block">
            <form onSubmit={(event) => event.preventDefault()}>
              <div className="relative">
                <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-console-muted dark:text-console-light-muted">
                  <IconSearch className="size-[18px]" />
                </span>
                <input
                  ref={searchRef}
                  type="text"
                  value={searchValue}
                  onChange={(event) => setSearchValue(event.target.value)}
                  placeholder="Search the console..."
                  id="search-input"
                  className="console-input h-10 w-[300px] pl-10 pr-16 xl:w-[380px]"
                />
                <kbd className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rounded-md border border-black/10 bg-white/60 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-console-muted dark:border-white/10 dark:bg-white/[0.03] dark:text-console-light-muted">
                  ⌘K
                </kbd>
              </div>
            </form>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <span className="console-chip hidden lg:inline-flex">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
            API live
          </span>

          <ThemeToggle />

          <div ref={dropdownRef} className="relative">
            <button
              onClick={() => setDropdownOpen((value) => !value)}
              aria-expanded={dropdownOpen}
              className="flex items-center gap-2 rounded-xl border border-transparent p-1 transition hover:border-black/10 hover:bg-white/50 dark:hover:border-white/10 dark:hover:bg-white/[0.04]"
            >
              <span className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-xl border border-black/10 bg-white/60 dark:border-white/10 dark:bg-white/[0.03]">
                {user?.profile_picture ? (
                  <img
                    src={`/storage/${user.profile_picture}`}
                    alt={user.name}
                    className="size-full object-cover"
                  />
                ) : (
                  <span className="font-mono text-[12px] font-medium text-console-blue dark:text-console-blue-soft">
                    {initial}
                  </span>
                )}
              </span>

              <span className="hidden text-left lg:block">
                <span className="block text-[12.5px] font-medium leading-tight text-console-ink dark:text-console-light">
                  {user?.username ?? 'USERNAME'}
                </span>
                <span className="block font-mono text-[9px] uppercase tracking-[0.14em] text-console-muted dark:text-console-light-muted">
                  {user?.role ?? 'operator'}
                </span>
              </span>

              <IconChevronDown
                className={`hidden size-4 text-console-muted transition-transform dark:text-console-light-muted lg:block ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-3 flex w-[268px] flex-col rounded-2xl border border-black/10 bg-console-paper/95 p-2 shadow-[0_24px_60px_-24px_rgba(21,20,18,0.35)] backdrop-blur-xl dark:border-white/10 dark:bg-console-night-soft/95 dark:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.8)]">
                <div className="px-3 pb-3 pt-2">
                  <span className="block text-[13px] font-medium text-console-ink dark:text-console-light">
                    {user?.name ?? 'NAME'}
                  </span>
                  <span className="mt-0.5 block truncate text-[11px] text-console-muted dark:text-console-light-muted">
                    {user?.email ?? 'EMAIL'}
                  </span>
                </div>

                <div className="h-px bg-black/10 dark:bg-white/10" />

                <div className="pt-2">
                  {user && (
                    <Link
                      href={`/crud/${user.id}/edit`}
                      className="group flex items-center gap-2.5 rounded-xl px-3 py-2 text-[12.5px] font-medium text-console-muted transition hover:bg-black/[0.04] hover:text-console-ink dark:text-console-light-muted dark:hover:bg-white/[0.05] dark:hover:text-console-light"
                    >
                      <IconUsers className="size-4" />
                      Edit profile
                    </Link>
                  )}

                  <button
                    onClick={logout}
                    className="group flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-[12.5px] font-medium text-console-muted transition hover:bg-black/[0.04] hover:text-console-ink dark:text-console-light-muted dark:hover:bg-white/[0.05] dark:hover:text-console-light"
                  >
                    <IconLogout className="size-4" />
                    Log out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
