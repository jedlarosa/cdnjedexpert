#!/usr/bin/env sh
set -e

# Laravel reads its config from these; compose supplies them via env_file.
: "${DB_HOST:=db}"
: "${DB_PORT:=3306}"
export DB_HOST DB_PORT

echo "Waiting for MySQL at ${DB_HOST}:${DB_PORT} ..."
until php -r 'exit(@fsockopen(getenv("DB_HOST"), (int) getenv("DB_PORT")) ? 0 : 1);'; do
    sleep 2
done

php artisan migrate --force --no-interaction

if [ "${RUN_SEEDER:-false}" = "true" ]; then
    php artisan db:seed --force --no-interaction
fi

exec "$@"
