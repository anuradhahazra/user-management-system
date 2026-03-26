# User Management REST API

A complete User Management REST API built with Node.js, Express, and SQLite using a clean modular architecture.

## Features

- Modular structure: `routes`, `controllers`, `models`, `config/db`, `middlewares`, `utils`
- SQLite database with `users` table
- Full CRUD operations for users
- Search, sort, order, and pagination in `GET /users`
- Input validation middleware for create/update APIs
- Consistent JSON response format:
  - `success`: boolean
  - `message`: string
  - `data`: object or `null`
- Uses `dotenv`, `cors`, and `morgan`
- Async/await and centralized error handling

## Project Structure

```txt
src/
  config/
    db.js
  controllers/
    userController.js
  middlewares/
    errorHandler.js
    validateUser.js
  models/
    userModel.js
  routes/
    userRoutes.js
  utils/
    response.js
  app.js
  server.js
```

## Setup Instructions

1. Install dependencies:

```bash
npm install
```

2. Create environment file:

```bash
copy .env.example .env
```

3. Start the server:

```bash
npm run dev
```

or:

```bash
npm start
```

Server runs on `http://localhost:5000` by default.

## API Endpoints

### 1) Get All Users

`GET /users`

Query params:

- `search` (optional): search by `name` or `email`
- `sort` (optional): `id`, `name`, `email`, `created_at` (default: `created_at`)
- `order` (optional): `asc` or `desc` (default: `desc`)
- `page` (optional): default `1`
- `limit` (optional): default `10`, max `100`

Example:

`GET /users?search=john&sort=name&order=asc&page=1&limit=5`

### 2) Get User by ID

`GET /users/:id`

### 3) Create User

`POST /users`

Body:

```json
{
  "name": "John Doe",
  "email": "john@example.com"
}
```

### 4) Update User

`PUT /users/:id`

Body:

```json
{
  "name": "John Updated",
  "email": "john.updated@example.com"
}
```

### 5) Delete User

`DELETE /users/:id`

## Response Format

Example success response:

```json
{
  "success": true,
  "message": "User fetched successfully",
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "created_at": "2026-03-26 05:00:00"
  }
}
```

Example error response:

```json
{
  "success": false,
  "message": "User not found",
  "data": null
}
```
