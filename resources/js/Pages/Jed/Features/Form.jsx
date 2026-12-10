import { useForm } from '@inertiajs/react';
import ConsolePage from '../../../Components/ConsolePage';
import { ErrorList, Field, FormActions, inputClass, textareaClass } from '../../../Components/Form';

export default function Form({ feature, mode }) {
  const isEdit = mode === 'edit';

  const { data, setData, post, put, processing, errors } = useForm({
    title: feature?.title ?? '',
    description: feature?.description ?? '',
    is_active: feature?.is_active ?? true,
    sort_order: feature?.sort_order ?? 0,
  });

  const submit = (event) => {
    event.preventDefault();
    if (isEdit) {
      put(`/jed/features/${feature.id}`);
    } else {
      post('/jed/features');
    }
  };

  return (
    <ConsolePage title={isEdit ? 'Edit about feature' : 'Add about feature'}>
      <form onSubmit={submit} className="space-y-6">
        <ErrorList errors={errors} />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Field label="Title" htmlFor="title" className="md:col-span-2">
            <input id="title" type="text" value={data.title} onChange={(e) => setData('title', e.target.value)} className={inputClass} />
          </Field>
          <Field label="Description" htmlFor="description" className="md:col-span-2">
            <textarea id="description" rows={4} value={data.description} onChange={(e) => setData('description', e.target.value)} className={textareaClass} />
          </Field>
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
        <FormActions processing={processing} submitLabel={isEdit ? 'Update feature' : 'Save feature'} cancelHref="/jed/features" />
      </form>
    </ConsolePage>
  );
}
