import { useForm } from '@inertiajs/react';
import ConsolePage from '../../../Components/ConsolePage';
import { ErrorList, Field, FormActions, inputClass, textareaClass } from '../../../Components/Form';
import ImageInput from '../../../Components/ImageInput';

export default function Form({ project, mode }) {
  const isEdit = mode === 'edit';

  const { data, setData, post, processing, errors } = useForm({
    ...(isEdit ? { _method: 'PUT' } : {}),
    title: project?.title ?? '',
    completed_on: project?.completed_on ? String(project.completed_on).slice(0, 10) : '',
    link: project?.link ?? '',
    description: project?.description ?? '',
    image: project?.image ?? '',
    image_file: null,
    background: project?.background ?? '',
    background_file: null,
    full_image: project?.full_image ?? '',
    full_image_file: null,
    is_active: project?.is_active ?? true,
    sort_order: project?.sort_order ?? 0,
  });

  const submit = (event) => {
    event.preventDefault();
    post(isEdit ? `/jed/projects/${project.id}` : '/jed/projects', { forceFormData: true });
  };

  return (
    <ConsolePage title={isEdit ? 'Edit project' : 'Add project'}>
      <form onSubmit={submit} className="space-y-6">
        <ErrorList errors={errors} />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Field label="Title" htmlFor="title">
            <input id="title" type="text" value={data.title} onChange={(e) => setData('title', e.target.value)} className={inputClass} />
          </Field>
          <Field label="Date" htmlFor="completed_on">
            <input id="completed_on" type="date" value={data.completed_on} onChange={(e) => setData('completed_on', e.target.value)} className={inputClass} />
          </Field>
          <Field label="Live URL" htmlFor="link" className="md:col-span-2">
            <input id="link" type="url" value={data.link} onChange={(e) => setData('link', e.target.value)} placeholder="https://..." className={inputClass} />
          </Field>
          <Field label="Description" htmlFor="description" className="md:col-span-2">
            <textarea id="description" rows={3} value={data.description} onChange={(e) => setData('description', e.target.value)} className={textareaClass} />
          </Field>
          <ImageInput
            id="image_file"
            label="Card mockup image"
            urlValue={data.image}
            onUrlChange={(value) => setData('image', value)}
            fileValue={data.image_file}
            onFileChange={(file) => setData('image_file', file)}
            currentUrl={project?.image_url}
          />
          <ImageInput
            id="background_file"
            label="Card background texture"
            urlValue={data.background}
            onUrlChange={(value) => setData('background', value)}
            fileValue={data.background_file}
            onFileChange={(file) => setData('background_file', file)}
            currentUrl={project?.background_url}
          />
          <ImageInput
            id="full_image_file"
            label="Full screenshot (lightbox)"
            urlValue={data.full_image}
            onUrlChange={(value) => setData('full_image', value)}
            fileValue={data.full_image_file}
            onFileChange={(file) => setData('full_image_file', file)}
            currentUrl={project?.full_image_url}
            hint="Displayed when a visitor clicks the project card."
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
        <FormActions processing={processing} submitLabel={isEdit ? 'Update project' : 'Save project'} cancelHref="/jed/projects" />
      </form>
    </ConsolePage>
  );
}
