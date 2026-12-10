<?php

namespace App\Http\Controllers\Jed;

use App\Http\Controllers\Controller;
use App\Models\Service;
use App\Support\Media;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ServiceController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Jed/Services/Index', [
            'services' => Service::query()->ordered()->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Jed/Services/Form', [
            'service' => new Service(['is_active' => true, 'sort_order' => (int) Service::query()->max('sort_order') + 1]),
            'mode' => 'create',
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $this->validated($request);

        if ($request->hasFile('icon_file')) {
            $validated['icon'] = Media::store($request->file('icon_file'), 'jed/services');
        }

        unset($validated['icon_file']);

        Service::query()->create($validated);

        return redirect()->route('jed.services.index')->with('success', 'Service created.');
    }

    public function edit(Service $service): Response
    {
        return Inertia::render('Jed/Services/Form', [
            'service' => $service,
            'mode' => 'edit',
        ]);
    }

    public function update(Request $request, Service $service): RedirectResponse
    {
        $validated = $this->validated($request, $service);

        if ($request->hasFile('icon_file')) {
            Media::delete($service->icon);
            $validated['icon'] = Media::store($request->file('icon_file'), 'jed/services');
        }

        unset($validated['icon_file']);

        $service->update($validated);

        return redirect()->route('jed.services.index')->with('success', 'Service updated.');
    }

    public function destroy(Service $service): RedirectResponse
    {
        Media::delete($service->icon);
        $service->delete();

        return redirect()->route('jed.services.index')->with('success', 'Service deleted.');
    }

    public function reorder(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'ids' => ['required', 'array', 'min:1'],
            'ids.*' => ['integer', 'distinct', 'exists:services,id'],
        ]);

        foreach ($validated['ids'] as $index => $id) {
            Service::query()->whereKey($id)->update(['sort_order' => $index + 1]);
        }

        return back()->with('success', 'Service order updated.');
    }

    /**
     * @return array<string, mixed>
     */
    private function validated(Request $request, ?Service $service = null): array
    {
        $slugInput = trim((string) $request->input('slug', ''));
        if ($slugInput === '' && $request->filled('title')) {
            $request->merge(['slug' => Str::slug((string) $request->input('title'))]);
        }

        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'slug' => [
                'required',
                'string',
                'max:255',
                Rule::unique('services', 'slug')->ignore($service?->id),
            ],
            'icon' => ['nullable', 'string', 'max:2048'],
            'icon_file' => ['nullable', 'image', 'max:4096'],
            'description' => ['nullable', 'string', 'max:2000'],
            'form_title' => ['nullable', 'string', 'max:255'],
            'form_question' => ['nullable', 'string', 'max:500'],
            'is_active' => ['boolean'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
        ]);

        $validated['is_active'] = $request->boolean('is_active');
        $validated['sort_order'] = (int) ($validated['sort_order'] ?? 0);

        return $validated;
    }
}
