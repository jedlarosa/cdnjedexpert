<?php

namespace App\Http\Controllers\Jed;

use App\Http\Controllers\Controller;
use App\Models\MenuItem;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class MenuItemController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Jed/Menu/Index', [
            'items' => MenuItem::query()->ordered()->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Jed/Menu/Form', [
            'item' => new MenuItem(['is_active' => true, 'sort_order' => (int) MenuItem::query()->max('sort_order') + 1]),
            'mode' => 'create',
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        MenuItem::query()->create($this->validated($request));

        return redirect()->route('jed.menu.index')->with('success', 'Menu item created.');
    }

    public function edit(MenuItem $menuItem): Response
    {
        return Inertia::render('Jed/Menu/Form', [
            'item' => $menuItem,
            'mode' => 'edit',
        ]);
    }

    public function update(Request $request, MenuItem $menuItem): RedirectResponse
    {
        $menuItem->update($this->validated($request));

        return redirect()->route('jed.menu.index')->with('success', 'Menu item updated.');
    }

    public function destroy(MenuItem $menuItem): RedirectResponse
    {
        $menuItem->delete();

        return redirect()->route('jed.menu.index')->with('success', 'Menu item deleted.');
    }

    public function reorder(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'ids' => ['required', 'array', 'min:1'],
            'ids.*' => ['integer', 'distinct', 'exists:menu_items,id'],
        ]);

        foreach ($validated['ids'] as $index => $id) {
            MenuItem::query()->whereKey($id)->update(['sort_order' => $index + 1]);
        }

        return back()->with('success', 'Menu order updated.');
    }

    /**
     * @return array<string, mixed>
     */
    private function validated(Request $request): array
    {
        $validated = $request->validate([
            'label' => ['required', 'string', 'max:255'],
            'href' => ['required', 'string', 'max:2048'],
            'is_active' => ['boolean'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
        ]);

        $validated['is_active'] = $request->boolean('is_active');
        $validated['sort_order'] = (int) ($validated['sort_order'] ?? 0);

        return $validated;
    }
}
