# Stage 1: Install PHP dependencies with Composer
FROM php:8.4-cli-alpine AS composer_builder

WORKDIR /app

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

RUN apk add --no-cache \
    icu-dev \
    libzip-dev \
    && docker-php-ext-install -j"$(nproc)" intl zip

COPY composer.json composer.lock symfony.lock ./
RUN composer install --no-dev --prefer-dist --no-progress --no-interaction --no-scripts

COPY bin ./bin
COPY config ./config
COPY public ./public
COPY src ./src
COPY templates ./templates
COPY translations ./translations
COPY .env ./

RUN composer dump-autoload --no-dev --optimize --classmap-authoritative


# Stage 2: Build frontend assets with Node 22 and Vite
FROM node:22-alpine AS assets_builder

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY vite.config.js ./
COPY assets ./assets
COPY public ./public

RUN npm run build


# Stage 3: Final PHP-FPM production image
FROM php:8.4-fpm-alpine AS app_php

WORKDIR /var/www/html

RUN apk add --no-cache \
    icu-libs \
    libpq \
    libzip \
    && apk add --no-cache --virtual .build-deps \
    $PHPIZE_DEPS \
    icu-dev \
    postgresql-dev \
    libzip-dev \
    && docker-php-ext-install -j"$(nproc)" intl pdo_pgsql pgsql zip opcache \
    && pecl install apcu \
    && docker-php-ext-enable apcu \
    && apk del .build-deps

COPY docker/php/php.ini /usr/local/etc/php/conf.d/99-app.ini
COPY docker/php/opcache.ini /usr/local/etc/php/conf.d/99-opcache.ini
COPY docker/php/docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh
RUN sed -i 's/\r$//' /usr/local/bin/docker-entrypoint.sh \
    && chmod +x /usr/local/bin/docker-entrypoint.sh

COPY --from=composer_builder /app /var/www/html
COPY --from=assets_builder /app/public/build /var/www/html/public/build
COPY --from=assets_builder /app/public/build /var/www/public_build

RUN mkdir -p var/cache var/log \
    && chown -R www-data:www-data var

ENTRYPOINT ["/usr/local/bin/docker-entrypoint.sh"]
CMD ["php-fpm"]
