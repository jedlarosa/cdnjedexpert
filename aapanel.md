# Deploy on aaPanel (beginner guide)

This puts the app on your server with Docker. You only need to copy-paste a few commands, then use aaPanel's **Docker** menu to check things.

What runs:

```
Internet -> Cloudflare -> aaPanel nginx (80/443) -> Docker nginx (127.0.0.1:8080) -> PHP app -> MySQL
```

The database stays inside Docker. Before the domain is set up you reach Docker nginx directly on port `8080`; once `https://cdn.czar.dev` works, only ports **80** and **443** need to stay open.

---

## Before you start

- aaPanel installed and you can log in.
- **Docker** installed: aaPanel → App Store → Docker. (If you see a **Docker** menu in the left sidebar, it is installed.)
- The domain `cdn.czar.dev` — its Cloudflare **A record already points at this server** (`217.216.38.111`). Used in Step 7.

---

## Step 1 — Open the Terminal

In aaPanel, left menu → **Terminal**. You will paste commands there. It runs as root, so no `sudo` is needed.

## Step 2 — Download the code

```bash
cd /www/wwwroot
git clone https://gitlab.com/czar.gaba/cdn.git cdn
cd cdn
```

## Step 3 — Create the settings file

```bash
cp .env.production.example .env
openssl rand -base64 32
```

The last command prints a random line like `k3Jd9...=`. Keep it.

Now open the file: aaPanel → **Files** → `/www/wwwroot/cdn/.env` → Edit, and change these four lines:

```dotenv
APP_KEY=base64:PASTE_THE_RANDOM_LINE_HERE
APP_URL=http://YOUR_SERVER_IP:8080
DB_PASSWORD=pick-a-strong-password
DB_ROOT_PASSWORD=pick-another-strong-password
```

Notes:
- `APP_KEY` = the word `base64:` **plus** the random line. No spaces.
- Leave `DB_HOST=db` alone. It is correct inside Docker.
- Save the file.

**`APP_KEY` must start with `base64:`.** If it is missing, the site loads but every page returns **500**, even though the containers say `healthy`. Example of a correct line:

```dotenv
APP_KEY=base64:ZmFrZS1rZXktZm9yLWlsbHVzdHJhdGlvbi1vbmx5LTMyYnl0ZXM=
```

If you already pasted the line without the prefix, fix it from the Terminal instead of the editor:

```bash
cd /www/wwwroot/cdn
sed -i 's|^APP_KEY=.*|APP_KEY=base64:PASTE_THE_RANDOM_LINE_HERE|' .env
grep '^APP_KEY' .env
```

Then recreate the app container so it reads the new value:

```bash
docker compose up -d --force-recreate app
```

## Step 4 — Start everything

```bash
docker compose up -d --build
```

The first time takes **3–5 minutes** (it downloads PHP, Node, MySQL and builds the app). Wait until the command finishes and returns to the prompt.

### Start over from scratch

You only need this if an earlier attempt went wrong (for example, the containers were deleted in aaPanel → **Docker → Container**, or the database was created with a password you no longer use). Run:

```bash
cd /www/wwwroot/cdn
docker compose down -v
docker compose up -d --build
```

`-v` **deletes the database volume** (`cdn-prod_db-data`) and the uploaded-files volume. That is fine on a first install with no real data, and it is the cleanest way to pick up a changed `DB_PASSWORD` / `DB_ROOT_PASSWORD` (MySQL only applies those when its volume is first created). Never use `-v` once real data exists.

If you only deleted the containers but kept the code and `.env`, this recreates all three containers with the current settings.

## Step 5 — Check that it works

```bash
docker compose ps
```

You want to see three containers and `healthy` next to `app` and `db`.

```bash
curl http://127.0.0.1:8080/up
curl -sS -o /dev/null -w 'HTTP %{http_code}\n' http://127.0.0.1:8080
```

The first command should print some text (a tiny HTML page). The second should print `HTTP 200`. Open **`http://YOUR_SERVER_IP:8080`** in your browser — you should see the login page.

Nothing loads? Open port 8080 in aaPanel → **Security** → add `8080`, then try again.

## Step 6 — Create the first login

```bash
docker compose exec app php artisan db:seed --force
```

Login with **admin / admin**, then change the password. Only the admin account is created — add other users from the **Users** screen.

---

## Where things are in the aaPanel Docker menu

