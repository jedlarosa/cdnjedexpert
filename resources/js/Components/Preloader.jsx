import { useEffect, useState } from 'react';

export default function Preloader() {
  const [loaded, setLoaded] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(false), 500);

    return () => clearTimeout(timer);
  }, []);

  if (!loaded) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-999999 grid place-items-center bg-console-paper dark:bg-console-night">
      <div className="flex flex-col items-center gap-4">
        <div className="size-12 animate-spin rounded-full border-2 border-console-blue/20 border-t-console-blue dark:border-console-blue-soft/20 dark:border-t-console-blue-soft" />
        <span className="console-label">Jed.expert / Data console</span>
      </div>
    </div>
  );
}
