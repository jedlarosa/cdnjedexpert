<?php

namespace App\Http\Controllers\Jed;

use App\Http\Controllers\Controller;
use App\Models\Highlight;
use App\Support\Media;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class HighlightController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Jed/Highlights/Index', [
            'highlights' => Highlight::query()->ordered()->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Jed/Highlights/Form', [
            'highlight' => new Highlight(['is_active' => true, 'sort_order' => (int) Highlight::query()->max('sort_order') + 1]),
            'mode' => 'create',
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $this->validated($request);

        if ($request->hasFile('image_file')) {
            $validated['image'] = Media::store($request->file('image_file'), 'jed/highlights');
        }

        unset($validated['image_file']);

        Highlight::query()->create($validated);

        return redirect()->route('jed.highlights.index')->with('success', 'Highlight created.');
    }

    public function edit(Highlight $highlight): Response
    {
        return Inertia::render('Jed/Highlights/Form', [
            'highlight' => $highlight,
            'mode' => 'edit',
        ]);
    }

    public function update(Request $request, Highlight $highlight): RedirectResponse
    {
        $validated = $this->validated($request);

        if ($request->hasFile('image_file')) {
            Media::delete($highlight->image);
            $validated['image'] = Media::store($request->file('image_file'), 'jed/highlights');
        }

        unset($validated['image_file']);

        $highlight->update($validated);

        return redirect()->route('jed.highlights.index')->with('success', 'Highlight updated.');
    }

    public function destroy(Highlight $highlight): RedirectResponse
    {
        Media::delete($highlight->image);
        $highlight->delete();

        return redirect()->route('jed.highlights.index')->with('success', 'Highlight deleted.');
    }

    public function reorder(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'ids' => ['required', 'array', 'min:1'],
            'ids.*' => ['integer', 'distinct', 'exists:highlights,id'],
        ]);

        foreach ($validated['ids'] as $index => $id) {
            Highlight::query()->whereKey($id)->update(['sort_order' => $index + 1]);
        }

        return back()->with('success', 'Highlight order updated.');
    }

    /**
     * @return array<string, mixed>
     */
    private function validated(Request $request): array
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string', 'max:2000'],
            'image' => ['nullable', 'string', 'max:2048'],
            'image_file' => ['nullable', 'image', 'max:4096'],
            'is_active' => ['boolean'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
        ]);

        $validated['is_active'] = $request->boolean('is_active');
        $validated['sort_order'] = (int) ($validated['sort_order'] ?? 0);

        return $validated;
    }
}
