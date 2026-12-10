<?php

namespace App\Http\Resources\Jed;

use App\Models\Section;
use App\Support\HtmlSanitizer;
use App\Support\Media;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin Section */
class SectionResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'key' => $this->key,
            'anchor' => $this->anchor,
            'title' => $this->title,
            'description' => HtmlSanitizer::clean($this->description),
            'icon' => Media::url($this->icon),
        ];
    }
}
