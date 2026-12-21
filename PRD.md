# Product Requirements Document (PRD)

**Project Name:** Pesona Batik Pekalongan (display brand: "Atelier Pekalongan")  
**Product:** Batik catalog with WhatsApp ordering, and an admin dashboard for the shop owner  
**Tech Stack:** Next.js 16 (App Router, JavaScript), React 19, MySQL/MariaDB through `mysql2`, native CSS  
**Last Updated:** 2026-12-21

This version replaces the original PRD, which specified a procedural PHP application for XAMPP. The PHP code has been removed and the site now runs on Next.js. The original text is in git history (`git show 1a4454c:PRD.md`). Setup and deployment steps are in [README.md](README.md), and the visual specification is in [DESIGN.md](DESIGN.md).

---

## 1. Overview

### A. Purpose

Let customers see what batik is available, at what price, and order it in a few steps through WhatsApp. Let the owner keep the catalog and shop details current without touching code.

### B. Users

| User | Needs |
| :--- | :--- |
| **Customer** | Compare motif, material, size, price and stock. Order or ask a question without creating an account. |
| **Shop owner / admin** | Manage products, photos, stock and shop information. Receive complete orders in WhatsApp. |

### C. Constraints

1. The public site and the admin dashboard are in Indonesian.
2. Styling uses native CSS in one file. No Bootstrap, Tailwind or jQuery.
3. Database table and column names stay in Indonesian (`pengguna`, `produk`, `pengaturan`).
4. SQL values from users are always passed as query parameters, never joined into the query string.

### D. Out of Scope

1. **Online payment processing.** The buyer picks QRIS, e-wallet or bank transfer at checkout, but the owner sends the payment details in the chat after confirming stock and shipping cost.
2. **Customer accounts.**
3. **Order storage.** The site does not save orders, names or addresses. The owner updates stock by hand.
4. **Public admin registration.** The old `register.php` was removed. New admin accounts are added directly in the database.

---

## 2. Routes and Project Structure

| Route | Access | Purpose |
| :--- | :--- | :--- |
| `/` | Public | Landing page: hero, best sellers, advantages, testimonials, how to order |
| `/katalog` | Public | Full catalog with search and filters for category, technique, size and price |
| `/detail/[id]` | Public | Product details and add-to-cart form |
| `/keranjang` | Public | Cart and checkout, sent through WhatsApp |
| `/seragam` | Public | Uniform and wholesale orders, with a quote form |
| `/tentang` | Public | Owner story, batik process, motifs, workshop photo, Batikmark |
| `/panduan` | Public | How to order, size guide, care guide and FAQ |
| `/kontak` | Public | Address, opening hours, contacts, map, directions |
| `/login`, `/logout` | Public | Admin session start and end |
| `/admin` | Admin | Dashboard: stock summary, hero image, product table |
| `/admin/create` | Admin | Add a product |
| `/admin/update/[id]` | Admin | Edit a product |
| `/admin/pengaturan` | Admin | Shop settings and password change |
| `/assets/img/[name]` | Public | Serves images at runtime, falls back to `default.jpg` |
| `/sitemap.xml`, `/robots.txt` | Public | Search engine files |

Code is split into `app/` (routes and server actions), `components/` (shared UI), `lib/` (data access and helpers) and `assets/` (CSS and images).

---

## 3. Database Schema (`database.sql`)

The database is `db_batik`. `database.sql` is the source of truth for exact column definitions and sample data.

| Table | Columns | Notes |
| :--- | :--- | :--- |
| `pengguna` | `id`, `username`, `password` | Admin accounts. The two seeded accounts use plain-text passwords until they are changed in the dashboard, which stores a salted scrypt hash. |
| `produk` | `id`, `nama_batik`, `kategori`, `jenis_motif`, `bahan`, `ukuran`, `harga`, `stok`, `gambar`, `deskripsi`, `teknik`, `terlaris`, `foto_model`, `foto_kain` | `harga` is whole rupiah. `ukuran` is a comma-separated list, for example `M, L, XL`. `gambar` is a file name in `assets/img/`. |
| `pengaturan` | `kunci`, `nilai` | Shop settings as key/value pairs. Built-in defaults apply until the owner saves the settings form, or if the table does not exist. |

Product categories are fixed in code: Kemeja Pria, Blouse Wanita, Kain Batik, Sarimbit.

---

## 4. Functional Requirements

### 4.1. Shared Components

* **Header:** menu drawer, brand name, and a "Tanya via WhatsApp" button on every page.
* **Footer:** address, opening hours, WhatsApp link and page links. Shop details come from the settings.
* **Consultation form ("Tanya via WhatsApp"):** collects name, motif and need, then opens WhatsApp with a pre-filled message. When opened from a product page, the product name is already filled in.
* **Call-to-action labels:** each label has one meaning across the site.

  | Label | Action |
  | :--- | :--- |
  | Lihat Koleksi | Opens the catalog |
  | Pesan via WhatsApp | Sends an order |
  | Minta Penawaran | Asks for a uniform or wholesale quote |
  | Tanya via WhatsApp | Asks a question |

### 4.2. Public Storefront Pages

* **Landing page (`/`)**
  * The hero states what is sold, the lowest in-stock price, and one primary button to the catalog.
  * Shows up to three products marked as best sellers in the dashboard, or the newest products when none is marked. Then four advantages, testimonials when the owner has added them, and the ordering steps.
