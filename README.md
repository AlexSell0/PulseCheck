# PulseCheck

Локальное окружение PulseCheck: Laravel 13 / PHP 8.5, PostgreSQL 17, Redis 7 и Vue 3/Vite.

## Требования

- Docker Engine с Compose v2 или Docker Desktop с WSL 2.
- Исходный код Laravel и frontend в корне проекта (`artisan`, `composer.json`, `package.json`).

## Первый запуск

```bash
cp .env.pulsecheck.example .env.pulsecheck
docker compose up -d --build
```

Приложение будет доступно по адресу <http://localhost:8080>. PostgreSQL проброшен только на локальный порт `5433`; Redis доступен контейнерам внутри Docker-сети.

После появления исходников установите зависимости и подготовьте базу данных:

```bash
docker compose exec app composer install
docker compose exec app php artisan key:generate
docker compose exec app php artisan migrate --seed
```

Запустите dev-сервер Vite при необходимости:

```bash
docker compose --profile frontend up -d
```

Запустите worker очереди и планировщик Laravel:

```bash
docker compose --profile workers up -d
```

## Полезные команды

```bash
docker compose ps
docker compose logs -f app nginx postgres redis
docker compose down
```

`docker compose down` сохраняет данные PostgreSQL и Redis в Docker volumes. Для полного сброса локальных данных выполните `docker compose down -v`.

## Порты

- `8080` — Nginx / приложение.
- `5173` — Vite, при включенном профиле `frontend`.
- `5433` — PostgreSQL с привязкой только к `127.0.0.1`.

Если порт занят, измените его отображение в `docker-compose.yml`.

## Окружение и безопасность

Создайте собственный `.env.pulsecheck` из шаблона. Этот файл подключается как Laravel `.env` внутри контейнера и передается контейнеру PostgreSQL. Он игнорируется Git. Не добавляйте секреты в репозиторий и не открывайте порты базы данных или приложения в публичную сеть без отдельной production-конфигурации.

Текущая конфигурация предназначена для локальной разработки. Она не заменяет production-образ, HTTPS, секреты из защищенного хранилища, резервное копирование и внешнее управление процессами.
