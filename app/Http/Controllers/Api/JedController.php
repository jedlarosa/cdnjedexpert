<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\Jed\ContactLinkResource;
use App\Http\Resources\Jed\FeatureResource;
use App\Http\Resources\Jed\HighlightResource;
use App\Http\Resources\Jed\MenuItemResource;
use App\Http\Resources\Jed\ProjectResource;
use App\Http\Resources\Jed\SectionResource;
use App\Http\Resources\Jed\ServiceResource;
use App\Http\Resources\Jed\SiteSettingResource;
use App\Models\ContactLink;
use App\Models\Feature;
use App\Models\Highlight;
use App\Models\MenuItem;
use App\Models\Project;
use App\Models\Section;
use App\Models\Service;
use App\Models\SiteSetting;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Http;

class JedController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $site = SiteSetting::current();

        $updatedAt = collect([
            $site?->updated_at,
            MenuItem::query()->max('updated_at'),
            Section::query()->max('updated_at'),
            Highlight::query()->max('updated_at'),
            Feature::query()->max('updated_at'),
            Project::query()->max('updated_at'),
            Service::query()->max('updated_at'),
            ContactLink::query()->max('updated_at'),
        ])
            ->filter()
            ->map(fn ($value): Carbon => Carbon::parse($value))
            ->max();

        $sections = Section::query()
            ->ordered()
            ->get()
            ->mapWithKeys(fn (Section $section): array => [
                $section->key => (new SectionResource($section))->resolve($request),
            ]);

        return $this->respond([
            'meta' => [
                'generated_at' => now()->toIso8601String(),
                'updated_at' => $updatedAt?->toIso8601String(),
            ],
            'site' => $site ? (new SiteSettingResource($site))->resolve($request) : null,
            'menu' => MenuItemResource::collection(MenuItem::query()->active()->ordered()->get())->resolve($request),
            'sections' => $sections,
            'highlights' => HighlightResource::collection(Highlight::query()->active()->ordered()->get())->resolve($request),
            'features' => FeatureResource::collection(Feature::query()->active()->ordered()->get())->resolve($request),
            'projects' => ProjectResource::collection(Project::query()->active()->ordered()->get())->resolve($request),
            'services' => ServiceResource::collection(Service::query()->active()->ordered()->get())->resolve($request),
            'contact_links' => ContactLinkResource::collection(ContactLink::query()->active()->ordered()->get())->resolve($request),
        ]);
    }

    public function site(): JsonResponse
    {
        $site = SiteSetting::current();

        abort_if($site === null, 404, 'No site settings have been published yet.');

        return $this->respond(new SiteSettingResource($site));
    }

    public function menu(): JsonResponse
    {
        return $this->respond(
            MenuItemResource::collection(MenuItem::query()->active()->ordered()->get())
        );
    }

    public function sections(Request $request): JsonResponse
    {
        $sections = Section::query()
            ->ordered()
            ->get()
            ->mapWithKeys(fn (Section $section): array => [
                $section->key => (new SectionResource($section))->resolve($request),
            ]);

        return $this->respond($sections);
    }

    public function highlights(): JsonResponse
    {
        return $this->respond(
            HighlightResource::collection(Highlight::query()->active()->ordered()->get())
        );
    }

    public function features(): JsonResponse
    {
        return $this->respond(
            FeatureResource::collection(Feature::query()->active()->ordered()->get())
        );
    }

    public function projects(Request $request): JsonResponse
    {
        $projects = Project::query()
            ->when(! $request->boolean('all'), fn ($query) => $query->active())
            ->ordered()
            ->get();

        return $this->respond(ProjectResource::collection($projects));
    }

    public function services(Request $request): JsonResponse
    {
        $services = Service::query()
            ->when(! $request->boolean('all'), fn ($query) => $query->active())
            ->ordered()
            ->get();

        return $this->respond(ServiceResource::collection($services));
    }

    public function contactLinks(): JsonResponse
    {
        return $this->respond(
            ContactLinkResource::collection(ContactLink::query()->active()->ordered()->get())
        );
    }

    /**
     * Proxy a WordPress REST API request through the CDN so the Vue blog
     * can fetch categories, posts, and media from one origin.
     */
    public function wordpressProxy(Request $request, string $path): JsonResponse
    {
        $base = rtrim(SiteSetting::current()?->blog_source_url ?: 'https://cyberwrath.tech/wp-json/wp/v2', '/');
        $cleanPath = ltrim($path, '/');

        $response = Http::withHeaders([
            'User-Agent' => 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36',
            'Referer' => 'https://jed.expert/',
            'Accept' => 'application/json',
        ])
            ->timeout(30)
            ->retry(2, 400, throw: false)
            ->get("{$base}/{$cleanPath}", $request->query());

        if ($response->failed()) {
            return response()->json([
                'message' => "Could not fetch WordPress resource (HTTP {$response->status()}).",
            ], $response->status() ?: 502);
        }

        return response()
            ->json($response->json() ?? [])
            ->header('Cache-Control', 'public, max-age=60, stale-while-revalidate=300')
            ->header('Access-Control-Allow-Origin', '*');
    }

    private function respond(mixed $data): JsonResponse
    {
        return response()
            ->json($data)
            ->header('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
    }
}
