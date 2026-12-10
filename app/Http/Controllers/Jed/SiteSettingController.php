<?php

namespace App\Http\Controllers\Jed;

use App\Http\Controllers\Controller;
use App\Models\SiteSetting;
use App\Support\Media;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SiteSettingController extends Controller
{
    public function edit(): Response
    {
        return Inertia::render('Jed/Site/Edit', [
            'site' => SiteSetting::current(),
        ]);
    }

    public function update(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'full_name' => ['required', 'string', 'max:255'],
            'brand_first_name' => ['nullable', 'string', 'max:255'],
            'brand_last_name' => ['nullable', 'string', 'max:255'],
            'logo' => ['nullable', 'string', 'max:2048'],
            'logo_file' => ['nullable', 'image', 'max:4096'],
            'favicon' => ['nullable', 'string', 'max:2048'],
            'favicon_file' => ['nullable', 'file', 'mimes:ico,png,svg,webp', 'max:1024'],

            'header_button_label' => ['nullable', 'string', 'max:255'],
            'header_button_link' => ['nullable', 'string', 'max:2048'],
            'header_button_icon' => ['nullable', 'string', 'max:2048'],
            'header_button_icon_file' => ['nullable', 'image', 'max:2048'],

            'hero_marquee_text' => ['nullable', 'string', 'max:255'],
            'hero_eyebrow' => ['nullable', 'string', 'max:255'],
            'hero_headline' => ['nullable', 'string', 'max:500'],
            'hero_button_label' => ['nullable', 'string', 'max:255'],
            'hero_button_url' => ['nullable', 'string', 'max:2048'],
            'hero_image' => ['nullable', 'string', 'max:2048'],
            'hero_image_file' => ['nullable', 'image', 'max:8192'],
            'hero_image_alt' => ['nullable', 'string', 'max:255'],
            'hero_video' => ['nullable', 'string', 'max:2048'],
            'hero_video_file' => ['nullable', 'file', 'mimetypes:video/mp4,video/webm,video/quicktime', 'max:25600'],
            'hero_description' => ['nullable', 'string', 'max:2000'],

            'about_image' => ['nullable', 'string', 'max:2048'],
            'about_image_file' => ['nullable', 'image', 'max:4096'],
            'about_image_alt' => ['nullable', 'string', 'max:255'],
            'about_button_label' => ['nullable', 'string', 'max:255'],
            'about_button_url' => ['nullable', 'string', 'max:2048'],

            'project_button_label' => ['nullable', 'string', 'max:255'],
            'service_button_label' => ['nullable', 'string', 'max:255'],

            'contact_form_heading' => ['nullable', 'string', 'max:255'],
            'contact_consent_text' => ['nullable', 'string', 'max:2000'],
            'form_submit_label' => ['nullable', 'string', 'max:255'],
            'form_endpoint' => ['nullable', 'string', 'max:2048'],
            'turnstile_sitekey' => ['nullable', 'string', 'max:255'],
            'form_success_message' => ['nullable', 'string', 'max:500'],
            'find_me_options_text' => ['nullable', 'string', 'max:2000'],
            'extra_service_options_text' => ['nullable', 'string', 'max:2000'],

            'footer_text' => ['nullable', 'string', 'max:500'],

            'seo_title' => ['nullable', 'string', 'max:255'],
            'seo_description' => ['nullable', 'string', 'max:2000'],
            'seo_keywords' => ['nullable', 'string', 'max:1000'],
            'og_image' => ['nullable', 'string', 'max:2048'],
            'og_image_file' => ['nullable', 'image', 'max:4096'],
            'canonical_url' => ['nullable', 'string', 'max:2048'],

            'blog_source_url' => ['nullable', 'string', 'max:2048'],
        ]);

        $site = SiteSetting::current() ?? new SiteSetting;

        foreach (SiteSetting::MEDIA as $field) {
            $fileKey = "{$field}_file";
            if ($request->hasFile($fileKey)) {
                Media::delete($site->getAttribute($field));
                $validated[$field] = Media::store($request->file($fileKey), 'jed/site');
            }
            unset($validated[$fileKey]);
        }

        if (array_key_exists('find_me_options_text', $validated)) {
            $validated['find_me_options'] = $this->parseLines($validated['find_me_options_text']);
            unset($validated['find_me_options_text']);
        }

        if (array_key_exists('extra_service_options_text', $validated)) {
            $validated['extra_service_options'] = $this->parseLines($validated['extra_service_options_text']);
            unset($validated['extra_service_options_text']);
        }

        $site->fill($validated);
        $site->save();

        return redirect()->route('jed.site.edit')->with('success', 'Site settings updated.');
    }

    /**
     * @return list<string>
     */
    private function parseLines(?string $text): array
    {
        if ($text === null || trim($text) === '') {
            return [];
        }

        return collect(preg_split('/\r\n|\r|\n/', $text) ?: [])
            ->map(fn (string $line): string => trim($line))
            ->filter(fn (string $line): bool => $line !== '')
            ->values()
            ->all();
    }
}
