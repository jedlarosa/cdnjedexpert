<?php

namespace Database\Factories;

use App\Models\Project;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Project>
 */
class ProjectFactory extends Factory
{
    public function definition(): array
    {
        return [
            'title' => fake()->company(),
            'completed_on' => fake()->date(),
            'description' => fake()->sentence(14),
            'link' => fake()->url(),
            'is_active' => true,
            'sort_order' => 0,
        ];
    }
}
