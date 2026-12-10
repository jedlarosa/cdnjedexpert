import { Head, usePage } from '@inertiajs/react';
import AuthenticatedLayout from '../Layouts/AuthenticatedLayout';
import Breadcrumb from './Breadcrumb';
import FlashMessage from './FlashMessage';

export default function ConsolePage({ title, description, actions, children }) {
  const { flash } = usePage().props;

  return (
    <AuthenticatedLayout>
      <Head title={title} />

      <main>
        <div className="mx-auto max-w-(--breakpoint-2xl) p-4 md:p-6">
          <Breadcrumb pageName={title} />

          <FlashMessage message={flash?.success} />

          <div className="console-panel p-5 lg:p-6">
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-lg font-semibold text-console-ink dark:text-console-light">{title}</h3>
                {description && (
                  <p className="mt-1 text-sm text-console-muted dark:text-console-light-muted">{description}</p>
                )}
              </div>

              {actions}
            </div>

            {children}
          </div>
        </div>
      </main>
    </AuthenticatedLayout>
  );
}