* **Catalog (`/katalog`)**
  * Lists all products, in-stock first, then newest.
  * Each card shows photo, category, name, motif, material, size, stock and price, and links to the product page.
  * Shows a message when no product matches the search.
* **Product page (`/detail/[id]`) and WhatsApp checkout**
  * Shows photo, name, price, description, motif, material, sizes and stock.
  * Also shows technique, a model photo and a fabric close-up when available, and estimated shipping cost per region.
  * The order form asks for size and quantity. "Pesan Sekarang" opens the checkout, "Tambah ke Keranjang" stays on the page.
  * On mobile and tablet, a bar at the bottom of the screen shows the price and a link to the form.
  * When stock is 0, the order form is replaced by a "Tanya via WhatsApp" button.
  * An unknown product ID returns the not-found page.
* **Cart and checkout (`/keranjang`)**
  * The cart holds product ID, size and quantity in the browser's `localStorage`. Prices and stock always come from the database.
  * The form asks for name, address, region and payment method, and shows subtotal, estimated shipping and estimated total. Shipping counts 1 kg per 4 pieces.
  * An order above the available stock, counted per product across sizes, cannot be sent.
  * Submitting opens WhatsApp with the items, totals, payment method, name and address.
* **Uniform and wholesale (`/seragam`):** minimum order, process, production time, clients when filled in, and a quote form that opens WhatsApp.
* **About (`/tentang`):** owner story, workshop photo and Batikmark number when filled in, the three process stages, and the main motifs.
* **Guide (`/panduan`):** ordering steps, size guide, care instructions and FAQ. The shipping answer appears only when the owner has filled it in. The return answer uses a general text until then.
* **Contact (`/kontak`):** address, opening hours, WhatsApp, an embedded map, a map link, and email and Instagram when filled in.

### 4.3. Admin Authentication

* Login checks `username` and `password` against `pengguna`. A failed login shows one general error message.
* The session is an HMAC-signed, `httpOnly`, `sameSite=lax` cookie. `SESSION_SECRET` is the signing key.
* Every admin page and every admin action checks the session on the server and redirects to `/login` when it is missing or invalid.
* Changing a password requires the old password, a new one of at least 8 characters, and a matching confirmation.

### 4.4. Admin Dashboard

* **Dashboard:** number of products, total stock, stock value at selling price, and a restock list for products with 5 pcs or fewer.
* **Products:** create, edit and delete. Delete asks for confirmation. A product saved without a photo uses `default.jpg`; editing without a new photo keeps the current one.
* **Images:** accepts jpg, jpeg, png, webp and gif. The upload limit is 20 MB per request. Files are saved to `assets/img/` with a random prefix.
* **Hero image:** an upload replaces `assets/img/hero.jpg`.
* **Shop settings:** WhatsApp number, address and opening hours are required. Email, Instagram, shipping information, return policy, owner story, Batikmark, minimum order, production time, shipping rates, size guide, testimonials and clients are optional. Workshop and shop photos are uploaded on the same page. The WhatsApp number must be a valid Indonesian number and is stored in `62…` format.

---

## 5. UI/UX and Client-Side Behavior

### A. Visual Theme

`DESIGN.md` defines colors, typography, layout and components. Read it before changing the interface. Layouts must work from 390 px wide without horizontal scrolling.

### B. Client-Side Interactivity (`lib/script.js`)

1. **Live catalog search and filters (`/katalog`):** filters cards by name or motif text, category, technique, size and price.
2. **Cart and WhatsApp URL builder (`components/Keranjang.jsx`):** updates totals when quantity or region changes and builds the encoded `https://wa.me/` URL on submit.
3. **Delete confirmation (`/admin`):** asks "Yakin ingin menghapus data batik ini?" before deleting.

---

## 6. Non-Functional Requirements

### A. SEO

* Each public page has its own Indonesian title, description and canonical URL. Link previews include an image.
* Structured data: `ClothingStore` on the landing and contact pages, `Product` and `BreadcrumbList` on product pages.
* The sitemap lists all public pages and products. `/login` is `noindex`, and `/admin` is disallowed in `robots.txt`.
* Absolute URLs require `SITE_URL`.

### B. Performance

* Storefront photos go through `next/image`, which resizes and compresses them.
* Pages read the database on every request, so product and settings changes appear immediately.

### C. Privacy

* Order and consultation details are used only in the browser to build the WhatsApp message. They are not sent to or stored on the site's server.

### D. Testing

* `npm test` covers sessions, passwords, WhatsApp number formatting, SEO helpers, cart totals and list settings.

---

## 7. Known Gaps

These are not implemented. Items 1 to 4 should be resolved before launch.

1. The product photos are generated placeholders. Real photos are needed.
2. The seeded admin accounts have known passwords (`admin123`, `pekalongan123`).
3. Login has no limit on repeated attempts, and the session cookie does not set the `secure` flag or an expiry that the server enforces.
4. The owner still has to confirm the claims in the site copy: local artisans, natural soga dye and the Kampung Batik Kauman address. The default shipping rates, minimum order, production time and size guide in `lib/toko.js` are examples and must be replaced with real figures.
5. Product fields are checked only by the browser form. The server does not reject a negative price or stock.
6. There is no analytics, so clicks on the order and question buttons are not measured.
7. `DESIGN.md` describes an ID/EN language toggle and a fabric color switcher that the site does not have.
