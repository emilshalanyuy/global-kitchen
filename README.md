# The Global Kitchen API

A RESTful backend API for managing a digital cookbook, built with Node.js, Express, and MongoDB.

## Tech Stack

- **Runtime:** Node.js (v18+)
- **Framework:** Express.js
- **Database:** MongoDB (Atlas or Local) via Mongoose
- **Configuration:** dotenv

## Features

- Full CRUD for recipes (Create, Read, Update, Delete)
- Filter recipes by category
- Schema-level validation (required fields, enums, min values)
- Indexed fields (`category`, `title`) for fast lookups
- Proper BSON types (Number for cookingTime, Date for timestamps)
- Global error handler (ValidationError, CastError, 404s)
- Async/await throughout — non-blocking I/O
- 3-Tier Architecture: Routes → Controllers → Services → Models

## Project Structure

```
src/
├── app.js                  # Entry point
├── config/
│   └── db.js               # Single shared DB connection
├── routes/
│   └── recipe.routes.js
├── controllers/
│   └── recipe.controller.js
├── services/
│   └── recipe.service.js
├── models/
│   └── recipe.model.js
└── middleware/
    └── errorHandler.js
```

## Installation & Setup

1. Clone the repository:
   ```bash
   git clone [your-repo-url]
   cd global-kitchen
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory:
   ```
   PORT=3000
   MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/global-kitchen
   ```

4. Start the server:
   ```bash
   # Production
   npm start

   # Development (auto-restarts on file changes — Node 18+)
   npm run dev
   ```

## API Endpoints

| Method | Endpoint        | Description                          |
|--------|-----------------|--------------------------------------|
| GET    | /recipes        | Get all recipes (filter by category) |
| GET    | /recipes/:id    | Get a single recipe                  |
| POST   | /recipes        | Create a new recipe                  |
| PATCH  | /recipes/:id    | Update specific fields               |
| DELETE | /recipes/:id    | Delete a recipe                      |

### Filter by category
```
GET /recipes?category=Dinner
```

### Example POST body
```json
{
  "title": "Spaghetti Carbonara",
  "ingredients": ["spaghetti", "eggs", "pancetta", "parmesan", "black pepper"],
  "instructions": "Boil pasta. Fry pancetta. Mix eggs and cheese. Combine off heat.",
  "cookingTime": 25,
  "difficulty": "Medium",
  "category": "Dinner"
}
```

### Valid values

- **difficulty:** `Easy` | `Medium` | `Hard`
- **category:** `Breakfast` | `Lunch` | `Dinner` | `Dessert` | `Snack` | `Drink`
- **cookingTime:** positive number (in minutes)
