import { useForm } from '@inertiajs/react';
import ConsolePage from '../../../Components/ConsolePage';
import { ErrorList, Field, FormActions, inputClass, textareaClass } from '../../../Components/Form';
import ImageInput from '../../../Components/ImageInput';

export default function Form({ highlight, mode }) {
  const isEdit = mode === 'edit';

  const { data, setData, post, processing, errors } = useForm({
    ...(isEdit ? { _method: 'PUT' } : {}),
    title: highlight?.title ?? '',
    description: highlight?.description ?? '',
    image: highlight?.image ?? '',
    image_file: null,
    is_active: highlight?.is_active ?? true,
    sort_order: highlight?.sort_order ?? 0,
  });

  const submit = (event) => {
    event.preventDefault();
    post(isEdit ? `/jed/highlights/${highlight.id}` : '/jed/highlights', { forceFormData: true });
  };

  return (
    <ConsolePage title={isEdit ? 'Edit highlight' : 'Add highlight'}>
      <form onSubmit={submit} className="space-y-6">
        <ErrorList errors={errors} />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Field label="Title" htmlFor="title" className="md:col-span-2">
            <input id="title" type="text" value={data.title} onChange={(e) => setData('title', e.target.value)} className={inputClass} />
          </Field>
          <Field label="Hover description" htmlFor="description" className="md:col-span-2">
            <textarea id="description" rows={3} value={data.description} onChange={(e) => setData('description', e.target.value)} className={textareaClass} />
          </Field>
          <ImageInput
            id="image_file"
            label="Card image"
            urlValue={data.image}
            onUrlChange={(value) => setData('image', value)}
            fileValue={data.image_file}
            onFileChange={(file) => setData('image_file', file)}
            currentUrl={highlight?.image_url}
          />
          <Field label="Sort order" htmlFor="sort_order">
            <input id="sort_order" type="number" min="0" value={data.sort_order} onChange={(e) => setData('sort_order', e.target.value)} className={inputClass} />
          </Field>
          <div className="flex items-center gap-3 pt-8">
            <input id="is_active" type="checkbox" checked={data.is_active} onChange={(e) => setData('is_active', e.target.checked)} className="h-5 w-5 rounded border-black/20" />
            <label htmlFor="is_active" className="text-sm font-medium text-console-ink dark:text-console-light">
              Visible on site
            </label>
          </div>
        </div>
        <FormActions processing={processing} submitLabel={isEdit ? 'Update highlight' : 'Save highlight'} cancelHref="/jed/highlights" />
      </form>
    </ConsolePage>
  );
}
