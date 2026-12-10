import { Head, Link, router, usePage } from '@inertiajs/react';
import AuthenticatedLayout from '../../Layouts/AuthenticatedLayout';
import Breadcrumb from '../../Components/Breadcrumb';
import FlashMessage from '../../Components/FlashMessage';
import Pagination from '../../Components/Pagination';

export default function Index({ users }) {
  const { auth, flash } = usePage().props;
  const isAdmin = auth?.user?.role === 'admin';

  const destroy = (user) => {
    if (confirm('Delete this user?')) {
      router.delete(`/crud/${user.id}`);
    }
  };

  return (
    <AuthenticatedLayout>
      <Head title="Users" />

      <main>
        <div className="mx-auto max-w-(--breakpoint-2xl) p-4 md:p-6">
          <Breadcrumb pageName="Users" />

          <FlashMessage message={flash?.success} />

          <div className="console-panel p-5 lg:p-6">
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-lg font-semibold text-console-ink dark:text-console-light">Users</h3>
                <p className="text-sm text-console-muted dark:text-console-light-muted">All users in the system.</p>
              </div>

              {isAdmin && (
                <Link href="/crud/create" className="console-button console-button-primary">
                  Add User
                </Link>
              )}
            </div>

            <div className="overflow-hidden rounded-2xl border border-black/10 dark:border-white/10">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-black/[0.08] dark:divide-white/[0.08]">
                  <thead className="bg-black/[0.03] dark:bg-white/[0.02]">
                    <tr>
                      {['Photo', 'Name', 'Username', 'Email', 'Role'].map((heading) => (
                        <th
                          key={heading}
                          className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-console-muted dark:text-console-light-muted"
                        >
                          {heading}
                        </th>
                      ))}
                      <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-console-muted dark:text-console-light-muted">
                        Actions
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-black/[0.08] dark:divide-white/[0.08]">
                    {users.data.length === 0 && (
                      <tr>
                        <td colSpan={6} className="px-4 py-8 text-center text-sm text-console-muted dark:text-console-light-muted">
                          No users found.
                        </td>
                      </tr>
                    )}

                    {users.data.map((user) => (
                      <tr key={user.id}>
                        <td className="px-4 py-4 text-sm text-console-ink dark:text-console-light">
                          {user.profile_picture ? (
                            <img
                              src={`/storage/${user.profile_picture}`}
                              alt={`${user.name} profile picture`}
                              className="h-10 w-10 rounded-full object-cover"
                            />
                          ) : (
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black/[0.04] text-xs font-semibold text-console-muted dark:bg-white/[0.04] dark:text-console-light-muted">
                              {user.name?.charAt(0).toUpperCase()}
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-4 text-sm text-console-ink dark:text-console-light">{user.name}</td>
                        <td className="px-4 py-4 text-sm text-console-muted dark:text-console-light-muted">{user.username}</td>
                        <td className="px-4 py-4 text-sm text-console-muted dark:text-console-light-muted">{user.email}</td>
                        <td className="px-4 py-4 text-sm text-console-muted dark:text-console-light-muted">{user.role}</td>
                        <td className="px-4 py-4 text-right text-sm">
                          <div className="inline-flex items-center gap-2">
                            <Link
                              href={`/crud/${user.id}`}
                              className="rounded-lg border border-black/10 px-3 py-2 text-console-ink transition hover:bg-black/[0.04] dark:border-white/10 dark:text-console-light dark:hover:bg-white/[0.05]"
                            >
                              View
                            </Link>
                            <Link
                              href={`/crud/${user.id}/edit`}
                              className="rounded-lg border border-console-blue/40 px-3 py-2 text-console-blue transition hover:bg-console-blue/10 dark:border-console-blue-soft/40 dark:text-console-blue-soft dark:hover:bg-console-blue-soft/10"
                            >
                              Edit
                            </Link>
                            <button
                              onClick={() => destroy(user)}
                              className="rounded-lg border border-error-500/40 px-3 py-2 text-error-600 transition hover:bg-error-500/10 dark:border-error-400/40 dark:text-error-400 dark:hover:bg-error-400/10"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <Pagination links={users.links} />
          </div>
        </div>
      </main>
    </AuthenticatedLayout>
  );
}
