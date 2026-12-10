<?php

namespace App\Http\Resources\Jed;

use App\Models\Service;
use App\Support\Media;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin Service */
class ServiceResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'slug' => $this->slug,
            'icon' => Media::url($this->icon),
            'description' => $this->description,
            'form_title' => $this->form_title ?: $this->title,
            'form_question' => $this->form_question,
            'is_active' => $this->is_active,
        ];
    }
}
