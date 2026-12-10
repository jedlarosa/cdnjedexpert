<?php

namespace Database\Factories;

use App\Models\ContactLink;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<ContactLink>
 */
class ContactLinkFactory extends Factory
{
    public function definition(): array
    {
        return [
            'label' => fake()->words(2, true),
            'value' => fake()->domainName(),
            'url' => fake()->url(),
            'is_active' => true,
            'sort_order' => 0,
        ];
    }
}
