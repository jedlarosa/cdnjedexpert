<?php

namespace App\Http\Controllers\Jed;

use App\Http\Controllers\Controller;
use App\Models\ContactLink;
use App\Models\Feature;
use App\Models\Highlight;
use App\Models\MenuItem;
use App\Models\Project;
use App\Models\Section;
use App\Models\Service;
use App\Models\SiteSetting;
use Inertia\Inertia;
use Inertia\Response;

class Overview extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('Jed/Overview', [
            'site' => SiteSetting::current(),
            'counts' => [
                'menu_items' => MenuItem::query()->count(),
                'sections' => Section::query()->count(),
                'highlights' => Highlight::query()->count(),
                'features' => Feature::query()->count(),
                'projects' => Project::query()->count(),
                'services' => Service::query()->count(),
                'contact_links' => ContactLink::query()->count(),
            ],
            'api' => [
                'base' => url('/api/jed'),
                'endpoints' => [
                    'Site & Hero' => url('/api/jed/site'),
                    'Menu' => url('/api/jed/menu'),
                    'Sections' => url('/api/jed/sections'),
                    'Highlights' => url('/api/jed/highlights'),
                    'About Features' => url('/api/jed/features'),
                    'Projects' => url('/api/jed/projects'),
                    'Services' => url('/api/jed/services'),
                    'Contact Links' => url('/api/jed/contact-links'),
                ],
            ],
        ]);
    }
}
