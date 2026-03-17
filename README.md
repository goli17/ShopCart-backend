# ShopCart Backend

NestJS API with TypeORM and **PostgreSQL**. Used by the admin panel and homepage carousel.

## Setup

1. **PostgreSQL** – Ensure PostgreSQL is running and create a database (e.g. `shopcart`).

2. **Environment** – Copy `.env.example` to `.env` and set:

   - `POSTGRES_HOST`, `POSTGRES_PORT`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`
   - `PORT` (default 3002), `CORS_ORIGIN` (default http://localhost:3000)

3. **Install and run:**

```bash
cd backend
npm install
npm run start:dev
```

Runs at `http://localhost:3002`. All data is stored in PostgreSQL.

## Carousel API 

| Method | Path | Description |
|--------|------|-------------|
| GET | /carousel/slides | List all slides |
| POST | /carousel/slides | Create slide (body: src, alt, title?, subtitle?) |
| PATCH | /carousel/slides/:id | Partial update |
| PUT | /carousel/slides/:id | Full replace |
| DELETE | /carousel/slides/:id | Delete (204) |
| PUT | /carousel/slides/reorder | Reorder (body: { orderedIds: string[] }) |

## Product API

| Method | Path | Description |
|--------|------|-------------|
| GET | /products | List products (paginated: ?page=1&limit=10) |
| GET | /products/:id | Get one product (UUID) |
| POST | /products | Create product (body: title, description?, category?, price?, thumbnail?, stock?, brand?) |
| PATCH | /products/:id | Partial update |
| PUT | /products/:id | Full replace |
| DELETE | /products/:id | Delete (204) |
