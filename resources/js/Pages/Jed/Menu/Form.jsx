import { useForm } from '@inertiajs/react';
import ConsolePage from '../../../Components/ConsolePage';
import { ErrorList, Field, FormActions, inputClass } from '../../../Components/Form';

export default function Form({ item, mode }) {
  const isEdit = mode === 'edit';

  const { data, setData, post, put, processing, errors } = useForm({
    label: item?.label ?? '',
    href: item?.href ?? '',
    is_active: item?.is_active ?? true,
    sort_order: item?.sort_order ?? 0,
  });

  const submit = (event) => {
    event.preventDefault();
    if (isEdit) {
      put(`/jed/menu/${item.id}`);
    } else {
      post('/jed/menu');
    }
  };

  return (
    <ConsolePage title={isEdit ? 'Edit menu link' : 'Add menu link'}>
      <form onSubmit={submit} className="space-y-6">
        <ErrorList errors={errors} />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Field label="Label" htmlFor="label">
            <input id="label" type="text" value={data.label} onChange={(e) => setData('label', e.target.value)} className={inputClass} />
          </Field>
          <Field label="Href / Anchor" htmlFor="href" hint="e.g. #home, #aboutme, /blog">
            <input id="href" type="text" value={data.href} onChange={(e) => setData('href', e.target.value)} className={inputClass} />
          </Field>
          <Field label="Sort order" htmlFor="sort_order">
            <input id="sort_order" type="number" min="0" value={data.sort_order} onChange={(e) => setData('sort_order', e.target.value)} className={inputClass} />
          </Field>
          <div className="flex items-center gap-3 pt-8">
            <input id="is_active" type="checkbox" checked={data.is_active} onChange={(e) => setData('is_active', e.target.checked)} className="h-5 w-5 rounded border-black/20" />
            <label htmlFor="is_active" className="text-sm font-medium text-console-ink dark:text-console-light">
              Visible in navigation
            </label>
          </div>
        </div>
        <FormActions processing={processing} submitLabel={isEdit ? 'Update link' : 'Save link'} cancelHref="/jed/menu" />
      </form>
    </ConsolePage>
  );
}
