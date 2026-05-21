# 欠片 Kakera

Your trusted anime collectibles store in Indonesia. Browse, wishlist, and discover the latest anime figures, nendoroids, and collectibles — all in one place.

## Screenshots

| Home                     | Products                         |
| ------------------------ | -------------------------------- |
| ![Home](./docs/home.png) | ![Products](./docs/products.png) |

| Product Detail               | Wishlist                         |
| ---------------------------- | -------------------------------- |
| ![Detail](./docs/detail.png) | ![Wishlist](./docs/wishlist.png) |

| Login                      | Register                         |
| -------------------------- | -------------------------------- |
| ![Login](./docs/login.png) | ![Register](./docs/register.png) |

## Tech Stack

- **Framework:** Next.js 16.2.6 (App Router)
- **Database:** MongoDB (Native Driver)
- **Styling:** Tailwind CSS v4
- **Language:** TypeScript
- **Auth:** JWT (stored in cookie)
- **Validation:** Zod
- **Other:** React Toastify, React Infinite Scroll

## Features

- **Home** — hero banner, store highlights, and featured products
- **Browse Products** — infinite scroll product listing with search by name
- **Product Detail** — product image, tags, price, stock status, and description
- **Wishlist** — save and manage favorite products (authenticated users only)
- **Auth** — register and login with JWT stored in cookie
- **Route Protection** — unauthenticated users redirected via `proxy.ts`

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB connection URI

### Installation

1. Clone the repository

```bash
git clone https://github.com/AhmadSerafu/kakera.git
cd kakera
```

2. Install dependencies

```bash
npm install
```

3. Set up environment variables

```bash
cp .env-example .env
```

Fill in the following variables in `.env`:

```env
MONGOD_URI=
JWT_SECRET=
NEXT_PUBLIC_BASE_URL=
```

4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
