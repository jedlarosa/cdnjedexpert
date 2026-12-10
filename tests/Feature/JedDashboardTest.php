<?php

use App\Models\Project;
use App\Models\Service;
use App\Models\SiteSetting;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;

uses(RefreshDatabase::class);

beforeEach(function () {
    $this->withoutVite();
    $this->user = User::factory()->create(['role' => 'admin']);
});

test('guests cannot access the jed content console', function () {
    $this->get('/jed')->assertRedirect('/');
    $this->get('/jed/site')->assertRedirect('/');
    $this->get('/jed/projects')->assertRedirect('/');
});

test('authenticated admins can view the dashboard and jed content hub', function () {
    SiteSetting::factory()->create();

    $this->actingAs($this->user)
        ->get('/dashboard')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('Dashboard'));

    $this->actingAs($this->user)
        ->get('/jed')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('Jed/Overview'));
});

test('authenticated admins can update site settings', function () {
    SiteSetting::factory()->create();

    $this->actingAs($this->user)
        ->put('/jed/site', [
            'full_name' => 'Jed Expert Updated',
            'hero_headline' => 'Custom Full Stack Solutions',
            'find_me_options_text' => "Google\nLinkedIn",
            'extra_service_options_text' => "SEO\nAnalytics",
        ])
        ->assertRedirect('/jed/site');

    $site = SiteSetting::current();
    expect($site->full_name)->toBe('Jed Expert Updated');
    expect($site->find_me_options)->toBe(['Google', 'LinkedIn']);
    expect($site->extra_service_options)->toBe(['SEO', 'Analytics']);
});

test('authenticated admins can create, update, reorder, and delete projects', function () {
    $this->actingAs($this->user)
        ->post('/jed/projects', [
            'title' => 'New Portfolio Project',
            'completed_on' => '2026-01-15',
            'description' => 'Built with Vue and Laravel.',
            'link' => 'https://example.com',
            'is_active' => true,
            'sort_order' => 1,
        ])
        ->assertRedirect('/jed/projects');

    $project = Project::query()->where('title', 'New Portfolio Project')->firstOrFail();

    $second = Project::factory()->create(['sort_order' => 2]);

    $this->actingAs($this->user)
        ->patch('/jed/projects/reorder', [
            'ids' => [$second->id, $project->id],
        ])
        ->assertRedirect();

    expect($second->fresh()->sort_order)->toBe(1);
    expect($project->fresh()->sort_order)->toBe(2);

    $this->actingAs($this->user)
        ->delete("/jed/projects/{$project->id}")
        ->assertRedirect('/jed/projects');

    expect(Project::query()->whereKey($project->id)->exists())->toBeFalse();
});

test('authenticated admins can create a service with auto-generated slug', function () {
    $this->actingAs($this->user)
        ->post('/jed/services', [
            'title' => 'Cloud Architecture',
            'description' => 'Scalable VPS and Docker deployments.',
            'form_title' => 'Cloud Architecture Inquiry',
            'form_question' => 'What infrastructure do you need?',
            'is_active' => true,
        ])
        ->assertRedirect('/jed/services');

    $service = Service::query()->where('slug', 'cloud-architecture')->first();
    expect($service)->not->toBeNull();
    expect($service->form_question)->toBe('What infrastructure do you need?');
});
