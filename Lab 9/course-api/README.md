# CSE343 Lab 9 - Course Management API

A simple backend API for managing courses using Express.js, MongoDB, Mongoose, and Express Router.

## 1. Requirements
- Install Node.js.
- Create a MongoDB Atlas database (or use a local MongoDB server).

## 2. Setup
Open a terminal inside this folder and run:

```bash
npm install
```

Copy `.env.example` and rename the copy to `.env`. Put your MongoDB connection string in `MONGODB_URI`.

Example:
```env
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/courseDB
PORT=5000
```

Replace the example connection details with your own. Do not share your `.env` file.

## 3. Run
```bash
npm start
```

The server runs at `http://localhost:5000`.

## 4. Endpoints
| Method | URL | Purpose |
|---|---|---|
| GET | `/` | Check that the server is running |
| POST | `/api/courses` | Create a course |
| GET | `/api/courses` | Get all courses |
| GET | `/api/courses/:id` | Get one course |
| PUT | `/api/courses/:id` | Update a course |
| DELETE | `/api/courses/:id` | Delete a course |

## 5. Sample data
Use Postman or Thunder Client. For `POST /api/courses`, choose **Body -> raw -> JSON**:

```json
{
  "title": "Introduction to Web Development",
  "description": "Learn the basics of building websites.",
  "instructor": "Ahmed Ali",
  "price": 25,
  "category": "Web Development"
}
```

`enrolledStudents` is optional and defaults to `0`.

To update, send a `PUT` request to `/api/courses/COURSE_ID` with JSON fields to change. To delete, send `DELETE` to `/api/courses/COURSE_ID`.

## Project structure
```text
course-api/
├── server.js
├── package.json
├── .env.example
├── models/
│   └── Course.js
└── routes/
    └── courseRouter.js
```
