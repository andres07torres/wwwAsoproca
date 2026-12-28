#!/bin/sh
set -e

mkdir -p /var/www/html/var/cache /var/www/html/var/log

if [ -d /var/www/public_build ]; then
    mkdir -p /var/www/html/public/build
    rm -rf /var/www/html/public/build/*
    cp -a /var/www/public_build/. /var/www/html/public/build/
fi

chown -R www-data:www-data /var/www/html/var

php bin/console cache:clear --no-interaction
chown -R www-data:www-data /var/www/html/var

exec "$@"
