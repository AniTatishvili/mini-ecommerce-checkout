# Mini E-Commerce Checkout

A full-stack e-commerce checkout application developed as a technical assignment for the Junior Software Engineer position at Lineate.

The application allows users to browse products, manage their shopping cart, and place orders while ensuring accurate pricing, inventory consistency, and reliable order processing.

## Features

### Frontend

- Product catalog with images, prices, and stock availability.
- Add and remove products from the shopping cart.
- Increase and decrease product quantities.
- Real-time subtotal and total calculation.
- Inventory-aware shopping cart.
- Checkout and order confirmation.
- Loading states and error handling.
- Responsive design for desktop and mobile devices.

### Backend

- RESTful API for products and orders.
- PostgreSQL database with Prisma ORM.
- Server-side price calculation.
- Order and order item persistence.
- Request validation using Zod.
- Inventory management.
- Order status management.
- Atomic database transactions.
- Transaction rollback on checkout failure.
- Concurrent purchase protection to prevent overselling.
- Centralized error handling.
- Automated integration tests.

## Technology Stack

### Frontend

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Zustand
- TanStack Query
- Axios

### Backend

- Node.js
- Express.js
- TypeScript
- Prisma ORM
- PostgreSQL
- Zod

### Testing and Infrastructure

- Vitest
- Supertest
- Docker
- Docker Compose
- Git and GitHub

## Project Structure

```text
mini-ecommerce-checkout/
├── frontend/
│   ├── app/
│   ├── components/
│   ├── hooks/
│   ├── services/
│   ├── store/
│   └── public/
├── backend/
│   ├── prisma/
│   │   ├── migrations/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── lib/
│   │   ├── middlewares/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── types/
│   │   └── validators/
│   └── tests/
├── docker-compose.yml
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

Make sure the following tools are installed:

- Node.js 22 or later
- npm
- Docker and Docker Compose
- Git

### 1. Clone the repository

```bash
git clone https://github.com/AniTatishvili/mini-ecommerce-checkout.git

cd mini-ecommerce-checkout
```

### 2. Start the PostgreSQL database

From the project root, run:

```bash
docker compose up -d
```

### 3. Configure the backend

Navigate to the backend directory and install dependencies:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/ecommerce?schema=public"
PORT=5000
CLIENT_URL=http://localhost:3000
```

Generate the Prisma client:

```bash
npx prisma generate
```

Apply database migrations:

```bash
npx prisma migrate deploy
```

Seed the database with sample products:

```bash
npm run seed
```

Start the backend development server:

```bash
npm run dev
```

The backend will be available at:

http://localhost:5000

### 4. Configure the frontend

Open a separate terminal and navigate to the frontend directory:

```bash
cd frontend
npm install
```

Create a `.env.local` file and configure the API base URL:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

Open the application:

http://localhost:3000

## API Endpoints

| Method | Endpoint          | Description                 |
| ------ | ----------------- | --------------------------- |
| GET    | `/api/health`     | Check API health            |
| GET    | `/api/products`   | Retrieve available products |
| POST   | `/api/orders`     | Create a new order          |
| GET    | `/api/orders/:id` | Retrieve an order by ID     |

### Create Order Example

**Request**

```http
POST /api/orders
Content-Type: application/json
```

```json
{
  "items": [
    {
      "productId": "a0000000-0000-4000-8000-000000000001",
      "quantity": 2
    }
  ]
}
```

**Example Response**

```json
{
  "id": "d4e15ddd-7a41-42ef-b2f0-a9d99d9053da",
  "subtotal": "179.98",
  "total": "179.98",
  "status": "CONFIRMED",
  "items": [
    {
      "productId": "a0000000-0000-4000-8000-000000000001",
      "quantity": 2,
      "unitPrice": "89.99"
    }
  ]
}
```

### HTTP Status Codes

