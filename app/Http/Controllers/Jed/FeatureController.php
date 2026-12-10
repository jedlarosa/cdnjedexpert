<?php

namespace App\Http\Controllers\Jed;

use App\Http\Controllers\Controller;
use App\Models\Feature;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class FeatureController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Jed/Features/Index', [
            'features' => Feature::query()->ordered()->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Jed/Features/Form', [
            'feature' => new Feature(['is_active' => true, 'sort_order' => (int) Feature::query()->max('sort_order') + 1]),
            'mode' => 'create',
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        Feature::query()->create($this->validated($request));

        return redirect()->route('jed.features.index')->with('success', 'About feature created.');
    }

    public function edit(Feature $feature): Response
    {
        return Inertia::render('Jed/Features/Form', [
            'feature' => $feature,
            'mode' => 'edit',
        ]);
    }

    public function update(Request $request, Feature $feature): RedirectResponse
    {
        $feature->update($this->validated($request));

        return redirect()->route('jed.features.index')->with('success', 'About feature updated.');
    }

    public function destroy(Feature $feature): RedirectResponse
    {
        $feature->delete();

        return redirect()->route('jed.features.index')->with('success', 'About feature deleted.');
    }

    public function reorder(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'ids' => ['required', 'array', 'min:1'],
            'ids.*' => ['integer', 'distinct', 'exists:features,id'],
        ]);

        foreach ($validated['ids'] as $index => $id) {
            Feature::query()->whereKey($id)->update(['sort_order' => $index + 1]);
        }

        return back()->with('success', 'About feature order updated.');
    }

    /**
     * @return array<string, mixed>
     */
    private function validated(Request $request): array
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string', 'max:2000'],
            'is_active' => ['boolean'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
        ]);

        $validated['is_active'] = $request->boolean('is_active');
        $validated['sort_order'] = (int) ($validated['sort_order'] ?? 0);

        return $validated;
    }
}
