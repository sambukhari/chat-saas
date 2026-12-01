# Ezead Chat — v2

Laravel 12 with React 19 and Inertia 2. The existing portal URLs, authentication guards, database records, widget API, email delivery, and AI jobs are retained.

## Local setup

Requires PHP 8.2+, Composer, Node.js 22.12+, and SQLite (or a configured Laravel database).

```sh
composer install
npm ci
cp .env.example .env # only when .env does not exist
php artisan key:generate # only for a new environment
php artisan migrate
php artisan db:seed # optional demo accounts
php artisan storage:link
npm run build
php artisan serve --host=127.0.0.1 --port=8001
```

Set `APP_URL=http://127.0.0.1:8001` and `PHP_CLI_SERVER_WORKERS=4` in your local environment. Multiple PHP workers let SSE connections run alongside page and message requests on macOS/Linux.

For frontend development, run `npm run dev` in another terminal. For database-backed background jobs, also run `php artisan queue:listen --tries=1 --timeout=0`. The existing `composer run dev` command starts Laravel, the queue listener, logs, and Vite together on Laravel's default port 8000; match `APP_URL` to the port you use.

AI replies require `OPENAI_API_KEY` in `.env`. The default mail driver logs messages locally; configure a mail transport to deliver agent invitations and waiting-chat notifications.

## Demo portals

After seeding, the password for each account is `11223344`:

| Portal | URL | Email |
| --- | --- | --- |
| Admin | `/admin/login` | `admin@demo.com` |
| Company | `/company/login` | `company@demo.com` |
| Agent | `/agent/login` | `agent@demo.com` |

`/login` redirects to the working agent login. The public landing page includes the original marketing sections, carousel, FAQ, and a React chat demonstration.

## Deploy without Node.js on the server

Production frontend assets are committed in [public/build](public/build), including the Vite manifest, JavaScript chunks, stylesheets, and fonts. The server does not need Node.js or an npm build.

After pulling the `v2` branch into your existing server checkout:

```sh
git pull --ff-only origin v2
composer install --no-dev --optimize-autoloader
php artisan migrate --force
php artisan optimize:clear
php artisan config:cache
php artisan view:cache
```

Keep the server's existing `.env` and application key. Set `APP_ENV=production`, `APP_DEBUG=false`, and the production `APP_URL`. Point the web server document root at `public`. If a development `public/hot` file was uploaded, remove it so Laravel uses the committed manifest. Restart any long-running queue workers after deployment.

When frontend source changes, run `npm ci` and `npm run build` locally, then commit the updated `public/build` directory together with the source changes. Keep `public/hot`, `node_modules`, and `.env` out of Git.

## Frontend structure

- [React entry point](resources/js/app.jsx) initializes Inertia and loads pages on demand.
- [Pages](resources/js/Pages) contain role dashboards, login, CRUD forms, inbox, and chat.
- [Workspace layout](resources/js/Layouts/WorkspaceLayout.jsx) persists navigation across Inertia visits.
- [Shared components](resources/js/Components) provide forms, validation, tables, filtering, and pagination.
- [Agent event hook](resources/js/hooks/useAgentEvents.js) owns one SSE connection per workspace, reconnects, updates unread counts, and cleans up on logout. Conversations also poll for missed messages.
- [Styles](resources/css) retain the workspace and landing designs.
- [Inertia middleware](app/Http/Middleware/HandleInertiaRequests.php) shares the current portal identity, flash messages, and agent websites/unread counts.
- [Root template](resources/views/app.blade.php) boots React. Email templates remain Blade.
- [Embeddable widget](resources/widget/ezead-chat.js) remains a standalone JavaScript client so third-party websites do not need React or Inertia. Its script URL and API contracts are unchanged.

Forms use Inertia's form helper and existing Laravel validation. Authentication uses Laravel sessions and CSRF protection. Chat join/reply/leave/close requests retain their existing JSON endpoints. Website widget keys still enforce the configured domain.

The v2 migration adds nullable remember tokens to the three portal account tables; it preserves existing records. Run `php artisan migrate` when deploying this branch.

## Verification

```sh
php artisan test
npm run build
```

Feature tests cover all Inertia pages, each portal's login/logout, CRUD and invitation email delivery, active state updates, tenant isolation, unread messages, chat lifecycle, widget sessions, and AI job dispatch. AI dispatch is tested with a fake bus; live model responses require configured credentials.
