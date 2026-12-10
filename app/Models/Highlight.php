<?php

namespace App\Models;

use App\Models\Concerns\HasMedia;
use App\Models\Concerns\Sortable;
use Database\Factories\HighlightFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Highlight extends Model
{
    /** @use HasFactory<HighlightFactory> */
    use HasFactory, HasMedia, Sortable;

    public const MEDIA = ['image'];

    protected $fillable = [
        'title',
        'description',
        'image',
        'is_active',
        'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'is_active' => 'boolean',
            'sort_order' => 'integer',
        ];
    }
}
