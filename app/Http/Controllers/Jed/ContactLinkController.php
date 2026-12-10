<?php

namespace App\Http\Controllers\Jed;

use App\Http\Controllers\Controller;
use App\Models\ContactLink;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ContactLinkController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Jed/ContactLinks/Index', [
            'links' => ContactLink::query()->ordered()->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Jed/ContactLinks/Form', [
            'link' => new ContactLink(['is_active' => true, 'sort_order' => (int) ContactLink::query()->max('sort_order') + 1]),
            'mode' => 'create',
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        ContactLink::query()->create($this->validated($request));

        return redirect()->route('jed.contact-links.index')->with('success', 'Contact link created.');
    }

    public function edit(ContactLink $contactLink): Response
    {
        return Inertia::render('Jed/ContactLinks/Form', [
            'link' => $contactLink,
            'mode' => 'edit',
        ]);
    }

    public function update(Request $request, ContactLink $contactLink): RedirectResponse
    {
        $contactLink->update($this->validated($request));

        return redirect()->route('jed.contact-links.index')->with('success', 'Contact link updated.');
    }

    public function destroy(ContactLink $contactLink): RedirectResponse
    {
        $contactLink->delete();

        return redirect()->route('jed.contact-links.index')->with('success', 'Contact link deleted.');
    }

    public function reorder(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'ids' => ['required', 'array', 'min:1'],
            'ids.*' => ['integer', 'distinct', 'exists:contact_links,id'],
        ]);

        foreach ($validated['ids'] as $index => $id) {
            ContactLink::query()->whereKey($id)->update(['sort_order' => $index + 1]);
        }

        return back()->with('success', 'Contact link order updated.');
    }

    /**
     * @return array<string, mixed>
     */
    private function validated(Request $request): array
    {
        $validated = $request->validate([
            'label' => ['required', 'string', 'max:255'],
            'value' => ['required', 'string', 'max:255'],
            'url' => ['required', 'string', 'max:2048'],
            'is_active' => ['boolean'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
        ]);

        $validated['is_active'] = $request->boolean('is_active');
        $validated['sort_order'] = (int) ($validated['sort_order'] ?? 0);

        return $validated;
    }
}
