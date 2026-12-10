<?php

namespace App\Models;

use App\Models\Concerns\HasMedia;
use Database\Factories\SiteSettingFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SiteSetting extends Model
{
    /** @use HasFactory<SiteSettingFactory> */
    use HasFactory, HasMedia;

    public const MEDIA = ['logo', 'favicon', 'header_button_icon', 'hero_image', 'hero_video', 'about_image', 'og_image'];

    protected $guarded = ['id', 'created_at', 'updated_at'];

    protected function casts(): array
    {
        return [
            'find_me_options' => 'array',
            'extra_service_options' => 'array',
        ];
    }

    public static function current(): ?self
    {
        return static::query()->oldest('id')->first();
    }
}
