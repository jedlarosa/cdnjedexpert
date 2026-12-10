<?php

namespace Database\Factories;

use App\Models\SiteSetting;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<SiteSetting>
 */
class SiteSettingFactory extends Factory
{
    public function definition(): array
    {
        return [
            'full_name' => 'Jan Evan Dominic La Rosa',
            'brand_first_name' => 'Jan Evan',
            'brand_last_name' => 'Dominic La Rosa',
            'header_button_label' => 'Contact Me',
            'header_button_link' => '#contactme',
            'hero_marquee_text' => 'JAN EVAN DOMINIC LA ROSA',
            'hero_eyebrow' => 'Jan Evan Dominic La Rosa',
            'hero_headline' => 'Senior Expert Full Stack Developer & UI/UX Designer | Websites & Apps',
            'hero_button_label' => 'Book a Call',
            'hero_button_url' => 'https://calendly.com/cyberwrath14/30min',
            'hero_description' => fake()->sentence(16),
            'about_button_label' => 'Visit LinkedIn Profile',
            'about_button_url' => 'https://www.linkedin.com/in/jan-evan-dominic-la-rosa-b3951128/',
            'project_button_label' => 'Live Website',
            'service_button_label' => 'Book Now',
            'contact_form_heading' => "Let's Get in Touch",
            'contact_consent_text' => fake()->sentence(14),
            'form_submit_label' => 'Submit Form',
            'form_endpoint' => 'https://api.cyberwrath.tech/send-email.php',
            'turnstile_sitekey' => '0x4AAAAAACJTm88ipWsxCACL',
            'form_success_message' => 'Form submitted successfully!',
            'find_me_options' => ['Google', 'Upwork', 'Social Media'],
            'extra_service_options' => ['Email Marketing', 'SEO and SEM'],
            'footer_text' => 'Jan Evan Dominic La Rosa. All Rights Reserved.',
            'seo_title' => 'Jan Evan Dominic La Rosa: Freelance Full Stack Developer',
            'seo_description' => fake()->sentence(16),
            'canonical_url' => 'https://jed.expert/',
            'blog_source_url' => 'https://cyberwrath.tech/wp-json/wp/v2',
        ];
    }
}
