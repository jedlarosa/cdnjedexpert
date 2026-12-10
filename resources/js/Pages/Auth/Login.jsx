import { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import GuestLayout from '../../Layouts/GuestLayout';
import BrandMark from '../../Components/BrandMark';
import ThemeToggle from '../../Components/ThemeToggle';
import { IconChevronRight, IconEye, IconEyeOff } from '../../Components/Icons';

const socialLinks = [
  { href: 'https://jed.expert/', label: 'Website' },
  { href: 'https://www.linkedin.com/in/jan-evan-dominic-la-rosa-b3951128/', label: 'LinkedIn' },
  { href: 'https://github.com/jedlarosa', label: 'GitHub' },
];

const inputBase =
  'h-12 w-full rounded-xl border border-black/10 bg-console-input w-full rounded-xl border border-black/10 bg-white/60 px-4 text-[14px] text-console-ink outline-none transition placeholder:text-console-muted focus:border-console-blue/50 focus:bg-white focus:ring-4 focus:ring-console-blue/10 dark:border-white/10 dark:bg-white/[0.03] dark:text-console-light dark:placeholder:text-console-light-muted dark:focus:border-console-blue-soft/50 dark:focus:bg-white/[0.05] dark:focus:ring-console-blue-soft/10';

const inputError =
  'border-console-error/60 focus:border-[#c4402f] focus:ring-[#c4402f]/10 dark:border-[#ff9b8f]/40';

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-console-blue focus-visible:ring-offset-2 focus-visible:ring-offset-console-paper dark:focus-visible:ring-offset-console-night';

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const { data, setData, post, processing, errors, reset } = useForm({
    username: '',
    password: '',
  });

  const submit = (event) => {
    event.preventDefault();

    post('/login', {
      onFinish: () => reset('password'),
    });
  };

  return (
    <GuestLayout>
      <Head title="Sign in" />

      <main className="relative min-h-[100dvh] overflow-hidden bg-console-paper text-console-ink dark:bg-console-night dark:text-console-light">
        <div className="relative mx-auto grid min-h-[100dvh] w-full max-w-[1600px] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <section className="flex min-h-[100dvh] flex-col px-5 py-6 sm:px-10 lg:px-16 lg:py-10">
            <header className="flex items-center justify-between">
              <a
                href="https://jed.expert"
                className={`flex items-center gap-3 rounded-xl ${focusRing}`}
              >
                <span className="grid size-10 place-items-center rounded-xl border border-black/10 bg-white/60 dark:border-white/10 dark:bg-white/[0.03]">
                  <BrandMark className="block size-7" />
                </span>
                <span className="leading-tight">
                  <span className="block text-[15px] font-medium tracking-tight">jed.expert</span>
                  <span className="block font-mono text-[9.5px] uppercase tracking-[0.22em] text-console-muted dark:dark:text-console-light-muted">
                    Data console
                  </span>
                </span>
              </a>

              <ThemeToggle />
            </header>

            <div className="flex flex-1 items-center py-12 sm:py-16">
              <div className="login-rise w-full max-w-[420px]">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-console-muted dark:dark:text-console-light-muted">
                  Private access
                </p>

                <h1 className="mt-4 text-balance text-[2.4rem] font-medium leading-[1.02] tracking-[-0.045em] sm:text-[3.2rem]">
                  Sign in to
                  <br />
                  the console.
                </h1>

                <p className="mt-5 max-w-[38ch] text-sm leading-relaxed text-console-muted dark:text-console-light-muted">
                  Use your operator credentials to continue. This space is reserved for
                  authorized accounts.
                </p>

                <form onSubmit={submit} className="mt-10 space-y-5" noValidate>
                  <div>
                    <label
                      htmlFor="username"
                      className="mb-2 block text-[13px] font-medium text-console-ink dark:text-console-light"
                    >
                      Username
                    </label>
                    <input
                      id="username"
                      name="username"
                      type="text"
                      autoComplete="username"
                      autoFocus
                      value={data.username}
                      onChange={(event) => setData('username', event.target.value)}
                      placeholder="your username"
                      aria-invalid={Boolean(errors.username)}
                      aria-describedby={errors.username ? 'username-error' : undefined}
                      className={`${inputBase} ${errors.username ? inputError : ''}`}
                    />
                    {errors.username && (
                      <p
                        id="username-error"
                        role="alert"
                        className="mt-2 text-[12.5px] leading-snug text-console-error dark:text-console-error"
                      >
                        {errors.username}
                      </p>
                    )}
                  </div>

                  <div>
                    <div className="mb-2 flex items-baseline justify-between gap-3">
                      <label
                        htmlFor="password"
                        className="block text-[13px] font-medium text-console-ink dark:text-console-light"
                      >
                        Password
                      </label>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-console-muted dark:text-console-light-muted">
                        Case-sensitive
                      </span>
                    </div>
                    <div className="relative">
                      <input
                        id="password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="current-password"
                        value={data.password}
                        onChange={(event) => setData('password', event.target.value)}
                        placeholder="Enter your password"
                        aria-invalid={Boolean(errors.password)}
                        aria-describedby={errors.password ? 'password-error' : undefined}
                        className={`${inputBase} pr-12 ${errors.password ? inputError : ''}`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((value) => !value)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        aria-pressed={showPassword}
                        className={`absolute right-2 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-console-muted hover:bg-console-input/5 hover:text-console-ink dark:text-console-light-muted dark:hover:bg-white/[0.06] dark:hover:text-white ${focusRing}`}
                      >
                        {showPassword ? <IconEyeOff className="size-5" /> : <IconEye className="size-5" />}
                      </button>
                    </div>
                    {errors.password && (
                      <p
                        id="password-error"
                        role="alert"
                        className="mt-2 text-[12.5px] leading-snug text-console-error dark:text-console-error"
                      >
                        {errors.password}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={processing}
                    aria-busy={processing}
                    className={`group inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-console-blue px-5 text-sm font-medium text-white shadow-console-button transition hover:bg-[#2638c9] active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60 ${focusRing}`}
                  >
                    {processing ? (
                      <>
                        <span
                          aria-hidden="true"
                          className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                        />
                        Authenticating…
                      </>
                    ) : (
                      <>
                        Enter console
                        <IconChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                      </>
                    )}
                  </button>

                  <p className="text-center text-[12px] leading-relaxed text-console-muted dark:dark:text-console-light-muted">
                    Access is limited to authorized accounts. Lost access? Contact the
                    administrator.
                  </p>
                </form>
              </div>
            </div>

            <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-5 dark:border-white/10">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-console-muted dark:dark:text-console-light-muted">
                © {new Date().getFullYear()} jed.expert
              </span>
              <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-console-muted dark:dark:text-console-light-muted">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-console-blue" />
                Authorized access only
              </span>
            </footer>
          </section>

          <aside className="login-rise-late relative hidden overflow-hidden border-l border-black/10 bg-console-paper-deep dark:border-white/10 dark:bg-white/[0.02] lg:flex lg:flex-col">
            <div aria-hidden="true" className="login-grid pointer-events-none absolute inset-0" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(236,233,225,0.75)_100%)] dark:bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(10,10,11,0.8)_100%)]"
            />

            <div className="relative flex flex-1 items-center justify-center px-12">
              <div className="relative flex items-center justify-center">
                <span
                  aria-hidden="true"
                  className="absolute size-[420px] rounded-full border border-black/[0.08] dark:border-white/[0.08]"
                />
                <span
                  aria-hidden="true"
                  className="absolute size-[560px] rounded-full border border-dashed border-black/[0.06] dark:border-white/[0.06]"
                />
                <span
                  aria-hidden="true"
                  className="absolute size-[300px] rounded-full bg-console-paper-deep dark:bg-[#0d0d0f]"
                />
                <BrandMark className="relative block size-[300px]" />
              </div>
            </div>

            <div className="relative border-t border-black/10 px-10 py-8 dark:border-white/10">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-console-muted dark:dark:text-console-light-muted">
                JED / Jed.expert
              </p>
              <p className="mt-3 max-w-[28ch] text-[15px] leading-relaxed text-console-ink dark:text-console-light">
                Private access to the jed.expert data console.
              </p>

              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`font-mono text-[10px] uppercase tracking-[0.16em] text-console-muted transition hover:text-console-ink dark:dark:text-console-light-muted dark:hover:text-white ${focusRing}`}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </main>
    </GuestLayout>
  );
}
