
# Inventory Management CRUD API

A simple **Node.js + Express + MongoDB** API to manage inventory items.
Built to learn backend fundamentals like CRUD operations, database interaction, environment configuration, and request logging with **morgan**.

---

## Why I Built It This Way

* I wanted a **simple, functional structure** that could scale later if needed.
* Separated **routes, controllers, and models** for clarity and easier maintenance.
* Used **MongoDB** for flexible document storage — works well with inventory items.
* Logging with **morgan** helps me see incoming requests while debugging.

---

## Folder Structure & Rationale

```
/config         # DB connection setup and configuration
/controllers    # Handles the logic for each API endpoint
/model          # Mongoose schemas for inventory items
/routes         # API routes mapped to controllers
index.js        # Entry point of the application
.gitignore      # Ignored files like .env and node_modules
package.json    # Project dependencies and scripts
README.md       # Documentation
```

**Why this way?**

* Keeping controllers separate from routes makes the code easier to read.
* Models are isolated for database logic.
* Config folder is for things that might grow (like connecting multiple DBs or adding middleware).
* It’s simple, works, and at 2 a.m., it made sense.

---

## Environment Variables

Create a `.env` file in the root directory with:

```
PORT=4000
MONGO_URI=your_mongodb_connection_string
```

* `PORT`: The port your server will run on locally
* `MONGO_URI`: Your MongoDB connection string

> **Note:** `.env` is in `.gitignore` so secrets are never pushed to GitHub.

---

## Running the Application Locally

1. Clone the repo:

```bash
git clone https://github.com/Babs-unique/Inventory-Management-CRUD-API-Express-MongoDB.git
cd Inventory-Management-CRUD-API-Express-MongoDB
```

2. Install dependencies:

```bash
npm install
```

3. Add `.env` (see above).

4. Start the server:

```bash
npm start
```

Or for development with auto-reload:

```bash
npm run dev
```

5. Visit `http://localhost:4000` (or your chosen port) to see the server running.

---

## API Endpoints

| Method | Endpoint          | Description                      |
| ------ | ----------------- | -------------------------------- |
| POST   | /api/users/addInventory        | Add a new inventory item         |
| GET    | /api/users/allInventory    | Get all inventory items          |
| GET    | /api/users/inventoryById/:id  | Get a single item by ID          |
| PUT    | /api/users/updateInventory/:id   | Update an existing item          |
| DELETE | /api/users//deleteInventory/:id   | Delete an inventory item         |
| GET    | /api/users/searchByName | Search items by name or category |

---

## Assumptions Made at 2 a.m.

* I assumed `req.query` was fine for searching items even if `req.params` might have been cleaner — it worked!
* I sometimes returned early with `res.status(...).json(...)` to avoid nested code — quick and practical.
* I used **simple validation** instead of a library like Joi, just to keep things moving while learning.

---

## Notes

* `.env` is ignored to protect secrets.
* Any sensitive keys (MongoDB URI, JWT secret) should be rotated if accidentally exposed.
* Structure is basic but can scale as you add more features like authentication, pagination, or additional models.

