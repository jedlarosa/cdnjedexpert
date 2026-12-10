import { useTheme } from '../lib/ThemeContext';
import { IconMoon, IconSun } from './Icons';

export default function ThemeToggle({ className = '' }) {
  const { isDark, toggle } = useTheme();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`grid size-10 place-items-center rounded-xl border border-black/10 bg-white/50 text-[#3f3b34] transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-console-blue focus-visible:ring-offset-2 focus-visible:ring-offset-console-paper dark:border-white/10 dark:bg-white/[0.03] dark:text-console-light dark:hover:bg-white/[0.06] dark:focus-visible:ring-offset-console-night ${className}`}
    >
      {isDark ? <IconSun className="size-5" /> : <IconMoon className="size-5" />}
    </button>
  );
}
