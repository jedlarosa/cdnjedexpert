# syntax=docker/dockerfile:1

# ---- Frontend assets (Vite 7 needs Node 20.19+/22.12+) ----
# Assets are compiled here at build time and baked into the nginx image.
# There is no Node/Vite container in the running stack.
FROM node:22-alpine AS assets

WORKDIR /app
COPY . .
RUN npm ci && npm run build

# ---- PHP-FPM (OPcache, non-root) ----
# PHP 8.4 is required: locked packages need >=8.4.1 and config/database.php
# references Pdo\Mysql (added in 8.4).
FROM php:8.4-fpm AS production

ENV APP_ENV=production \
    APP_DEBUG=false

RUN apt-get update \
    && apt-get install -y --no-install-recommends libonig-dev unzip \
    && docker-php-ext-install pdo_mysql mbstring opcache \
    # FPM runs as www-data here, so the stock pool user/group are ignored anyway.
    && sed -i -e '/^user = /d' -e '/^group = /d' /usr/local/etc/php-fpm.d/www.conf \
    && rm -rf /var/lib/apt/lists/*

COPY docker/php/opcache.ini /usr/local/etc/php/conf.d/99-opcache.ini
COPY docker/php/zz-nonroot.conf /usr/local/etc/php-fpm.d/zz-nonroot.conf
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/html

COPY composer.json composer.lock ./
RUN composer install \
        --no-dev \
        --no-interaction \
        --no-scripts \
        --no-progress \
        --prefer-dist \
        --optimize-autoloader

COPY . .
COPY --from=assets /app/public/build ./public/build

RUN mkdir -p \
        storage/framework/cache/data \
        storage/framework/sessions \
        storage/framework/views \
        storage/logs \
        bootstrap/cache \
    # public/ is chowned so `php artisan storage:link` can create the symlink.
    && chown -R www-data:www-data storage bootstrap/cache public \
    && chmod +x docker/entrypoint.sh \
    && php artisan storage:link

COPY docker/entrypoint.sh /usr/local/bin/entrypoint
RUN chmod 755 /usr/local/bin/entrypoint

USER www-data

ENTRYPOINT ["entrypoint"]
CMD ["php-fpm", "-F"]

# ---- Edge: nginx with the built assets baked in ----
FROM nginx:alpine AS web

COPY docker/nginx/default.conf /etc/nginx/conf.d/default.conf
COPY --from=production /var/www/html/public /var/www/html/public
