# Student Attendance Management System using DevOps Practices

A beginner-friendly DevOps project that demonstrates how a simple web application is developed, containerized, automated with CI/CD, and deployed on AWS EC2.

## Project Overview

This project allows students to mark attendance and lets an admin view attendance records. The app uses Node.js and Express for the backend, MongoDB for data storage, HTML/CSS/JavaScript for the frontend, Docker for containerization, GitHub Actions for CI/CD, and AWS EC2 for cloud deployment.

## Architecture

```text
User Browser
    ↓
Frontend: HTML, CSS, JavaScript
    ↓
Backend: Node.js + Express.js
    ↓
Database: MongoDB
    ↓
Docker Container
    ↓
GitHub Actions CI/CD
    ↓
AWS EC2 Deployment
```

## Features

- Student attendance form
- Admin attendance records table
- REST API for adding and viewing records
- MongoDB database integration
- Dockerfile and Docker Compose support
- GitHub Actions CI/CD workflow
- EC2 deployment guide
- Viva questions and project documentation

## Tech Stack

| Technology | Purpose |
| --- | --- |
| HTML/CSS/JavaScript | Frontend UI |
| Node.js | Backend runtime |
| Express.js | API server |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| Docker | Containerization |
| Docker Compose | Local app + database environment |
| GitHub Actions | CI/CD automation |
| AWS EC2 | Cloud hosting |
| Nginx | Reverse proxy on EC2 |

## Project Structure

```text
attendance-devops-project/
├── .github/workflows/deploy.yml
├── config/db.js
├── controllers/attendanceController.js
├── docs/
├── models/Attendance.js
├── nginx/attendance.conf
├── public/
│   ├── app.js
│   ├── index.html
│   └── styles.css
├── routes/attendanceRoutes.js
├── scripts/seed.js
├── tests/project.test.js
├── .dockerignore
├── .env.example
├── .gitignore
├── Dockerfile
├── docker-compose.yml
├── package.json
└── server.js
```

## Local Setup

1. Install Node.js LTS, Git, Docker Desktop, and VS Code.

2. Create an environment file:

```bash
cp .env.example .env
```

For local Docker Compose, the default value works:

```env
MONGO_URI=mongodb://mongo:27017/attendanceDB
PORT=5000
```

For MongoDB Atlas, replace `MONGO_URI` with your Atlas connection string.

If MongoDB is not configured, the app automatically uses `data/attendance.json` as local demo storage. This makes it easy to show the project result on a laptop before Docker, MongoDB, or AWS are installed.

3. Install dependencies:

```bash
npm install
```

4. Run the app locally:

```bash
npm run dev
```

5. Open:

```text
http://localhost:5000
```

## Run with Docker Compose

Docker Compose starts both the Node.js app and MongoDB.

```bash
docker compose up --build
```

Open:

```text
http://localhost:5000
```

Stop containers:

```bash
docker compose down
```

## API Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/health` | Check server health |
| GET | `/api` | API information |
| POST | `/api/attendance/add` | Add attendance |
| GET | `/api/attendance/all` | Get all attendance records |

Example POST body:

```json
{
  "studentName": "Rahul Sharma",
  "rollNumber": "101",
  "date": "2026-05-17",
  "status": "Present"
}
```

## GitHub Actions CI/CD

The workflow file is available at:

```text
.github/workflows/deploy.yml
```

On every push or pull request to `main`, GitHub Actions will:

1. Checkout code
2. Install Node.js dependencies
3. Run project checks
4. Build Docker image
5. Deploy to AWS EC2 on push to `main`

For deployment, add these GitHub repository secrets:

| Secret | Meaning |
| --- | --- |
| `EC2_HOST` | EC2 public IP or DNS |
| `EC2_USER` | Usually `ubuntu` |
| `EC2_SSH_KEY` | Private key content for SSH |
| `EC2_PROJECT_PATH` | Project folder path on EC2 |

## Useful Commands

```bash
npm start
npm run dev
npm test
npm run seed
docker build -t attendance-app .
docker run -p 5000:5000 --env-file .env attendance-app
docker compose up --build
```

## Final Submission Title

**Student Attendance Management System using DevOps Practices**

Alternative titles:

- Cloud-Based Attendance System with CI/CD
- Dockerized Attendance Management System
- Automated Attendance Web Application using DevOps
