# E-Commerce Backend API

Express + MongoDB + JWT REST API

---

## Setup

```bash
cd server
npm install
cp .env.example .env     # fill in your MONGO_URI and JWT_SECRET
npm run seed             # creates admin user + 15 sample products
npm run dev              # starts server with nodemon on port 5000
```

---

## Test credentials (after seed)

| Role  | Email              | Password  |
|-------|--------------------|-----------|
| Admin | admin@example.com  | admin123  |
| User  | user@example.com   | user123   |

---

## API Reference

### Auth — `/api/auth`

| Method | Endpoint                   | Access    | Description             |
|--------|----------------------------|-----------|-------------------------|
| POST   | /api/auth/register         | Public    | Register new user       |
| POST   | /api/auth/login            | Public    | Login, returns JWT      |
| GET    | /api/auth/me               | Protected | Get logged-in user      |
| PUT    | /api/auth/updatepassword   | Protected | Change password         |

### Products — `/api/products`

| Method | Endpoint                       | Access    | Description                    |
|--------|--------------------------------|-----------|--------------------------------|
| GET    | /api/products                  | Public    | List all (search/filter/page)  |
| GET    | /api/products/:id              | Public    | Get single product             |
| POST   | /api/products                  | Admin     | Create product                 |
| PUT    | /api/products/:id              | Admin     | Update product                 |
| DELETE | /api/products/:id              | Admin     | Delete product                 |
| POST   | /api/products/:id/reviews      | Protected | Add a review                   |

#### Query params for GET /api/products
- `keyword` — search by name
- `category` — electronics | clothing | books | home | sports | other
- `minPrice` / `maxPrice`
- `page` (default 1), `limit` (default 12)

### Orders — `/api/orders`

| Method | Endpoint                    | Access    | Description              |
|--------|-----------------------------|-----------|--------------------------|
| POST   | /api/orders                 | Protected | Place new order          |
| GET    | /api/orders/myorders        | Protected | Get my orders            |
| GET    | /api/orders/:id             | Protected | Get single order         |
| DELETE | /api/orders/:id             | Protected | Cancel order (pending)   |
| GET    | /api/orders                 | Admin     | Get all orders           |
| PUT    | /api/orders/:id/status      | Admin     | Update order status      |

### Users — `/api/users`

| Method | Endpoint                | Access    | Description          |
|--------|-------------------------|-----------|----------------------|
| GET    | /api/users              | Admin     | Get all users        |
| GET    | /api/users/:id          | Admin     | Get single user      |
| PUT    | /api/users/profile      | Protected | Update own profile   |
| PUT    | /api/users/:id/role     | Admin     | Change user role     |
| DELETE | /api/users/:id          | Admin     | Delete user          |

---

## Request / Response examples

### Login
```
POST /api/auth/login
{ "email": "user@example.com", "password": "user123" }

→ { "success": true, "token": "eyJ...", "user": { ... } }
```

### Place order
```
POST /api/orders
Authorization: Bearer <token>
{
  "items": [{ "product": "<id>", "quantity": 2 }],
  "shippingAddress": { "street": "123 MG Road", "city": "Bhopal", "state": "MP", "zip": "462001" },
  "paymentMethod": "COD"
}
```

---

## Deployment (Render — free tier)

1. Push this `server/` folder to GitHub
2. Go to render.com → New Web Service → connect repo
3. Build command: `npm install`
4. Start command: `npm start`
5. Add environment variables: `MONGO_URI`, `JWT_SECRET`, `NODE_ENV=production`
6. Copy the Render URL → set as `REACT_APP_API_URL` in your frontend `.env`
