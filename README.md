# 欠片 Kakera

Your trusted anime collectibles store in Indonesia. Browse, wishlist, and discover the latest anime figures, nendoroids, and collectibles — all in one place.

🔗 **Live Demo:** [kakera-five.vercel.app](https://kakera-five.vercel.app)

## Screenshots

<table>
  <tr>
    <td align="center"><img src="./docs/home.png" width="400"/><br/><sub>Home</sub></td>
    <td align="center"><img src="./docs/products.png" width="400"/><br/><sub>Products</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="./docs/detail.png" width="400"/><br/><sub>Product Detail</sub></td>
    <td align="center"><img src="./docs/wishlist.png" width="400"/><br/><sub>Wishlist</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="./docs/login.png" width="400"/><br/><sub>Login</sub></td>
    <td align="center"><img src="./docs/register.png" width="400"/><br/><sub>Register</sub></td>
  </tr>
</table>

## Features

- **Home** — hero banner, store highlights, and featured products
- **Browse Products** — infinite scroll product listing with search by name
- **Product Detail** — product image, tags, price, stock status, and description
- **Wishlist** — save and manage favorite products (authenticated users only)
- **Auth** — register and login with JWT stored in cookie
- **Route Protection** — unauthenticated users redirected via `proxy.ts`

## Tech Stack

- **Framework:** Next.js 16.2.6 (App Router)
- **Language:** TypeScript
- **Database:** MongoDB (Native Driver)
- **Styling:** Tailwind CSS v4
- **Validation:** Zod
- **Auth:** JWT (stored in cookie), bcryptjs

## Project Structure

```
kakera/
├── app/
│   ├── layout.tsx              ← Root layout
│   ├── globals.css
│   ├── (auth)/
│   │   ├── layout.tsx
│   │   ├── login/
│   │   │   └── page.tsx        ← Login page (Client Component)
│   │   └── register/
│   │       └── page.tsx        ← Register page (Client Component)
│   ├── (main)/
│   │   ├── layout.tsx          ← Main layout + Navbar
│   │   ├── page.tsx            ← Home (Server Component)
│   │   ├── products/
│   │   │   ├── page.tsx        ← Product listing with infinite scroll
│   │   │   └── [id]/
│   │   │       └── page.tsx    ← Product detail
│   │   └── wishlist/
│   │       └── page.tsx        ← Wishlist (auth-gated)
│   └── api/
│       ├── auth/
│       │   ├── login/route.ts
│       │   └── register/route.ts
│       ├── products/
│       │   └── route.ts
│       └── wishlist/
│           └── route.ts
├── components/
├── lib/
│   ├── db.ts                   ← MongoDB connection
│   └── jwt.ts                  ← JWT helpers
├── models/                     ← Zod schemas
├── proxy.ts                    ← Auth middleware (replaces middleware.ts)
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB connection URI

### Installation

1. Clone the repository

```bash
git clone https://github.com/AhmadSerafu/kakera.git
cd kakera/kakera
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
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
