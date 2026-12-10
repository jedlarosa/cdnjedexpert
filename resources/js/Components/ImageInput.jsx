import { Field, hintClass, inputClass } from './Form';

export default function ImageInput({ id = 'picture_file', label, urlValue, onUrlChange, fileValue, onFileChange, currentUrl, hint }) {
  return (
    <Field label={label} htmlFor={id} className="md:col-span-2">
      {currentUrl && (
        <div className="mb-3">
          <img src={currentUrl} alt="Current" className="h-24 w-24 rounded-xl object-cover" />
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <input
            type="text"
            value={urlValue ?? ''}
            onChange={(event) => onUrlChange(event.target.value)}
            placeholder="https://... or leave empty"
            className={inputClass}
          />
          <p className={hintClass}>{hint ?? 'Paste an image URL, or upload a file below.'}</p>
        </div>

        <div>
          <input
            id={id}
            type="file"
            accept="image/*"
            onChange={(event) => onFileChange(event.target.files[0] ?? null)}
            className="block w-full rounded-xl border border-black/10 bg-white/60 px-3 py-2 text-sm text-console-ink file:mr-3 file:rounded-md file:border-0 file:bg-console-blue file:px-3 file:py-2 file:text-white dark:border-white/10 dark:bg-white/[0.03] dark:text-console-light"
          />
          <p className={hintClass}>{fileValue ? fileValue.name : 'Max file size: 4MB.'}</p>
        </div>
      </div>
    </Field>
  );
}
