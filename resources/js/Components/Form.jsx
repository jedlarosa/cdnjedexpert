import { Link } from '@inertiajs/react';

export const inputClass = 'console-input';
export const textareaClass = 'console-input min-h-[120px] py-3';
export const labelClass = 'mb-1.5 block text-[13px] font-medium text-console-ink dark:text-console-light';
export const hintClass = 'mt-2 text-xs text-console-muted dark:text-console-light-muted';

export function Field({ label, htmlFor, hint, children, className = '' }) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className={labelClass}>
        {label}
      </label>
      {children}
      {hint && <p className={hintClass}>{hint}</p>}
    </div>
  );
}

export function ErrorList({ errors }) {
  if (Object.keys(errors).length === 0) {
    return null;
  }

  return (
    <div className="rounded-xl border border-error-500/20 bg-error-500/10 px-4 py-3 text-sm text-error-700 dark:border-error-400/20 dark:bg-error-400/10 dark:text-error-300">
      <ul className="list-disc space-y-1 pl-5">
        {Object.values(errors).map((error, index) => (
          <li key={index}>{error}</li>
        ))}
      </ul>
    </div>
  );
}

export function FormActions({ processing, submitLabel = 'Save', cancelHref }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="submit"
        disabled={processing}
        className="console-button console-button-primary disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitLabel}
      </button>

      <Link href={cancelHref} className="console-button console-button-ghost">
        Cancel
      </Link>
    </div>
  );
}
