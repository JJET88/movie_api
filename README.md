🎬 Movies API

A RESTful API for managing movies built with Express.js and mysql2 (no ORM).
The API connects to a TiDB MySQL-compatible database and is deployed on Vercel.

This API allows frontend applications (such as Flutter apps) to:

📄 Retrieve movie lists

🔍 View movie details

➕ Add new movies

✏️ Update movie information

🗑 Delete movies

Example movies in the database include:

Inception

The Matrix

Interstellar

🌐 Live API
https://movie-api-one-rosy.vercel.app

Movies endpoint:
https://movie-api-one-rosy.vercel.app/movies

🧱 Tech Stack
| Technology | Purpose               |
| ---------- | --------------------- |
| Node.js    | Backend runtime       |
| Express.js | Web framework         |
| mysql2     | Database driver       |
| TiDB       | Cloud database        |
| Vercel     | Deployment platform   |
| CORS       | Cross-origin requests |

📂 Project Structure
api_movies
│
├── db.js
├── index.js
├── schema.sql
├── seed.sql
├── .env
│
└── routes
     └── movies.js
📦 Data Model
Movie Object

{
  "id": 1,
  "name": "Inception",
  "detail": "A thief who steals corporate secrets through dream-sharing technology.",
  "coverimage": "https://example.com/inception.jpg",
  "view": 120,
  "rating": 9,
  "created_at": "2026-03-16T12:00:00.000Z"
}

| Field      | Type     | Description          |
| ---------- | -------- | -------------------- |
| id         | integer  | Movie ID             |
| name       | string   | Movie title          |
| detail     | string   | Movie description    |
| coverimage | string   | Image URL            |
| view       | number   | View count           |
| rating     | number   | Movie rating         |
| created_at | datetime | Record creation time |

📡 API Endpoints

Base route:  /movies

| Method | Endpoint    | Description      |
| ------ | ----------- | ---------------- |
| GET    | /movies     | Get all movies   |
| GET    | /movies/:id | Get movie by ID  |
| POST   | /movies     | Create new movie |
| PUT    | /movies/:id | Update movie     |
| DELETE | /movies/:id | Delete movie     |

🔎 Get All Movies
Request
GET /movies
Example Response

[
  {
    "id": 1,
    "name": "Inception",
    "detail": "A thief who steals corporate secrets through dream-sharing technology.",
    "coverimage": "https://example.com/inception.jpg",
    "view": 120,
    "rating": 9
  }
]

🔍 Get Movie by ID
Request
GET /movies/1
Response

{
  "id": 1,
  "name": "Inception",
  "detail": "A thief who steals corporate secrets through dream-sharing technology.",
  "coverimage": "https://example.com/inception.jpg",
  "view": 120,
  "rating": 9
}

➕ Create Movie
Request
POST /movies
Request Body

{
  "name": "Titanic",
  "detail": "A romance aboard the Titanic.",
  "coverimage": "https://example.com/titanic.jpg",
  "view": 500,
  "rating": 8
}

Response

{
  "id": 5,
  "name": "Titanic",
  "detail": "A romance aboard the Titanic.",
  "coverimage": "https://example.com/titanic.jpg",
  "view": 500,
  "rating": 8
}

✏️ Update Movie
Request
PUT /movies/5
Request Body

{
  "name": "Titanic",
  "detail": "Updated movie description",
  "coverimage": "https://example.com/titanic.jpg",
  "view": 600,
  "rating": 8.5
}

Response

{
  "message": "Movie updated"
}

🗑 Delete Movie
Request
DELETE /movies/5
Response

{
  "message": "Movie deleted"
}

❗ Error Response

Example error:

{
  "error": "Movie not found"
}
