<?php

namespace App\Http\Resources\Jed;

use App\Models\Project;
use App\Support\Media;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin Project */
class ProjectResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'date' => $this->completed_on?->format('m / d / Y'),
            'completed_on' => $this->completed_on?->format('Y-m-d'),
            'image' => Media::url($this->image),
            'background' => Media::url($this->background),
            'full_image' => Media::url($this->full_image),
            'description' => $this->description,
            'link' => $this->link,
            'is_active' => $this->is_active,
        ];
    }
}
