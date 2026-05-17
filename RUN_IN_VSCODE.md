# Run This Project in VS Code

Use this guide when you want to show the code and output to your teacher from your own laptop.

## 1. Open Project in VS Code

Open this folder in VS Code:

```text
C:\Users\prashant singh\Documents\Codex\2026-05-17\i-want-to-built-a-project
```

Or open a terminal in this folder and run:

```bash
code .
```

## 2. Install Dependencies

In VS Code, open:

```text
Terminal -> Run Task -> 1. Install Dependencies
```

You can also run:

```bash
npm.cmd install
```

## 3. Start the Project

In VS Code, open:

```text
Terminal -> Run Task -> 2. Start Attendance App
```

Or run:

```bash
npm.cmd start
```

Expected terminal output:

```text
Server running on port 5000
MONGO_URI is not set. Database features will not work until it is configured.
```

That warning is okay for local demo mode. The app will use `data/attendance.json` as local storage.

## 4. Open Output

Open:

```text
http://localhost:5000
```

Show these outputs to your teacher:

```text
http://localhost:5000
http://localhost:5000/health
http://localhost:5000/api/attendance/all
```

## 5. Run Tests

In VS Code:

```text
Terminal -> Run Task -> 3. Run Tests
```

Or run:

```bash
npm.cmd test
```

## 6. Files to Explain

| File or Folder | What to Explain |
| --- | --- |
| `server.js` | Main Express server |
| `public/` | Frontend UI |
| `routes/attendanceRoutes.js` | API routes |
| `controllers/attendanceController.js` | Add/get attendance logic |
| `models/Attendance.js` | MongoDB schema |
| `data/attendance.json` | Local demo storage |
| `Dockerfile` | Docker image setup |
| `docker-compose.yml` | App + MongoDB containers |
| `.github/workflows/deploy.yml` | CI/CD pipeline |
| `docs/EC2_DEPLOYMENT.md` | AWS deployment guide |

## 7. Demo Script

1. Show the folder structure in VS Code.
2. Open `server.js` and explain the backend server.
3. Open `public/index.html` and explain the frontend.
4. Open `routes/attendanceRoutes.js` and explain the APIs.
5. Start the app using `npm.cmd start`.
6. Open `http://localhost:5000`.
7. Add one student attendance record.
8. Show that the new record appears in Admin Records.
9. Open `http://localhost:5000/api/attendance/all` to show API output.
10. Open `.github/workflows/deploy.yml` and explain CI/CD.
