import { useForm } from '@inertiajs/react';
import ConsolePage from '../../../Components/ConsolePage';
import { ErrorList, Field, FormActions, hintClass, inputClass, textareaClass } from '../../../Components/Form';
import ImageInput from '../../../Components/ImageInput';

export default function Edit({ site }) {
  const { data, setData, post, processing, errors } = useForm({
    _method: 'PUT',
    full_name: site?.full_name ?? '',
    brand_first_name: site?.brand_first_name ?? '',
    brand_last_name: site?.brand_last_name ?? '',
    logo: site?.logo ?? '',
    logo_file: null,
    favicon: site?.favicon ?? '',
    favicon_file: null,

    header_button_label: site?.header_button_label ?? '',
    header_button_link: site?.header_button_link ?? '',
    header_button_icon: site?.header_button_icon ?? '',
    header_button_icon_file: null,

    hero_marquee_text: site?.hero_marquee_text ?? '',
    hero_eyebrow: site?.hero_eyebrow ?? '',
    hero_headline: site?.hero_headline ?? '',
    hero_button_label: site?.hero_button_label ?? '',
    hero_button_url: site?.hero_button_url ?? '',
    hero_image: site?.hero_image ?? '',
    hero_image_file: null,
    hero_image_alt: site?.hero_image_alt ?? '',
    hero_video: site?.hero_video ?? '',
    hero_video_file: null,
    hero_description: site?.hero_description ?? '',

    about_image: site?.about_image ?? '',
    about_image_file: null,
    about_image_alt: site?.about_image_alt ?? '',
    about_button_label: site?.about_button_label ?? '',
    about_button_url: site?.about_button_url ?? '',

    project_button_label: site?.project_button_label ?? '',
    service_button_label: site?.service_button_label ?? '',

    contact_form_heading: site?.contact_form_heading ?? '',
    contact_consent_text: site?.contact_consent_text ?? '',
    form_submit_label: site?.form_submit_label ?? '',
    form_endpoint: site?.form_endpoint ?? '',
    turnstile_sitekey: site?.turnstile_sitekey ?? '',
    form_success_message: site?.form_success_message ?? '',
    find_me_options_text: Array.isArray(site?.find_me_options) ? site.find_me_options.join('\n') : '',
    extra_service_options_text: Array.isArray(site?.extra_service_options) ? site.extra_service_options.join('\n') : '',

    footer_text: site?.footer_text ?? '',

    seo_title: site?.seo_title ?? '',
    seo_description: site?.seo_description ?? '',
    seo_keywords: site?.seo_keywords ?? '',
    og_image: site?.og_image ?? '',
    og_image_file: null,
    canonical_url: site?.canonical_url ?? '',

    blog_source_url: site?.blog_source_url ?? '',
  });

  const submit = (event) => {
    event.preventDefault();
    post('/jed/site', { forceFormData: true });
  };

  return (
    <ConsolePage
      title="Site & Hero settings"
      description="Controls branding, header, hero banner, about photo, buttons, contact form config, footer, and SEO metadata."
    >
      <form onSubmit={submit} className="space-y-8">
        <ErrorList errors={errors} />

        {/* Branding & Header */}
        <section className="space-y-4">
          <h4 className="border-b border-black/10 pb-2 text-base font-semibold text-console-ink dark:border-white/10 dark:text-console-light">
            Branding &amp; Header
          </h4>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <Field label="Full name" htmlFor="full_name">
              <input id="full_name" type="text" value={data.full_name} onChange={(e) => setData('full_name', e.target.value)} className={inputClass} />
            </Field>
            <Field label="Brand first line" htmlFor="brand_first_name">
              <input id="brand_first_name" type="text" value={data.brand_first_name} onChange={(e) => setData('brand_first_name', e.target.value)} className={inputClass} />
            </Field>
            <Field label="Brand second line" htmlFor="brand_last_name">
              <input id="brand_last_name" type="text" value={data.brand_last_name} onChange={(e) => setData('brand_last_name', e.target.value)} className={inputClass} />
            </Field>

            <ImageInput
              id="logo_file"
              label="Logo"
              urlValue={data.logo}
              onUrlChange={(value) => setData('logo', value)}
              fileValue={data.logo_file}
              onFileChange={(file) => setData('logo_file', file)}
              currentUrl={site?.logo_url}
            />

            <Field label="Header CTA label" htmlFor="header_button_label">
              <input id="header_button_label" type="text" value={data.header_button_label} onChange={(e) => setData('header_button_label', e.target.value)} className={inputClass} />
            </Field>
            <Field label="Header CTA link" htmlFor="header_button_link">
              <input id="header_button_link" type="text" value={data.header_button_link} onChange={(e) => setData('header_button_link', e.target.value)} className={inputClass} />
            </Field>
          </div>
        </section>

        {/* Hero Banner */}
        <section className="space-y-4">
          <h4 className="border-b border-black/10 pb-2 text-base font-semibold text-console-ink dark:border-white/10 dark:text-console-light">
            Hero Banner
          </h4>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <Field label="Marquee text" htmlFor="hero_marquee_text">
              <input id="hero_marquee_text" type="text" value={data.hero_marquee_text} onChange={(e) => setData('hero_marquee_text', e.target.value)} className={inputClass} />
            </Field>
            <Field label="Eyebrow name" htmlFor="hero_eyebrow">
              <input id="hero_eyebrow" type="text" value={data.hero_eyebrow} onChange={(e) => setData('hero_eyebrow', e.target.value)} className={inputClass} />
            </Field>
            <Field label="Headline" htmlFor="hero_headline" className="md:col-span-2">
              <input id="hero_headline" type="text" value={data.hero_headline} onChange={(e) => setData('hero_headline', e.target.value)} className={inputClass} />
            </Field>
            <Field label="Hero CTA label" htmlFor="hero_button_label">
              <input id="hero_button_label" type="text" value={data.hero_button_label} onChange={(e) => setData('hero_button_label', e.target.value)} className={inputClass} />
            </Field>
            <Field label="Hero CTA URL" htmlFor="hero_button_url">
              <input id="hero_button_url" type="url" value={data.hero_button_url} onChange={(e) => setData('hero_button_url', e.target.value)} className={inputClass} />
            </Field>

            <ImageInput
              id="hero_image_file"
              label="Hero center image (Robot)"
              urlValue={data.hero_image}
              onUrlChange={(value) => setData('hero_image', value)}
              fileValue={data.hero_image_file}
              onFileChange={(file) => setData('hero_image_file', file)}
              currentUrl={site?.hero_image_url}
            />

            <Field label="Hero image alt text" htmlFor="hero_image_alt">
              <input id="hero_image_alt" type="text" value={data.hero_image_alt} onChange={(e) => setData('hero_image_alt', e.target.value)} className={inputClass} />
            </Field>

            <Field label="Hero looping video (MP4/WebM)" htmlFor="hero_video_file">
              <div className="space-y-2">
                <input
                  type="text"
                  value={data.hero_video ?? ''}
                  onChange={(e) => setData('hero_video', e.target.value)}
                  placeholder="https://... or path"
                  className={inputClass}
                />
                <input
                  id="hero_video_file"
                  type="file"
                  accept="video/mp4,video/webm"
                  onChange={(e) => setData('hero_video_file', e.target.files[0] ?? null)}
                  className="block w-full rounded-xl border border-black/10 bg-white/60 px-3 py-2 text-sm text-console-ink file:mr-3 file:rounded-md file:border-0 file:bg-console-blue file:px-3 file:py-2 file:text-white dark:border-white/10 dark:bg-white/[0.03] dark:text-console-light"
                />
                <p className={hintClass}>{data.hero_video_file ? data.hero_video_file.name : (site?.hero_video_url ?? 'Max 25MB.')}</p>
              </div>
            </Field>

            <Field label="Hero right-side description" htmlFor="hero_description" className="md:col-span-2">
              <textarea id="hero_description" rows={3} value={data.hero_description} onChange={(e) => setData('hero_description', e.target.value)} className={textareaClass} />
            </Field>
          </div>
        </section>

        {/* About & Section CTAs */}
        <section className="space-y-4">
          <h4 className="border-b border-black/10 pb-2 text-base font-semibold text-console-ink dark:border-white/10 dark:text-console-light">
            About Portrait &amp; Button Labels
          </h4>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <ImageInput
              id="about_image_file"
              label="About portrait image"
              urlValue={data.about_image}
              onUrlChange={(value) => setData('about_image', value)}
              fileValue={data.about_image_file}
              onFileChange={(file) => setData('about_image_file', file)}
              currentUrl={site?.about_image_url}
            />
            <Field label="About image alt text" htmlFor="about_image_alt">
              <input id="about_image_alt" type="text" value={data.about_image_alt} onChange={(e) => setData('about_image_alt', e.target.value)} className={inputClass} />
            </Field>
            <Field label="About CTA label" htmlFor="about_button_label">
              <input id="about_button_label" type="text" value={data.about_button_label} onChange={(e) => setData('about_button_label', e.target.value)} className={inputClass} />
            </Field>
            <Field label="About CTA URL" htmlFor="about_button_url" className="md:col-span-2">
              <input id="about_button_url" type="url" value={data.about_button_url} onChange={(e) => setData('about_button_url', e.target.value)} className={inputClass} />
            </Field>
            <Field label="Project card button label" htmlFor="project_button_label">
              <input id="project_button_label" type="text" value={data.project_button_label} onChange={(e) => setData('project_button_label', e.target.value)} className={inputClass} />
            </Field>
            <Field label="Service card button label" htmlFor="service_button_label">
              <input id="service_button_label" type="text" value={data.service_button_label} onChange={(e) => setData('service_button_label', e.target.value)} className={inputClass} />
            </Field>
          </div>
        </section>

        {/* Contact & Forms */}
        <section className="space-y-4">
          <h4 className="border-b border-black/10 pb-2 text-base font-semibold text-console-ink dark:border-white/10 dark:text-console-light">
            Contact Form &amp; Service Inquiry Options
          </h4>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <Field label="Contact form heading" htmlFor="contact_form_heading">
              <input id="contact_form_heading" type="text" value={data.contact_form_heading} onChange={(e) => setData('contact_form_heading', e.target.value)} className={inputClass} />
            </Field>
            <Field label="Submit button label" htmlFor="form_submit_label">
              <input id="form_submit_label" type="text" value={data.form_submit_label} onChange={(e) => setData('form_submit_label', e.target.value)} className={inputClass} />
            </Field>
            <Field label="Form submission endpoint" htmlFor="form_endpoint">
              <input id="form_endpoint" type="url" value={data.form_endpoint} onChange={(e) => setData('form_endpoint', e.target.value)} className={inputClass} />
            </Field>
            <Field label="Cloudflare Turnstile sitekey" htmlFor="turnstile_sitekey">
              <input id="turnstile_sitekey" type="text" value={data.turnstile_sitekey} onChange={(e) => setData('turnstile_sitekey', e.target.value)} className={inputClass} />
            </Field>
            <Field label="Success message" htmlFor="form_success_message" className="md:col-span-2">
              <input id="form_success_message" type="text" value={data.form_success_message} onChange={(e) => setData('form_success_message', e.target.value)} className={inputClass} />
            </Field>
            <Field label="Consent checkbox text" htmlFor="contact_consent_text" className="md:col-span-2">
              <textarea id="contact_consent_text" rows={2} value={data.contact_consent_text} onChange={(e) => setData('contact_consent_text', e.target.value)} className={textareaClass} />
            </Field>
            <Field label="'How did you find me?' options" htmlFor="find_me_options_text" hint="One option per line.">
              <textarea id="find_me_options_text" rows={5} value={data.find_me_options_text} onChange={(e) => setData('find_me_options_text', e.target.value)} className={textareaClass} />
            </Field>
            <Field label="Additional services checkboxes" htmlFor="extra_service_options_text" hint="One option per line.">
              <textarea id="extra_service_options_text" rows={5} value={data.extra_service_options_text} onChange={(e) => setData('extra_service_options_text', e.target.value)} className={textareaClass} />
            </Field>
          </div>
        </section>

        {/* Footer, SEO & Blog */}
        <section className="space-y-4">
          <h4 className="border-b border-black/10 pb-2 text-base font-semibold text-console-ink dark:border-white/10 dark:text-console-light">
            Footer, SEO &amp; Blog
          </h4>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <Field label="Footer copyright text" htmlFor="footer_text" hint="Year prefix (© YYYY) is added automatically.">
              <input id="footer_text" type="text" value={data.footer_text} onChange={(e) => setData('footer_text', e.target.value)} className={inputClass} />
            </Field>
            <Field label="Canonical URL" htmlFor="canonical_url">
              <input id="canonical_url" type="url" value={data.canonical_url} onChange={(e) => setData('canonical_url', e.target.value)} className={inputClass} />
            </Field>
            <Field label="SEO Title" htmlFor="seo_title" className="md:col-span-2">
              <input id="seo_title" type="text" value={data.seo_title} onChange={(e) => setData('seo_title', e.target.value)} className={inputClass} />
            </Field>
            <Field label="SEO Description" htmlFor="seo_description" className="md:col-span-2">
              <textarea id="seo_description" rows={3} value={data.seo_description} onChange={(e) => setData('seo_description', e.target.value)} className={textareaClass} />
            </Field>
            <Field label="SEO Keywords" htmlFor="seo_keywords">
              <input id="seo_keywords" type="text" value={data.seo_keywords} onChange={(e) => setData('seo_keywords', e.target.value)} className={inputClass} />
            </Field>
            <Field label="WordPress Blog API base URL" htmlFor="blog_source_url">
              <input id="blog_source_url" type="url" value={data.blog_source_url} onChange={(e) => setData('blog_source_url', e.target.value)} className={inputClass} />
            </Field>
            <ImageInput
              id="og_image_file"
              label="Open Graph / Social preview image"
              urlValue={data.og_image}
              onUrlChange={(value) => setData('og_image', value)}
              fileValue={data.og_image_file}
              onFileChange={(file) => setData('og_image_file', file)}
              currentUrl={site?.og_image_url}
            />
          </div>
        </section>

        <FormActions processing={processing} submitLabel="Save site settings" cancelHref="/jed" />
      </form>
    </ConsolePage>
  );
}
