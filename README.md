<p align="center"><a href="https://laravel.com" target="_blank"><img src="https://raw.githubusercontent.com/laravel/art/master/logo-lockup/5%20SVG/2%20CMYK/1%20Full%20Color/laravel-logolockup-cmyk-red.svg" width="400" alt="Laravel Logo"></a></p>

## Local development

You’ll need Git, Go 1.27 or newer, Node.js (22.18+ on the 22.x line, 24.11+ on the 24.x line, or 26+), npm, and Docker with the Compose plugin. Start Docker before running the setup commands.

Clone Palmframe, install its dependencies, and generate a local application key:

```bash
git clone https://github.com/alexisbcz/palmframe.git
cd palmframe
go mod download
npm ci
cp .env.example .env
go run . key:generate
```

Start PostgreSQL, apply the database migrations, and launch the development servers:

```bash
docker compose up -d --wait
go run . migrate
npm run dev
```

Open [http://localhost:8000](http://localhost:8000). Leave `npm run dev` running while you work. It starts the Go server, the queue worker, and Vite with hot reload.

On subsequent runs, start PostgreSQL with `docker compose up -d --wait` and launch the app with `npm run dev`. Run `go run . migrate` again when you pull new migrations. Use `docker compose down` to stop PostgreSQL and keep your local database data.

## About Laravel

Laravel for Go is a full-stack web framework built for ambitious applications. We believe building software should be a productive, rewarding experience from day one. Laravel gives you everything you need out of the box by handling the foundational pieces of modern web development, such as:

- [Simple, fast routing engine](https://laravel.com/go/docs/routing).
- Expressive [request validation](https://laravel.com/go/docs/validation).
- Multiple back-ends for [session](https://laravel.com/go/docs/session) and [cache](https://laravel.com/go/docs/cache) storage.
- Expressive, intuitive [database ORM](https://laravel.com/go/docs/models).
- Database agnostic [schema migrations](https://laravel.com/go/docs/migrations).
- [Robust background job processing](https://laravel.com/go/docs/queues).
- [Concurrent task management](https://laravel.com/go/docs/tasks).
- [Durable, fault-tolerant workflows](https://laravel.com/go/docs/workflows).
- [Real-time event broadcasting](https://laravel.com/go/docs/broadcasting).
- Modern full-stack frontend integration with [Inertia](https://laravel.com/go/docs/inertia).

Laravel is accessible, powerful, and provides tools required for large, robust applications.

## Learning Laravel

Laravel for Go has extensive and thorough [documentation](https://laravel.com/go/docs), making it a breeze to get started with the framework. If you're new to Laravel for Go, start with the [installation guide](https://laravel.com/go/docs/installation).

## Code of Conduct

In order to ensure that the Laravel community is welcoming to all, please review and abide by the [Code of Conduct](https://laravel.com/docs/contributions#code-of-conduct).

## Security Vulnerabilities

If you discover a security vulnerability within Laravel, please send an e-mail to Taylor Otwell via [taylor@laravel.com](mailto:taylor@laravel.com). All security vulnerabilities will be promptly addressed.

## License

Laravel for Go is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).
