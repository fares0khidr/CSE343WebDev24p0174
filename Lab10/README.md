# CSE343 Lab 10

A minimal Express + MongoDB project prepared for the Docker, Docker Compose,
Railway, and GitHub Actions tasks in the Lab 10 handout.

## What is already implemented

- Express health endpoint: `GET /api/health`
- MongoDB connection using `process.env.MONGO_URI`
- Port configuration using `process.env.PORT`
- Server listens on `0.0.0.0`
- Dockerfile
- Docker Compose with MongoDB and persistent volume
- Jest + Supertest health endpoint test
- GitHub Actions workflow that tests and builds the Docker image
- `.gitignore` and `.dockerignore`

## Your steps

### 1. Install dependencies

Open this folder in VS Code and run:

```bash
npm install
```

This creates `package-lock.json`. Keep it in the project and commit it to GitHub.

### 2. Run the test

```bash
npm test
```

Expected: the health test passes.

### 3. Run the whole app with Docker Compose

Start Docker Desktop, then run:

```bash
docker compose up --build
```

Open `http://localhost:5000/api/health`. Expected response:

```json
{"status":"ok"}
```

Stop with `Ctrl+C`, then optionally run `docker compose down`.

### 4. Push to GitHub

Create an empty GitHub repository, then run these commands in this folder
(replace the URL with your repository URL):

```bash
git init
git add .
git commit -m "Complete CSE343 Lab 10 setup"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

Do not commit a real `.env` file or secrets. The project does not need one
for Docker Compose because Compose supplies the MongoDB URI.

### 5. Deploy on Railway

1. Sign in at https://railway.com using GitHub.
2. Create a project using **Deploy from GitHub Repo** and select this repo.
3. Add a MongoDB database to the project.
4. In the backend service's Variables, add:
   `MONGO_URI=${{MongoDB.MONGO_URL}}`
   Use the actual MongoDB service name if it is not named `MongoDB`.
5. Ensure `PORT` is provided by Railway. The app reads `process.env.PORT`.
6. Generate a public domain in the backend service's Settings → Networking.
7. Visit `https://YOUR-DOMAIN/api/health` and confirm `{"status":"ok"}`.

### 6. Demonstrate CI failure and success

1. Open `app.test.js`.
2. Temporarily change the expected response from `{ status: "ok" }`
   to `{ status: "broken" }`.
3. Commit and push. GitHub Actions should fail (red X).
4. Change it back to `{ status: "ok" }`.
5. Commit and push again. GitHub Actions should pass (green check).

### 7. Configure Railway to wait for CI

In the Railway backend service, open Settings and enable **Wait for CI**.
The workflow runs on pushes to `main`, which is the branch Railway should deploy.

## Notes

- `app.js` exports the Express app without starting a server. This lets Jest
  test the route without connecting to MongoDB.
- `server.js` connects to MongoDB and then starts the HTTP server.
- Docker Compose connects the backend to MongoDB using the service name `mongo`.
- The optional React frontend deployment from the handout is not included;
  the required lab tasks focus on the backend.
