import { useForm } from '@inertiajs/react';
import ConsolePage from '../../../Components/ConsolePage';
import { ErrorList, Field, FormActions, inputClass, textareaClass } from '../../../Components/Form';
import ImageInput from '../../../Components/ImageInput';

export default function Form({ service, mode }) {
  const isEdit = mode === 'edit';

  const { data, setData, post, processing, errors } = useForm({
    ...(isEdit ? { _method: 'PUT' } : {}),
    title: service?.title ?? '',
    slug: service?.slug ?? '',
    description: service?.description ?? '',
    form_title: service?.form_title ?? '',
    form_question: service?.form_question ?? '',
    icon: service?.icon ?? '',
    icon_file: null,
    is_active: service?.is_active ?? true,
    sort_order: service?.sort_order ?? 0,
  });

  const submit = (event) => {
    event.preventDefault();
    post(isEdit ? `/jed/services/${service.id}` : '/jed/services', { forceFormData: true });
  };

  return (
    <ConsolePage title={isEdit ? 'Edit service' : 'Add service'}>
      <form onSubmit={submit} className="space-y-6">
        <ErrorList errors={errors} />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Field label="Card title" htmlFor="title">
            <input id="title" type="text" value={data.title} onChange={(e) => setData('title', e.target.value)} className={inputClass} />
          </Field>
          <Field label="Slug" htmlFor="slug" hint="Auto-generated from title if left blank.">
            <input id="slug" type="text" value={data.slug} onChange={(e) => setData('slug', e.target.value)} className={inputClass} />
          </Field>
          <Field label="Description" htmlFor="description" className="md:col-span-2">
            <textarea id="description" rows={3} value={data.description} onChange={(e) => setData('description', e.target.value)} className={textareaClass} />
          </Field>
          <Field label="Booking modal title" htmlFor="form_title" hint="Heading shown inside the Book Now popup.">
            <input id="form_title" type="text" value={data.form_title} onChange={(e) => setData('form_title', e.target.value)} className={inputClass} />
          </Field>
          <Field label="Sort order" htmlFor="sort_order">
            <input id="sort_order" type="number" min="0" value={data.sort_order} onChange={(e) => setData('sort_order', e.target.value)} className={inputClass} />
          </Field>
          <Field label="Booking modal custom question" htmlFor="form_question" className="md:col-span-2">
            <input id="form_question" type="text" value={data.form_question} onChange={(e) => setData('form_question', e.target.value)} className={inputClass} />
          </Field>
          <ImageInput
            id="icon_file"
            label="Service illustration"
            urlValue={data.icon}
            onUrlChange={(value) => setData('icon', value)}
            fileValue={data.icon_file}
            onFileChange={(file) => setData('icon_file', file)}
            currentUrl={service?.icon_url}
          />
          <div className="flex items-center gap-3 pt-2">
            <input id="is_active" type="checkbox" checked={data.is_active} onChange={(e) => setData('is_active', e.target.checked)} className="h-5 w-5 rounded border-black/20" />
            <label htmlFor="is_active" className="text-sm font-medium text-console-ink dark:text-console-light">
              Visible on site
            </label>
          </div>
        </div>
        <FormActions processing={processing} submitLabel={isEdit ? 'Update service' : 'Save service'} cancelHref="/jed/services" />
      </form>
    </ConsolePage>
  );
}
