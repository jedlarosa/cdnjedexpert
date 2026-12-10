<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('site_settings', function (Blueprint $table) {
            $table->id();

            // Branding
            $table->string('full_name')->nullable();
            $table->string('brand_first_name')->nullable();
            $table->string('brand_last_name')->nullable();
            $table->string('logo')->nullable();
            $table->string('favicon')->nullable();

            // Header
            $table->string('header_button_label')->nullable();
            $table->string('header_button_link')->nullable();
            $table->string('header_button_icon')->nullable();

            // Hero
            $table->string('hero_marquee_text')->nullable();
            $table->string('hero_eyebrow')->nullable();
            $table->text('hero_headline')->nullable();
            $table->string('hero_button_label')->nullable();
            $table->text('hero_button_url')->nullable();
            $table->text('hero_image')->nullable();
            $table->string('hero_image_alt')->nullable();
            $table->text('hero_video')->nullable();
            $table->text('hero_description')->nullable();

            // About
            $table->text('about_image')->nullable();
            $table->string('about_image_alt')->nullable();
            $table->string('about_button_label')->nullable();
            $table->text('about_button_url')->nullable();

            // Projects + services
            $table->string('project_button_label')->nullable();
            $table->string('service_button_label')->nullable();

            // Contact + forms
            $table->string('contact_form_heading')->nullable();
            $table->text('contact_consent_text')->nullable();
            $table->string('form_submit_label')->nullable();
            $table->text('form_endpoint')->nullable();
            $table->string('turnstile_sitekey')->nullable();
            $table->string('form_success_message')->nullable();
            $table->json('find_me_options')->nullable();
            $table->json('extra_service_options')->nullable();

            // Footer
            $table->string('footer_text')->nullable();

            // SEO
            $table->string('seo_title')->nullable();
            $table->text('seo_description')->nullable();
            $table->text('seo_keywords')->nullable();
            $table->text('og_image')->nullable();
            $table->text('canonical_url')->nullable();

            // Blog
            $table->text('blog_source_url')->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('site_settings');
    }
};
