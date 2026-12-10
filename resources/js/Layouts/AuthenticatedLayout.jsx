import { useState } from 'react';
import Preloader from '../Components/Preloader';
import Sidebar from '../Components/Sidebar';
import Overlay from '../Components/Overlay';
import Header from '../Components/Header';

export default function AuthenticatedLayout({ children }) {
  const [sidebarToggle, setSidebarToggle] = useState(false);

  return (
    <>
      <Preloader />

      <div className="relative flex min-h-[100dvh] overflow-hidden bg-console-paper text-console-ink dark:bg-console-night dark:text-console-light">
        <div aria-hidden="true" className="console-grid pointer-events-none fixed inset-0 z-0 opacity-70" />

        <Sidebar sidebarToggle={sidebarToggle} />

        <div className="relative z-1 flex flex-1 flex-col overflow-x-hidden overflow-y-auto">
          <Overlay sidebarToggle={sidebarToggle} onClose={() => setSidebarToggle(false)} />

          <Header
            sidebarToggle={sidebarToggle}
            onToggleSidebar={() => setSidebarToggle((value) => !value)}
          />

          {children}
        </div>
      </div>
    </>
  );
}
