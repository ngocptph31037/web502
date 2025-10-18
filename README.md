
# Assignment 2 — React + TypeScript + Auth + CRUD

## Run
```bash
npm install
npm run dev
```

Copy `.env.example` to `.env` and set `VITE_API_URL` to your backend (Node.js + MongoDB).

## Features
- Auth (login/register) with JWT in localStorage, Axios Authorization header.
- Protected Admin routes: `/admin/products`, `/admin/categories`.
- Products List with search, category filter, min/max price, pagination.
- Product Detail with comments (add/delete by owner).
- Admin CRUD Products (modal add/edit, delete).
- Admin CRUD Categories (modal add/edit, delete).

## Expected API
- `POST /auth/login {email,password}` -> `{token, user}`
- `POST /auth/register {name,email,password}` -> `{token, user}`
- `GET /products?title&category&minPrice&maxPrice&page&limit`
- `POST /products`
- `PUT /products/:id`
- `DELETE /products/:id`
- `GET /products/:id`
- `GET /products/:id/comments?page&limit`
- `POST /products/:id/comments {content}`
- `DELETE /comments/:id`
- `GET /categories?page&limit`
- `POST /categories`
- `PUT /categories/:id`
- `DELETE /categories/:id`

Adjust field names if your backend differs.
//
VITE_API_URL=http://localhost:4000/api
