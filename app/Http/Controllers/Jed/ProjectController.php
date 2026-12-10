<?php

namespace App\Http\Controllers\Jed;

use App\Http\Controllers\Controller;
use App\Models\Project;
use App\Support\Media;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProjectController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Jed/Projects/Index', [
            'projects' => Project::query()->ordered()->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Jed/Projects/Form', [
            'project' => new Project(['is_active' => true, 'sort_order' => (int) Project::query()->max('sort_order') + 1]),
            'mode' => 'create',
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $this->validated($request);

        foreach (Project::MEDIA as $field) {
            $fileKey = "{$field}_file";
            if ($request->hasFile($fileKey)) {
                $validated[$field] = Media::store($request->file($fileKey), 'jed/projects');
            }
            unset($validated[$fileKey]);
        }

        Project::query()->create($validated);

        return redirect()->route('jed.projects.index')->with('success', 'Project created.');
    }

    public function edit(Project $project): Response
    {
        return Inertia::render('Jed/Projects/Form', [
            'project' => $project,
            'mode' => 'edit',
        ]);
    }

    public function update(Request $request, Project $project): RedirectResponse
    {
        $validated = $this->validated($request);

        foreach (Project::MEDIA as $field) {
            $fileKey = "{$field}_file";
            if ($request->hasFile($fileKey)) {
                Media::delete($project->getAttribute($field));
                $validated[$field] = Media::store($request->file($fileKey), 'jed/projects');
            }
            unset($validated[$fileKey]);
        }

        $project->update($validated);

        return redirect()->route('jed.projects.index')->with('success', 'Project updated.');
    }

    public function destroy(Project $project): RedirectResponse
    {
        foreach (Project::MEDIA as $field) {
            Media::delete($project->getAttribute($field));
        }

        $project->delete();

        return redirect()->route('jed.projects.index')->with('success', 'Project deleted.');
    }

    public function reorder(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'ids' => ['required', 'array', 'min:1'],
            'ids.*' => ['integer', 'distinct', 'exists:projects,id'],
        ]);

        foreach ($validated['ids'] as $index => $id) {
            Project::query()->whereKey($id)->update(['sort_order' => $index + 1]);
        }

        return back()->with('success', 'Project order updated.');
    }

    /**
     * @return array<string, mixed>
     */
    private function validated(Request $request): array
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'completed_on' => ['nullable', 'date'],
            'image' => ['nullable', 'string', 'max:2048'],
            'image_file' => ['nullable', 'image', 'max:8192'],
            'background' => ['nullable', 'string', 'max:2048'],
            'background_file' => ['nullable', 'image', 'max:4096'],
            'full_image' => ['nullable', 'string', 'max:2048'],
            'full_image_file' => ['nullable', 'image', 'max:12288'],
            'description' => ['nullable', 'string', 'max:2000'],
            'link' => ['nullable', 'string', 'max:2048'],
            'is_active' => ['boolean'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
        ]);

        $validated['is_active'] = $request->boolean('is_active');
        $validated['sort_order'] = (int) ($validated['sort_order'] ?? 0);

        return $validated;
    }
}
