<?php

namespace App\Support;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

final class Media
{
    public static function url(?string $value): ?string
    {
        if (blank($value)) {
            return null;
        }

        if (Str::startsWith($value, ['http://', 'https://'])) {
            return $value;
        }

        return url(Storage::disk('public')->url($value));
    }

    public static function store(UploadedFile $file, string $folder): string
    {
        return $file->store($folder, 'public');
    }

    public static function delete(?string $value): void
    {
        if (blank($value) || Str::startsWith($value, ['http://', 'https://'])) {
            return;
        }

        Storage::disk('public')->delete($value);
    }
}
