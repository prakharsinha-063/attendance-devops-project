# API Documentation

Base URL for local development:

```text
http://localhost:5000
```

## Health Check

```http
GET /health
```

Response:

```json
{
  "status": "ok",
  "service": "student-attendance-management-system"
}
```

## Add Attendance

```http
POST /api/attendance/add
```

Request body:

```json
{
  "studentName": "Rahul Sharma",
  "rollNumber": "101",
  "date": "2026-05-17",
  "status": "Present"
}
```

Response:

```json
{
  "message": "Attendance Added",
  "data": {
    "studentName": "Rahul Sharma",
    "rollNumber": "101",
    "date": "2026-05-17",
    "status": "Present"
  }
}
```

## Get All Attendance

```http
GET /api/attendance/all
```

Response:

```json
[
  {
    "studentName": "Rahul Sharma",
    "rollNumber": "101",
    "date": "2026-05-17",
    "status": "Present"
  }
]
```
