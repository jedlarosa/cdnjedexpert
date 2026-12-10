<?php

namespace App\Models;

use App\Models\Concerns\Sortable;
use Database\Factories\ContactLinkFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ContactLink extends Model
{
    /** @use HasFactory<ContactLinkFactory> */
    use HasFactory, Sortable;

    protected $fillable = [
        'label',
        'value',
        'url',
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
