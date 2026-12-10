# Route List

Generated from `php artisan route:list`. Vendor/internal routes (`_boost`, `_inertia`, storage internals) are omitted.

Local base URL: `http://localhost:8080`  
Production base URL: `https://cdn.czar.dev`

---

## Public / Guest

| Method | URI | Name | Action | Middleware |
|---|---|---|---|---|
| GET, HEAD | `/` | `login` | `Auth\Login@showLoginForm` | `web`, `guest` |
| POST | `/login` | `login.submit` | `Auth\Login@login` | `web`, `guest` |
| GET, HEAD | `/up` | — | Health check closure | — |
| GET, HEAD | `/storage/{path}` | `storage.local` | Public storage symlink | — |
| GET, HEAD | `/{fallbackPlaceholder}` | — | Inertia 404 page | `web` |

---

## Authenticated Dashboard

All routes below require a logged-in user (`web`, `auth`).

### Overview & Users

| Method | URI | Name | Action |
|---|---|---|---|
| GET, HEAD | `/dashboard` | `dashboard` | `Dashboard@index` |
| GET, HEAD | `/crud` | `crud.index` | `CRUD@index` |
| GET, HEAD | `/crud/create` | `crud.create` | `CRUD@create` |
| POST | `/crud` | `crud.store` | `CRUD@store` |
| GET, HEAD | `/crud/{crud}` | `crud.show` | `CRUD@show` |
| GET, HEAD | `/crud/{crud}/edit` | `crud.edit` | `CRUD@edit` |
| PUT, PATCH | `/crud/{crud}` | `crud.update` | `CRUD@update` |
| DELETE | `/crud/{crud}` | `crud.destroy` | `CRUD@destroy` |
| POST | `/logout` | `logout` | `Auth\Login@logout` |

### czar.dev — Overview

| Method | URI | Name | Action |
|---|---|---|---|
| GET, HEAD | `/czar` | `czar.overview` | `Czar\Overview` |

### czar.dev — Profile

| Method | URI | Name | Action |
|---|---|---|---|
| GET, HEAD | `/czar/profile` | `czar.profile.edit` | `Czar\ProfileController@edit` |
| PUT | `/czar/profile` | `czar.profile.update` | `Czar\ProfileController@update` |

### czar.dev — Skills

| Method | URI | Name | Action |
|---|---|---|---|
| GET, HEAD | `/czar/skills` | `czar.skills.index` | `Czar\SkillController@index` |
| GET, HEAD | `/czar/skills/create` | `czar.skills.create` | `Czar\SkillController@create` |
| POST | `/czar/skills` | `czar.skills.store` | `Czar\SkillController@store` |
| GET, HEAD | `/czar/skills/{skill}/edit` | `czar.skills.edit` | `Czar\SkillController@edit` |
| PUT, PATCH | `/czar/skills/{skill}` | `czar.skills.update` | `Czar\SkillController@update` |
| DELETE | `/czar/skills/{skill}` | `czar.skills.destroy` | `Czar\SkillController@destroy` |

### czar.dev — Projects

| Method | URI | Name | Action |
|---|---|---|---|
| GET, HEAD | `/czar/projects` | `czar.projects.index` | `Czar\ProjectController@index` |
| GET, HEAD | `/czar/projects/create` | `czar.projects.create` | `Czar\ProjectController@create` |
| POST | `/czar/projects` | `czar.projects.store` | `Czar\ProjectController@store` |
| GET, HEAD | `/czar/projects/{project}/edit` | `czar.projects.edit` | `Czar\ProjectController@edit` |
| PUT, PATCH | `/czar/projects/{project}` | `czar.projects.update` | `Czar\ProjectController@update` |
| DELETE | `/czar/projects/{project}` | `czar.projects.destroy` | `Czar\ProjectController@destroy` |

### czar.dev — Recommendations