| What you want | Where |
| --- | --- |
| See the server / containers running | **Docker → Overview** |
| See the 3 containers, start / stop / restart | **Docker → Container** |
| Read logs | **Docker → Container → Logs** (or `docker compose logs -f app`) |
| Open a terminal inside the app | **Docker → Container →** container name → **Terminal** |
| See the database volume | **Docker → Volume** (`cdn-prod_db-data`) |

Containers are named `cdn-prod-web-1` (nginx), `cdn-prod-app-1` (PHP) and `cdn-prod-db-1` (MySQL).

---

## Step 7 — Your domain + HTTPS (cdn.czar.dev)

The domain `cdn.czar.dev` uses Cloudflare, and its **A record already points at this server (217.216.38.111)**. Docker keeps serving on port `8080`; aaPanel's own nginx terminates HTTPS and reverse-proxies to it. Only ports **80** and **443** need to be open publicly.

Do the site setup first, then point the app at the domain.

### 7.1 — Create the aaPanel site and reverse proxy

1. aaPanel → **Website** → **Add site**.
   - Domain: `cdn.czar.dev`
   - PHP version: **static** (Docker handles PHP, not aaPanel)
   - Create.
2. Open the new site → **Reverse proxy** → **Add**:
   - Proxy name: `cdn-docker`
   - Target URL: `http://127.0.0.1:8080`
   - Send domain: `$host`
   - Save.

### 7.2 — Point the app at the domain

In the Terminal:

```bash
cd /www/wwwroot/cdn
sed -i 's|^APP_URL=.*|APP_URL=https://cdn.czar.dev|' .env
sed -i 's|^APP_DEBUG=.*|APP_DEBUG=false|' .env
grep -E '^(APP_ENV|APP_URL|APP_DEBUG)=' .env
docker compose up -d --force-recreate app
```

Expected: `APP_ENV=production`, `APP_URL=https://cdn.czar.dev`, `APP_DEBUG=false`.

> Until SSL is issued in 7.3, `https://` will not respond yet. That is fine — finish 7.3 next.

### 7.3 — Issue the certificate

1. aaPanel → **Website** → `cdn.czar.dev` → **SSL** → **Let's Encrypt** → apply.
2. Turn on **Force HTTPS**.

If Let's Encrypt fails validation, Cloudflare is blocking the challenge. In Cloudflare → **DNS**, set the `cdn` record to **DNS only** (grey cloud), issue the certificate, then turn the proxy back on (orange cloud).

### 7.4 — Cloudflare SSL mode

In Cloudflare → **SSL/TLS**:

- Set the mode to **Full (strict)**. The origin now has a real Let's Encrypt certificate, so this works and is the safest option.
- Do **not** use **Flexible**. Cloudflare would talk to the origin over plain HTTP, which causes redirect loops and broken links with `Force HTTPS`.

### 7.5 — Trust the proxy (needed behind Cloudflare + aaPanel nginx)

Behind a proxy, Laravel cannot tell that the original request was HTTPS unless it trusts the proxy. Open `bootstrap/app.php` and add this line inside `withMiddleware`:

```php
$middleware->trustProxies(at: '*');
```

So the closure looks like:

```php
->withMiddleware(function (Middleware $middleware): void {
    $middleware->trustProxies(at: '*');

    $middleware->web(append: [
        HandleInertiaRequests::class,
    ]);

    $middleware->redirectUsersTo('/dashboard');
    $middleware->redirectGuestsTo('/');
})
```

Because this is a code change, rebuild:

```bash
cd /www/wwwroot/cdn
docker compose up -d --build
```

### 7.6 — Verify

```bash
curl -sS -o /dev/null -w 'HTTP %{http_code}\n' https://cdn.czar.dev
docker compose logs --tail=20 app
```

You want `HTTP 200`. Then open **https://cdn.czar.dev** in the browser: no certificate warning, padlock visible, styling loaded, and no `http://` links in the page source. Log in with `admin` / `admin` and change the password.

### 7.7 — Close the direct port

Once the domain works, you no longer need to expose `8080` to the internet:

- aaPanel → **Security**: remove the `8080` rule (or restrict it to your own IP).
- Optionally bind it to localhost only by changing the `web` service in `docker-compose.yml`:

```yaml
    ports:
      - "127.0.0.1:${PROD_APP_PORT:-8080}:80"
```

Then `docker compose up -d`. aaPanel's reverse proxy still reaches `127.0.0.1:8080`; the rest of the internet cannot.

