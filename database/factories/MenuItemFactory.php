<?php

namespace Database\Factories;

use App\Models\MenuItem;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<MenuItem>
 */
class MenuItemFactory extends Factory
{
    public function definition(): array
    {
        $word = strtoupper(fake()->word());

        return [
            'label' => $word,
            'href' => '#'.strtolower($word),
            'is_active' => true,
            'sort_order' => 0,
        ];
    }
}
