# Architecture

## High-Level Flow

```text
Student/Admin Browser
        ↓
HTML/CSS/JavaScript Frontend
        ↓
Express.js REST API
        ↓
Mongoose Database Layer
        ↓
MongoDB Database
```

## DevOps Flow

```text
Developer pushes code to GitHub
        ↓
GitHub Actions workflow starts
        ↓
Node.js dependencies are installed
        ↓
Project checks run
        ↓
Docker image is built
        ↓
EC2 server pulls latest code
        ↓
Docker Compose rebuilds and restarts app
```

## Components

| Component | Responsibility |
| --- | --- |
| `public/` | Browser UI for student and admin |
| `server.js` | Express app entry point |
| `routes/` | API route definitions |
| `controllers/` | Request handling logic |
| `models/` | MongoDB schema |
| `config/db.js` | Database connection |
| `Dockerfile` | App container image |
| `docker-compose.yml` | App and MongoDB local deployment |
| `.github/workflows/deploy.yml` | CI/CD pipeline |
| `nginx/attendance.conf` | EC2 reverse proxy config |
