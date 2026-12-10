<?php

namespace App\Models\Concerns;

use App\Support\Media;

/**
 * Adds a "{field}_url" key to the serialized model for every media column
 * listed in the model's MEDIA constant, resolved through the public disk.
 */
trait HasMedia
{
    /**
     * @return list<string>
     */
    public static function mediaFields(): array
    {
        return defined(static::class.'::MEDIA') ? static::MEDIA : [];
    }

    public function mediaUrl(string $field): ?string
    {
        return Media::url($this->getAttribute($field));
    }

    /**
     * @return array<string, mixed>
     */
    public function toArray(): array
    {
        $array = parent::toArray();

        foreach (static::mediaFields() as $field) {
            $array["{$field}_url"] = $this->mediaUrl($field);
        }

        return $array;
    }
}
