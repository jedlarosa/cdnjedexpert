import { useForm } from '@inertiajs/react';
import ConsolePage from '../../../Components/ConsolePage';
import { ErrorList, Field, FormActions, inputClass, textareaClass } from '../../../Components/Form';
import ImageInput from '../../../Components/ImageInput';

export default function Form({ section }) {
  const { data, setData, post, processing, errors } = useForm({
    _method: 'PUT',
    anchor: section?.anchor ?? '',
    title: section?.title ?? '',
    description: section?.description ?? '',
    icon: section?.icon ?? '',
    icon_file: null,
    sort_order: section?.sort_order ?? 0,
  });

  const submit = (event) => {
    event.preventDefault();
    post(`/jed/sections/${section.id}`, { forceFormData: true });
  };

  return (
    <ConsolePage title={`Edit section: ${section.key}`} description="Supports simple HTML like <strong> for emphasis.">
      <form onSubmit={submit} className="space-y-6">
        <ErrorList errors={errors} />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Field label="Title" htmlFor="title">
            <input id="title" type="text" value={data.title} onChange={(e) => setData('title', e.target.value)} className={inputClass} />
          </Field>
          <Field label="Anchor ID" htmlFor="anchor" hint="HTML id attribute (without #).">
            <input id="anchor" type="text" value={data.anchor} onChange={(e) => setData('anchor', e.target.value)} className={inputClass} />
          </Field>
          <Field label="Description" htmlFor="description" className="md:col-span-2">
            <textarea id="description" rows={4} value={data.description} onChange={(e) => setData('description', e.target.value)} className={textareaClass} />
          </Field>
          <ImageInput
            id="icon_file"
            label="Section icon"
            urlValue={data.icon}
            onUrlChange={(value) => setData('icon', value)}
            fileValue={data.icon_file}
            onFileChange={(file) => setData('icon_file', file)}
            currentUrl={section?.icon_url}
          />
          <Field label="Sort order" htmlFor="sort_order">
            <input id="sort_order" type="number" min="0" value={data.sort_order} onChange={(e) => setData('sort_order', e.target.value)} className={inputClass} />
          </Field>
        </div>
        <FormActions processing={processing} submitLabel="Update section" cancelHref="/jed/sections" />
      </form>
    </ConsolePage>
  );
}
