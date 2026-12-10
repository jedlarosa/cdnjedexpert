# baseplate-react

A Laravel starter kit ("baseplate") built with **Inertia.js + React 19** and **Tailwind CSS v4**. It ships with authentication, a dashboard, and a full CRUD example to build on.

## Stack

- PHP 8.4 / Laravel 13 (locked packages require `>=8.4.1`, so the Docker images use 8.4)
- Inertia.js (`@inertiajs/react`) with React 19
- Tailwind CSS v4 (via `@tailwindcss/vite`) + Vite 7
- MySQL (database: `baseplate2` — see `.env`)
- Docker: a single `cdn-prod` stack (nginx + PHP-FPM + OPcache + MySQL), used locally and on the server
- Pest for testing, Laravel Pint for formatting
- UI extras already installed: ApexCharts, FullCalendar, jsvectormap, flatpickr, dropzone

## Docker (the `cdn-prod` stack)

There is **one** compose file — `docker-compose.yml` — and its project name is `cdn-prod`. The same file runs locally for testing and on the server for deployment:

```
browser -> web (nginx) -> app (PHP-FPM 8.4 + OPcache, non-root)
                              |
                              v
                          db (MySQL 8.4, internal network only)
```

Only nginx publishes a port (`8080` by default); the database has no host port and PHP runs as `www-data`. Vite is only a build tool here — assets are compiled into the nginx image at build time, so there is no Node container in the running stack.

### 1. Create `.env` (once per clone)

`.env` is gitignored. Locally start from the dev defaults; on the server use the production template:

```bash
cp .env.example .env                # local
cp .env.production.example .env     # server — set APP_KEY and strong DB passwords
```

Values that matter:

```dotenv
APP_KEY=            # base64:... — generate with: openssl rand -base64 32
APP_URL=http://localhost:8080
DB_CONNECTION=mysql
DB_HOST=db          # compose sets this; never point it at 127.0.0.1
DB_PORT=3306
DB_DATABASE=baseplate2
DB_USERNAME=cdn
DB_PASSWORD=secret       # strong value on the server
DB_ROOT_PASSWORD=rootsecret
PROD_APP_PORT=8080       # host port nginx publishes
```

### 2. Start it

```bash
docker compose up -d --build     # build images, start web + app + db
docker compose ps                # app should be (healthy)
docker compose logs -f app       # migrations run automatically on boot
docker compose down              # stop, keep the database volume
```

Open **http://localhost:8080** — the only seeded account is `admin` / `admin`; create any other users from the **Users** screen.

| What | Where |
| --- | --- |
| App | <http://localhost:8080> |
| Health check | <http://localhost:8080/up> |
| Logs | `docker compose logs -f app` (or `web`, `db`) |

### 3. Seeding and Artisan

```bash
docker compose exec app php artisan db:seed --force   # idempotent demo users
docker compose exec app php artisan migrate
docker compose exec app php artisan tinker
```

MySQL is not published to the host, so reach it through the container:

```bash
docker compose exec db mysql -ucdn -p baseplate2
```

### 4. Rebuild after changes

PHP code and assets are compiled into the images, and OPcache runs with `validate_timestamps=0`, so a restart alone will not pick up changes:

```bash
docker compose up -d --build
```

For day-to-day coding without rebuilding, use the non-Docker workflow below (`composer dev`).

**Deploying to aaPanel at `cdn.czar.dev`?** Follow **[aapanel.md](aapanel.md)** — domain, SSL and reverse-proxy setup, updates, backups and troubleshooting are covered there.

## Getting started (without Docker)

```bash
composer setup   # composer install, .env, key:generate, migrate, npm install, npm run build
composer dev     # runs server + queue + vite concurrently
```

Or step by step:

```bash
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
npm install
npm run dev
```

Then open http://localhost:8000.

## Where to edit what

| What you want to change | Location |
| --- | --- |
| Routes / URLs | `routes/web.php` |
| Controllers | `app/Http/Controllers/` (`Auth/Login.php`, `Dashboard.php`, `CRUD.php`) |
| Models | `app/Models/` |
| Migrations & seeders | `database/migrations/`, `database/seeders/` |
| Eloquent factories | `database/factories/` |
| Pages (Inertia) | `resources/js/Pages/` — file name = page name (`Inertia::render('Crud/Index')` → `Pages/Crud/Index.jsx`) |
| Reusable UI components | `resources/js/Components/` |
| Page layouts | `resources/js/Layouts/` (`AuthenticatedLayout.jsx`, `GuestLayout.jsx`) |
| Theme / dark mode | `resources/js/lib/ThemeContext.jsx` |
| Chart configs | `resources/js/charts/options.js` |
| Global styles | `resources/css/style.css` (entry), `resources/css/app.css` |
| Images / static assets | `resources/assets/images/` |
| Blade shell (HTML root) | `resources/views/app.blade.php` |
| JS entry point | `resources/js/app.jsx` |
| Vite config / asset entry | `vite.config.js` |
| Middleware | `app/Http/Middleware/HandleInertiaRequests.php` (shared Inertia props) |
| App config | `config/`, `.env` |
| Tests | `tests/Feature/`, `tests/Unit/` |

### Routes at a glance

| URI | Name | Controller |
| --- | --- | --- |
| `GET /` | `login` | `Auth\Login@showLoginForm` (guest) |
| `POST /login` | `login.submit` | `Auth\Login@login` (guest) |
| `GET /dashboard` | `dashboard` | `Dashboard@index` (auth) |
| resource `/crud` | `crud.*` | `CRUD` resource (auth) |
| `POST /logout` | `logout` | `Auth\Login@logout` (auth) |
| fallback | — | renders `Errors/NotFound` (404) |

Adding a page = create a controller method returning `Inertia::render('MyPage')`, add the route in `routes/web.php`, and create `resources/js/Pages/MyPage.jsx`.

## Useful commands

```bash
composer dev        # serve + queue + vite (hot reload)
npm run dev         # vite only
npm run build       # production assets
composer test       # clear config + run tests
php artisan test --compact --filter=testName
vendor/bin/pint     # format PHP code
```

## Testing

Pest is set up in `tests/Pest.php`. Feature tests live in `tests/Feature/` (see `AuthAndCrudTest.php` for login + CRUD coverage).

Tests run against in-memory SQLite by default (see `phpunit.xml`). Pest lives in dev dependencies, so the production image cannot run it — use local PHP 8.4:

```bash
composer install && php artisan test --compact
```

### CI

`.gitlab-ci.yml` builds the production and nginx images, then runs the same Pest suite against a MySQL 8.4 service (the `DB_*` variables override the SQLite defaults) so the migrations are exercised on MySQL too.
