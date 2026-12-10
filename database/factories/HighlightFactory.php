<?php

namespace Database\Factories;

use App\Models\Highlight;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Highlight>
 */
class HighlightFactory extends Factory
{
    public function definition(): array
    {
        return [
            'title' => strtoupper(fake()->words(2, true)),
            'description' => fake()->sentence(12),
            'is_active' => true,
            'sort_order' => 0,
        ];
    }
}
