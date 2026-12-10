<?php

namespace App\Models;

use App\Models\Concerns\HasMedia;
use App\Models\Concerns\Sortable;
use Database\Factories\SectionFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Section extends Model
{
    /** @use HasFactory<SectionFactory> */
    use HasFactory, HasMedia, Sortable;

    public const MEDIA = ['icon'];

    protected $fillable = [
        'key',
        'anchor',
        'title',
        'description',
        'icon',
        'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'sort_order' => 'integer',
        ];
    }
}
