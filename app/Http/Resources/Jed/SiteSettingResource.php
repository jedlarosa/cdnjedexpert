<?php

namespace App\Http\Resources\Jed;

use App\Models\SiteSetting;
use App\Support\Media;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin SiteSetting */
class SiteSettingResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'full_name' => $this->full_name,
            'brand_first_name' => $this->brand_first_name,
            'brand_last_name' => $this->brand_last_name,
            'logo' => Media::url($this->logo),
            'favicon' => Media::url($this->favicon),
            'header_button_label' => $this->header_button_label,
            'header_button_link' => $this->header_button_link,
            'header_button_icon' => Media::url($this->header_button_icon),
            'hero' => [
                'marquee_text' => $this->hero_marquee_text,
                'eyebrow' => $this->hero_eyebrow,
                'headline' => $this->hero_headline,
                'button_label' => $this->hero_button_label,
                'button_url' => $this->hero_button_url,
                'image' => Media::url($this->hero_image),
                'image_alt' => $this->hero_image_alt,
                'video' => Media::url($this->hero_video),
                'description' => $this->hero_description,
            ],
            'about' => [
                'image' => Media::url($this->about_image),
                'image_alt' => $this->about_image_alt,
                'button_label' => $this->about_button_label,
                'button_url' => $this->about_button_url,
            ],
            'buttons' => [
                'project_cta' => $this->project_button_label,
                'service_cta' => $this->service_button_label,
                'form_submit' => $this->form_submit_label,
            ],
            'contact' => [
                'form_heading' => $this->contact_form_heading,
                'consent_text' => $this->contact_consent_text,
                'form_endpoint' => $this->form_endpoint,
                'turnstile_sitekey' => $this->turnstile_sitekey,
                'form_success_message' => $this->form_success_message,
                'find_me_options' => $this->find_me_options ?? [],
                'extra_service_options' => $this->extra_service_options ?? [],
            ],
            'footer' => [
                'text' => $this->footer_text,
            ],
            'seo' => [
                'title' => $this->seo_title,
                'description' => $this->seo_description,
                'keywords' => $this->seo_keywords,
                'og_image' => Media::url($this->og_image),
                'canonical_url' => $this->canonical_url,
            ],
            'blog_source_url' => $this->blog_source_url,
            'updated_at' => $this->updated_at?->toIso8601String(),
        ];
    }
}
