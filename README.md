# NusaPerpus REST API — Prisma + Express + SQLite

**Course:** Pemrograman Berbasis Platform (TI251)  
**Assignment:** Write Your Own REST API  
**Student ID:** 20250040207

This project provides three REST API resources — **Books**, **Categories**, and **Users** — using Express 5, Prisma ORM, and SQLite. Each resource supports GET, POST, and PUT operations. DELETE and GET-by-ID routes are also included.

## 1. Requirements

- Node.js (LTS recommended)
- npm
- Postman (for API testing)

## 2. Installation and setup

Open this project folder in VS Code and run these commands in the terminal:

```bash
npm install
```

Create your local `.env` file by copying `.env.example`:

**Windows PowerShell:**

```powershell
Copy-Item .env.example .env
```

Generate the Prisma Client:

```bash
npx prisma generate
```

Start the API:

```bash
npm run dev
```

The server should display `API running on http://localhost:3000`.

> The project ZIP includes the SQLite database used by this project. The database URL in `.env.example` points to `prisma/prisma/storage/dev.db`, matching the database file included in this ZIP. Keep this folder structure unchanged. The `.env` file is local and should not be uploaded to GitHub.

## 3. API base URL

```text
http://localhost:3000/api
```

The root health-check endpoint is `GET http://localhost:3000/`.

## 4. Resources and endpoints

| Resource | GET all | GET by ID | POST | PUT by ID | DELETE by ID |
|---|---|---|---|---|---|
| Books | `/books` | `/books/:id` | `/books` | `/books/:id` | `/books/:id` |
| Categories | `/categories` | `/categories/:id` | `/categories` | `/categories/:id` | `/categories/:id` |
| Users | `/users` | `/users/:id` | `/users` | `/users/:id` | `/users/:id` |

All routes are prefixed with `/api`.

## 5. Example request bodies

### Create a book — `POST /api/books`

```json
{
  "isbn": "9780132350884-TEST",
  "title": "Clean Code Testing Edition",
  "stock": 5,
  "categoryId": 1
}
```

### Update a book — `PUT /api/books/1`

```json
{
  "title": "Clean Code - Updated",
  "stock": 12
}
```

### Create a category — `POST /api/categories`

```json
{
  "name": "Software Testing"
}
```

### Update a category — `PUT /api/categories/1`

```json
{
  "name": "Programming and Software"
}
```

### Create a user — `POST /api/users`

```json
{
  "username": "testuser2026",
  "password": "testpass123",
  "phone": "081234567890"
}
```

### Update a user — `PUT /api/users/1`

```json
{
  "phone": "081234567891"
}
```

Use unique ISBN values, category names, and usernames when creating records. User passwords are hashed before storage and are not returned by the API.

## 6. Postman testing

Import `postman/NusaPerpus-Prisma-REST-API.postman_collection.json` into Postman. Start the API first, then run the GET, POST, and PUT requests for each resource. The collection uses `http://localhost:3000` as its base URL.

Expected successful status codes:

- GET: `200 OK`
- POST: `201 Created`
- PUT: `200 OK`

## 7. Project structure

```text
prisma-rest-api-20250040207/
├── prisma/
│   ├── migrations/
│   ├── prisma/storage/dev.db
│   └── schema.prisma
├── src/
│   ├── controllers/
│   ├── lib/
│   ├── middlewares/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── validators/
│   └── app.js
├── postman/
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## 8. Notes

- Prisma schema defines the `User`, `Book`, and `Category` models.
- Prisma Client is used by the service layer to perform database operations.
- Zod validates request bodies.
- The error middleware handles validation, duplicate-value, relation, and not-found errors.
- `.env` and `node_modules` are excluded from version control. The SQLite database file is included so the provided sample records are available when testing this project.
