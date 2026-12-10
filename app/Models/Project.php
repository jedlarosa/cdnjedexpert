<?php

namespace App\Models;

use App\Models\Concerns\HasMedia;
use App\Models\Concerns\Sortable;
use Database\Factories\ProjectFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    /** @use HasFactory<ProjectFactory> */
    use HasFactory, HasMedia, Sortable;

    public const MEDIA = ['image', 'background', 'full_image'];

    protected $fillable = [
        'title',
        'completed_on',
        'image',
        'background',
        'full_image',
        'description',
        'link',
        'is_active',
        'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'completed_on' => 'date',
            'is_active' => 'boolean',
            'sort_order' => 'integer',
        ];
    }
}
