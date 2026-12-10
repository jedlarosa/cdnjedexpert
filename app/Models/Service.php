<?php

namespace App\Models;

use App\Models\Concerns\HasMedia;
use App\Models\Concerns\Sortable;
use Database\Factories\ServiceFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Service extends Model
{
    /** @use HasFactory<ServiceFactory> */
    use HasFactory, HasMedia, Sortable;

    public const MEDIA = ['icon'];

    protected $fillable = [
        'title',
        'slug',
        'icon',
        'description',
        'form_title',
        'form_question',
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
