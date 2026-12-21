# Pesona Batik Pekalongan

Online catalog for a batik shop in Pekalongan, Indonesia. Customers browse products and order through a pre-filled WhatsApp message. The owner manages products, stock and shop details from an admin dashboard. The site itself is in Indonesian.

Built with Next.js 16 (App Router), React 19, MySQL/MariaDB and plain CSS.

## Features

**Storefront**
- Catalog with live search and filters for category, technique, size and price
- Cart and checkout with estimated shipping and payment choice, ending in a ready-to-send WhatsApp order
- Uniform and wholesale page with a quote form
- "Tanya via WhatsApp" form for questions and custom requests
- About page, size guide, care guide, FAQ, and contact page with a map
- Page metadata, sitemap, `robots.txt` and structured data for search engines

**Admin** (`/admin`)
- Add, edit and delete products, with photo upload
- Stock summary and low-stock list (5 pcs or fewer)
- Shop settings: WhatsApp number, address, opening hours, shipping rates, size guide, testimonials, clients and more
- Replace the homepage hero image, change password

There is no online payment processing or customer account. Orders are not stored in the database.

## Getting started

You need Node.js 20.9 or newer and a running MySQL or MariaDB server.

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create the database with sample products:

   ```bash
   mysql -u root -p < database.sql
   ```

   With XAMPP on Linux, use `/opt/lampp/bin/mysql -u root < database.sql`. Import the file only once: a second import duplicates the sample products and admin accounts.

   For a database created before December 2026, run `database-update.sql` once instead.

3. Create the config file, then fill it in (see [Configuration](#configuration)):

   ```bash
   cp .env.example .env.local
   ```

4. Start the development server and open <http://localhost:3000>:

   ```bash
   npm run dev
   ```

5. Log in at `/login` with `admin` / `admin123`, then change the password in **Pengaturan Toko** (`/admin/pengaturan`). `database.sql` also creates a second account, `owner` / `pekalongan123`. Change that one too, or delete it.

## Configuration

Set these in `.env.local`. The file is ignored by git.

| Variable | Default when empty | Purpose |
| :--- | :--- | :--- |
| `DB_HOST` | `localhost` | Database host |
| `DB_PORT` | `3306` | Database port |
| `DB_USER` | `root` | Database user |
| `DB_PASSWORD` | empty | Database password |
| `DB_NAME` | `db_batik` | Database name |
| `SITE_URL` | empty | Public domain without a trailing slash, for example `https://namatoko.com`. Used for canonical URLs, the sitemap and link previews. |
| `SESSION_SECRET` | random at each start | Signs the admin login cookie. When empty, every restart logs admins out. |

## Commands

| Command | What it does |
| :--- | :--- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm test` | Unit tests in `lib/` |

## Project structure

```text
app/                  Pages and routes
  admin/              Dashboard, product forms, settings, server actions
  assets/img/[name]/  Serves images from assets/img at runtime
  detail/[id]/        Product page and order form
  katalog/ keranjang/ seragam/ tentang/ panduan/ kontak/ login/ logout/
  sitemap.js robots.js
assets/css/style.css  All styles
assets/img/           Hero image and product photos, including uploads
components/           Shared UI (menu, footer, product card, forms)
lib/                  Database, sessions, passwords, WhatsApp, SEO helpers, tests
database.sql          Schema and sample data
database-update.sql   One-time update for older databases
```

## Deployment

1. Set `SITE_URL` and `SESSION_SECRET` (`openssl rand -hex 32`) in `.env.local` on the server.
2. Use a database user with a password and access to this database only, not `root`.
3. Change both default admin passwords.
4. Run `npm ci`, `npm run build`, then `npm start` behind an HTTPS reverse proxy that accepts uploads up to 20 MB.
5. Submit `https://your-domain/sitemap.xml` in Google Search Console.

Uploaded photos are written to `assets/img/`. The app needs a host with a persistent, writable disk, so serverless platforms such as Vercel will not keep uploads. Back up that folder together with the database.

## Documentation

- [PRD.md](PRD.md): scope, requirements and known gaps
- [DESIGN.md](DESIGN.md): visual design specification