---

## Update the site later

```bash
cd /www/wwwroot/cdn
git pull
docker compose up -d --build
```

Always keep `--build`. A plain restart does not pick up new code, because the code is baked into the image.

## Back up the database

```bash
cd /www/wwwroot/cdn
docker compose exec -T db sh -c 'mysqldump -u root -p"$MYSQL_ROOT_PASSWORD" baseplate2' > ~/backup.sql
```

The password is read from the `db` container's own environment (`MYSQL_ROOT_PASSWORD`), so you do **not** need to export anything from `.env`.

Restore a backup (this overwrites current data):

```bash
docker compose exec -T db sh -c 'mysql -u root -p"$MYSQL_ROOT_PASSWORD" baseplate2' < ~/backup.sql
```

Your data lives in the Docker volume `cdn-prod_db-data`. `docker compose down` keeps it. `docker compose down -v` **deletes it**.

---

## If something is wrong

| What you see | What to do |
| --- | --- |
| Browser says "can't connect" | Port 8080 is blocked: aaPanel → **Security** → add `8080`. Also check `docker compose ps` — are the containers running? |
| `502 Bad Gateway` | The PHP container is still starting. Wait 30 seconds. Still bad? `docker compose logs app`. |
| `500` error page | Something in `.env` is wrong. The usual cause is `APP_KEY` without the `base64:` prefix — see Step 3. Check `docker compose exec app tail -n 30 storage/logs/laravel.log`. |
| Containers `healthy` but site is `500` | The healthcheck only tests that PHP-FPM is listening, not that Laravel boots. Fix `APP_KEY` (must start with `base64:`), then `docker compose up -d --force-recreate app`. |
| `storage/logs/laravel.log: No such file or directory` | The error happens before Laravel can log, or the fix was not applied. Re-check `grep '^APP_KEY' .env` and recreate the app container. |
| `port is already allocated` | Another program uses 8080. Change `PROD_APP_PORT=8090` in `.env`, then `docker compose up -d` again. |
| `permission denied ... docker.sock` | You are not root. Use aaPanel → **Terminal** (it is root). |
| Login page has no styling | Images need rebuilding: `docker compose up -d --build`. |
| `Access denied for user 'cdn'` | The database was created earlier with a different password. Set the old `DB_PASSWORD` back, or start fresh with `docker compose down -v` (**deletes all data**). |
| After `git pull` nothing changed | You forgot `--build`. |
| Cloudflare `521` / `522` / `524` | Cloudflare cannot reach the origin. Check aaPanel nginx is running, the site exists for `cdn.czar.dev`, and ports 80/443 are open. The Docker stack itself only listens on `127.0.0.1:8080`. |
| Cloudflare `525` / `526` (`SSL handshake failed`) | Cloudflare SSL mode is wrong. Use **Full (strict)** and make sure the Let's Encrypt certificate is installed in aaPanel (Step 7.3). Do not use **Flexible**. |
| Redirect loop / `ERR_TOO_MANY_REDIRECTS` | Cloudflare is set to **Flexible** while aaPanel forces HTTPS. Switch Cloudflare to **Full (strict)** and add `trustProxies(at: '*')` (Step 7.5). |
| `https://` works but links/assets use `http://` | `trustProxies(at: '*')` is missing in `bootstrap/app.php`, or you forgot `docker compose up -d --build` after adding it. |

Logs are your friend:

```bash
docker compose logs -f app     # PHP / Laravel
docker compose logs -f web     # nginx
docker compose logs -f db      # MySQL
```

Press `Ctrl+C` to stop watching logs.

---

## Optional: doing it from Docker → Compose (UI)

aaPanel's Compose page asks you to **paste** the compose text and the `.env` text, and it creates its own project folder. Because our file builds from the code folder, the pasted version needs a full path:

1. aaPanel → **Docker** → **Compose** → **Add Compose**.
2. **Compose Name**: `cdn-prod`
3. **Compose Content**: paste `docker-compose.yml`, but make two edits:
   - delete the first line `name: cdn-prod`
   - change `context: .` to `context: /www/wwwroot/cdn` (twice: once for `app`, once for `web`)
4. **`.env` Content**: paste the contents of `/www/wwwroot/cdn/.env`.
5. Create, then **Start**.

The Terminal method in Step 4 is simpler and always works — use this UI option only if you prefer buttons.
