# Mock Forge

A lightweight, zero-cost, local-first API mocking utility for Node.js. Define a JSON schema and spin up a fully functional REST API with realistic fake data in seconds.

---

## Features

- **Zero-config** – drop a `schema.json` in your project root and run
- **Realistic data** – powered by [Faker.js](https://fakerjs.dev/) for lifelike random values
- **Full CRUD** – auto-generated `GET`, `POST`, `PUT`, `DELETE` endpoints for every resource
- **CORS enabled** – works seamlessly with any local React, Vue, Svelte, or vanilla frontend
- **In-memory store** – fast, no database setup, state resets on restart
- **Multi-resource** – define multiple APIs in a single schema file

---

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or later

---

## Setup

```bash
# 1. Install dependencies
npm install

# 2. (Optional) Edit schema.json to match your API shape
#    A default one is provided out of the box

# 3. Start the server
npm start
```

The server starts on **http://localhost:5050**.

---

## Schema Configuration

Create a `schema.json` in your project root (a boilerplate is already included).

### Single resource

```json
{
  "resource": "users",
  "count": 15,
  "fields": {
    "id": "uuid",
    "name": "fullName",
    "email": "email",
    "avatar": "avatar",
    "joinedAt": "pastDate"
  }
}
```

### Multiple resources

Pass an array of resource definitions:

```json
[
  {
    "resource": "users",
    "count": 20,
    "fields": {
      "id": "uuid",
      "name": "fullName",
      "email": "email"
    }
  },
  {
    "resource": "products",
    "count": 10,
    "fields": {
      "id": "uuid",
      "name": "word",
      "price": "price",
      "inStock": "boolean"
    }
  }
]
```

---

## Supported Field Types

| Type            | Description               | Example output                  |
|-----------------|---------------------------|---------------------------------|
| `uuid`          | UUID v4                   | `a1b2c3d4-...`                  |
| `fullName`      | Full person name          | `John Smith`                    |
| `firstName`     | First name only           | `Jane`                          |
| `lastName`      | Last name only            | `Doe`                           |
| `email`         | Email address             | `jane.doe@example.com`          |
| `username`      | Username                  | `jane.doe87`                    |
| `avatar`        | Avatar image URL          | `https://avatars.githubusercontent.com/...` |
| `url`           | Random URL                | `https://example.com/...`       |
| `phone`         | Phone number              | `(555) 123-4567`                |
| `pastDate`      | Date in the past          | `2024-03-15`                    |
| `futureDate`    | Date in the future        | `2027-11-02`                    |
| `recentDate`    | Recent date               | `2026-05-20`                    |
| `boolean`       | `true` or `false`         | `true`                          |
| `number`        | Random integer            | `42`                            |
| `price`         | Price string              | `19.99`                         |
| `word`          | Single word               | `sunt`                          |
| `text`          | Short sentence            | `Lorem ipsum dolor sit amet.`   |
| `paragraph`     | Multi-sentence paragraph  | `Lorem ipsum...`                |
| `city`          | City name                 | `New York`                      |
| `country`       | Country name              | `Canada`                        |
| `streetAddress` | Street address            | `123 Main St`                   |
| `zipCode`       | Postal / ZIP code         | `10001`                         |
| `company`       | Company name              | `Globex Inc`                    |
| `jobTitle`      | Job title                 | `Senior Engineer`               |

---

## API Endpoints

For a resource named `users`, the following routes are created:

| Method   | Endpoint             | Description            |
|----------|----------------------|------------------------|
| `GET`    | `/api/users`         | List all records       |
| `GET`    | `/api/users/:id`     | Get a single record    |
| `POST`   | `/api/users`         | Create a new record    |
| `PUT`    | `/api/users/:id`     | Update a record        |
| `DELETE` | `/api/users/:id`     | Delete a record        |

---

## Examples

### curl

```bash
# List all users
curl http://localhost:5050/api/users

# Get a single user (replace :id with an actual UUID)
curl http://localhost:5050/api/users/a1b2c3d4-...

# Create a user
curl -X POST http://localhost:5050/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Alice", "email": "alice@example.com"}'

# Update a user
curl -X PUT http://localhost:5050/api/users/a1b2c3d4-... \
  -H "Content-Type: application/json" \
  -d '{"name": "Alice Updated"}'

# Delete a user
curl -X DELETE http://localhost:5050/api/users/a1b2c3d4-...
```

### fetch (browser / frontend)

```js
// List all users
const users = await fetch('http://localhost:5050/api/users').then(r => r.json());

// Get a single user
const user = await fetch('http://localhost:5050/api/users/a1b2c3d4-...').then(r => r.json());

// Create a user
const newUser = await fetch('http://localhost:5050/api/users', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: 'Alice', email: 'alice@example.com' }),
}).then(r => r.json());

// Update a user
const updated = await fetch('http://localhost:5050/api/users/a1b2c3d4-...', {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: 'Alice Updated' }),
}).then(r => r.json());

// Delete a user
await fetch('http://localhost:5050/api/users/a1b2c3d4-...', { method: 'DELETE' });
```

---

## 🛠️ Credits & Attribution
- **Tool Creator:** Somser Ali ([@soms3r](https://github.com/soms3r))
- **Special Thanks:** Tasneem Bin Ahsan ([@TBAhsan](https://github.com/TBAhsan))
- **Sponsor:** [tlogz.com](https://tlogz.com)
