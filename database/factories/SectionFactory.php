<?php

namespace Database\Factories;

use App\Models\Section;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Section>
 */
class SectionFactory extends Factory
{
    public function definition(): array
    {
        $key = fake()->unique()->slug(1);

        return [
            'key' => $key,
            'anchor' => $key,
            'title' => strtoupper($key),
            'description' => fake()->sentence(12),
            'sort_order' => 0,
        ];
    }
}