| Status | Description                |
| ------ | -------------------------- |
| 200    | Successful request         |
| 201    | Order successfully created |
| 400    | Invalid request data       |
| 404    | Product or order not found |
| 409    | Insufficient product stock |
| 500    | Internal server error      |

## Database Design

The application uses three main database models:

### Product

Stores product information, price, image URL, and available inventory.

### Order

Stores order information, subtotal, total, status, and timestamps.

### OrderItem

Stores individual purchased products, quantities, and unit prices at the time of purchase.

Relationships:

```text
Order   1 ──────── N OrderItem
Product 1 ──────── N OrderItem
```

## Technical Decisions

### Server-Side Price Calculation

The backend retrieves product prices directly from the database instead of trusting prices provided by the client.

Prisma Decimal is used for monetary calculations to avoid floating-point precision issues.

### Atomic Transactions

Order creation and inventory updates are executed within a single Prisma transaction.

If any operation fails, all database changes within the transaction are rolled back, ensuring data consistency.

### Concurrency Protection

Inventory updates use a conditional database operation that checks whether sufficient stock is available before decreasing the quantity.

This prevents overselling when multiple customers attempt to purchase the same product concurrently.

### Transaction Rollback

If an order contains multiple products and one product has insufficient stock, the entire transaction is rolled back.

No incomplete orders or partial inventory changes are persisted.

### State Management

Zustand manages client-side shopping cart state, while TanStack Query handles server-state management, API requests, caching, and data invalidation.

### Request Validation

Zod validates incoming order requests, including:

- Valid product UUIDs.
- Positive integer quantities.
- Non-empty carts.
- Duplicate product prevention.
- Quantity limits.

## Testing

The backend includes automated integration tests using Vitest and Supertest.

Tests run against a dedicated PostgreSQL test database to avoid modifying application data.

### Set Up the Test Database

Ensure the Docker database container is running.

Create a separate test database:

```bash
docker exec -it ecommerce-db psql -U postgres -c "CREATE DATABASE ecommerce_test;"
```

Create a `.env.test` file inside the backend directory:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/ecommerce_test?schema=public"
NODE_ENV=test
```

Apply migrations and seed the test database.

For Windows PowerShell:

```powershell
$env:DATABASE_URL="postgresql://postgres:postgres@localhost:5432/ecommerce_test?schema=public"

npx prisma migrate deploy

npm run seed

Remove-Item Env:DATABASE_URL
```

For Linux or macOS:

```bash
export DATABASE_URL="postgresql://postgres:postgres@localhost:5432/ecommerce_test?schema=public"

npx prisma migrate deploy

npm run seed

unset DATABASE_URL
```

### Run Tests

From the backend directory:

```bash
npm test
```

Run tests in watch mode:

```bash
npm run test:watch
```

### Test Coverage

| Test Suite   |  Tests | Result     |
| ------------ | -----: | ---------- |
| Health API   |      1 | Passed     |
| Products API |      2 | Passed     |
| Orders API   |     15 | Passed     |
| **Total**    | **18** | **Passed** |

The integration tests cover:

- API health check.
- Product retrieval.
- Successful order creation.
- Accurate price calculation.
- Inventory updates.
- Empty cart validation.
- Insufficient stock validation.
- Negative and zero quantity validation.
- Duplicate product validation.
- Invalid and nonexistent product IDs.
- Orders containing multiple products.
- Order and order item persistence.
- Order retrieval.
- Transaction rollback.
- Concurrent purchase protection.

## Production Build

### Backend

```bash
cd backend
npm run build
npm start
```

### Frontend

```bash
cd frontend
npm run build
npm start
```

### Frontend Code Quality

```bash
npm run lint
npx tsc --noEmit
```

## Future Improvements

- User authentication and authorization.
- Customer order history.
- Payment gateway integration.
- Product search and filtering.
- Order cancellation and inventory restoration.
- Frontend unit and end-to-end tests.
- CI/CD pipeline.

## Author

**Ani Tatishvili**

GitHub: https://github.com/AniTatishvili

Developed as a technical assignment for Lineate.