| Method | URI | Name | Action |
|---|---|---|---|
| GET, HEAD | `/czar/recommendations` | `czar.recommendations.index` | `Czar\RecommendationController@index` |
| GET, HEAD | `/czar/recommendations/create` | `czar.recommendations.create` | `Czar\RecommendationController@create` |
| POST | `/czar/recommendations` | `czar.recommendations.store` | `Czar\RecommendationController@store` |
| GET, HEAD | `/czar/recommendations/{recommendation}/edit` | `czar.recommendations.edit` | `Czar\RecommendationController@edit` |
| PUT, PATCH | `/czar/recommendations/{recommendation}` | `czar.recommendations.update` | `Czar\RecommendationController@update` |
| DELETE | `/czar/recommendations/{recommendation}` | `czar.recommendations.destroy` | `Czar\RecommendationController@destroy` |

### czar.dev — Experience

| Method | URI | Name | Action |
|---|---|---|---|
| GET, HEAD | `/czar/experiences` | `czar.experiences.index` | `Czar\ExperienceController@index` |
| GET, HEAD | `/czar/experiences/create` | `czar.experiences.create` | `Czar\ExperienceController@create` |
| POST | `/czar/experiences` | `czar.experiences.store` | `Czar\ExperienceController@store` |
| GET, HEAD | `/czar/experiences/{experience}/edit` | `czar.experiences.edit` | `Czar\ExperienceController@edit` |
| PUT, PATCH | `/czar/experiences/{experience}` | `czar.experiences.update` | `Czar\ExperienceController@update` |
| DELETE | `/czar/experiences/{experience}` | `czar.experiences.destroy` | `Czar\ExperienceController@destroy` |

---

## Public API

Base path: `/api/czar`  
Middleware: `api`, `throttle:120,1`  
CORS: enabled for all origins  
Cache: `public, max-age=60, stale-while-revalidate=300`

| Method | URI | Name | Action | Description |
|---|---|---|---|---|
| GET | `/api/czar` | `czar.index` | `Api\CzarController@index` | Full payload: profile, skills, stack, projects, recommendations, experience |
| GET | `/api/czar/profile` | `czar.profile` | `Api\CzarController@profile` | Profile only; 404 if no profile exists |
| GET | `/api/czar/skills` | `czar.skills` | `Api\CzarController@skills` | Core skills and stack |
| GET | `/api/czar/projects` | `czar.projects` | `Api\CzarController@projects` | Featured projects; add `?all=1` for all |
| GET | `/api/czar/recommendations` | `czar.recommendations` | `Api\CzarController@recommendations` | Client recommendations |
| GET | `/api/czar/experience` | `czar.experience` | `Api\CzarController@experience` | Work history |

### Aggregate response shape

```json
{
  "meta": {
    "generated_at": "2026-11-02T12:00:00+00:00",
    "updated_at": "2026-11-02T11:00:00+00:00"
  },
  "profile": {
    "name": "Czar",
    "position": "Developer",
    "summary": "…",
    "about": "<p>…</p>",
    "picture": "https://…",
    "thumbnail": "https://…",
    "testimonial": null,
    "email": "czargabadeveloper@gmail.com",
    "social": {
      "linkedin": "https://…"
    },
    "updated_at": "2026-11-02T11:00:00+00:00"
  },
  "skills": [
    { "name": "HTML", "percentage": 90, "group": "core" }
  ],
  "stack": [
    { "name": "Laravel", "percentage": null, "group": "stack" }
  ],
  "projects": [
    {
      "name": "Mydevhouse",
      "url": "https://mydevhouse.dev",
      "image": "https://…",
      "thumbnail": null,
      "description": null,
      "featured": true
    }
  ],
  "recommendations": [
    {
      "name": "Alyson White",
      "position": "Manager",
      "url": "https://…",
      "picture": "https://…",
      "message": "…"
    }
  ],
  "experience": [
    {
      "company": "Appetiser Apps",
      "location": "Australia",
      "role": "Marketing Team Lead Developer · Website / Server Administrator",
      "employment_type": "Full-time",
      "start_date": "2020-11",
      "end_date": "2024-12",
      "website": "https://appetiser.com.au",
      "description": "…",
      "responsibilities": ["…"],
      "technologies": ["WordPress", "PHP"]
    }
  ]
}
```
