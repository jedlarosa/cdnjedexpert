<?php

namespace App\Http\Controllers\Jed;

use App\Http\Controllers\Controller;
use App\Models\Section;
use App\Support\HtmlSanitizer;
use App\Support\Media;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SectionController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Jed/Sections/Index', [
            'sections' => Section::query()->ordered()->get(),
        ]);
    }

    public function edit(Section $section): Response
    {
        return Inertia::render('Jed/Sections/Form', [
            'section' => $section,
        ]);
    }

    public function update(Request $request, Section $section): RedirectResponse
    {
        $validated = $request->validate([
            'anchor' => ['nullable', 'string', 'max:255'],
            'title' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string', 'max:5000'],
            'icon' => ['nullable', 'string', 'max:2048'],
            'icon_file' => ['nullable', 'image', 'max:4096'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
        ]);

        if ($request->hasFile('icon_file')) {
            Media::delete($section->icon);
            $validated['icon'] = Media::store($request->file('icon_file'), 'jed/sections');
        }

        unset($validated['icon_file']);
        $validated['description'] = HtmlSanitizer::clean($validated['description'] ?? null);
        $validated['sort_order'] = (int) ($validated['sort_order'] ?? $section->sort_order);

        $section->update($validated);

        return redirect()->route('jed.sections.index')->with('success', 'Section updated.');
    }
}
