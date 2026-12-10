<?php

use App\Models\ContactLink;
use App\Models\Feature;
use App\Models\Highlight;
use App\Models\MenuItem;
use App\Models\Project;
use App\Models\Section;
use App\Models\Service;
use App\Models\SiteSetting;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

beforeEach(function () {
    SiteSetting::factory()->create(['full_name' => 'Jan Evan Dominic La Rosa']);
    MenuItem::factory()->create(['label' => 'HOME', 'href' => '#home', 'sort_order' => 1]);
    MenuItem::factory()->create(['label' => 'HIDDEN', 'href' => '#hidden', 'is_active' => false, 'sort_order' => 2]);
    Section::factory()->create(['key' => 'about', 'anchor' => 'aboutme', 'title' => 'ABOUT ME']);
    Highlight::factory()->count(2)->create();
    Feature::factory()->count(2)->create();
    Project::factory()->create(['title' => 'Active Project', 'is_active' => true]);
    Project::factory()->create(['title' => 'Hidden Project', 'is_active' => false]);
    Service::factory()->create(['title' => 'Active Service', 'slug' => 'active-service', 'is_active' => true]);
    Service::factory()->create(['title' => 'Hidden Service', 'slug' => 'hidden-service', 'is_active' => false]);
    ContactLink::factory()->count(2)->create();
});

test('the aggregate endpoint returns the full published jed.expert payload', function () {
    $this->getJson('/api/jed')
        ->assertOk()
        ->assertJsonPath('site.full_name', 'Jan Evan Dominic La Rosa')
        ->assertJsonPath('sections.about.title', 'ABOUT ME')
        ->assertJsonCount(1, 'menu')
        ->assertJsonCount(2, 'highlights')
        ->assertJsonCount(2, 'features')
        ->assertJsonCount(1, 'projects')
        ->assertJsonCount(1, 'services')
        ->assertJsonCount(2, 'contact_links')
        ->assertJsonStructure([
            'meta' => ['generated_at', 'updated_at'],
            'site' => ['full_name', 'hero', 'about', 'buttons', 'contact', 'footer', 'seo'],
            'menu' => [['id', 'label', 'href']],
            'sections',
            'highlights' => [['id', 'title', 'description', 'image']],
            'features' => [['id', 'title', 'description']],
            'projects' => [['id', 'title', 'date', 'image', 'background', 'full_image', 'description', 'link']],
            'services' => [['id', 'title', 'slug', 'icon', 'description', 'form_title', 'form_question']],
            'contact_links' => [['id', 'label', 'value', 'url']],
        ]);
});

test('the api exposes cors and cache headers for the public vue frontend', function () {
    $response = $this->withHeaders(['Origin' => 'https://jed.expert'])
        ->getJson('/api/jed')
        ->assertOk()
        ->assertHeader('Access-Control-Allow-Origin', '*');

    expect($response->headers->get('Cache-Control'))
        ->toContain('public')
        ->toContain('max-age=60')
        ->toContain('stale-while-revalidate=300');
});

test('projects and services endpoints filter inactive items unless ?all=1 is passed', function () {
    $this->getJson('/api/jed/projects')
        ->assertOk()
        ->assertJsonCount(1)
        ->assertJsonMissing(['title' => 'Hidden Project']);

    $this->getJson('/api/jed/projects?all=1')
        ->assertOk()
        ->assertJsonCount(2)
        ->assertJsonFragment(['title' => 'Hidden Project']);

    $this->getJson('/api/jed/services')
        ->assertOk()
        ->assertJsonCount(1)
        ->assertJsonMissing(['title' => 'Hidden Service']);

    $this->getJson('/api/jed/services?all=1')
        ->assertOk()
        ->assertJsonCount(2)
        ->assertJsonFragment(['title' => 'Hidden Service']);
});

test('site endpoint returns 404 when no settings are published', function () {
    SiteSetting::query()->delete();

    $this->getJson('/api/jed/site')->assertNotFound();
});

test('the content seeder copies all referenced images and video to the public disk', function () {
    SiteSetting::query()->delete();
    Section::query()->delete();
    Highlight::query()->delete();
    Project::query()->delete();
    Service::query()->delete();

    \Illuminate\Support\Facades\Storage::fake('public');

    $this->seed(\Database\Seeders\JedContentSeeder::class);

    $disk = \Illuminate\Support\Facades\Storage::disk('public');
    $site = SiteSetting::current();

    foreach (SiteSetting::MEDIA as $field) {
        if ($site->{$field}) {
            expect($disk->exists($site->{$field}))->toBeTrue("Missing site media: {$site->{$field}}");
        }
    }

    foreach (Section::all() as $section) {
        expect($disk->exists($section->icon))->toBeTrue("Missing section icon: {$section->icon}");
    }

    foreach (Highlight::all() as $highlight) {
        expect($disk->exists($highlight->image))->toBeTrue("Missing highlight image: {$highlight->image}");
    }

    foreach (Project::all() as $project) {
        foreach (Project::MEDIA as $field) {
            expect($disk->exists($project->{$field}))->toBeTrue("Missing project media: {$project->{$field}}");
        }
    }

    foreach (Service::all() as $service) {
        expect($disk->exists($service->icon))->toBeTrue("Missing service icon: {$service->icon}");
    }
});
