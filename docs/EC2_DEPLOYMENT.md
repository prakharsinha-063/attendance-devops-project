# AWS EC2 Deployment Guide

## 1. Launch EC2 Instance

Recommended beginner configuration:

- AMI: Ubuntu Server LTS
- Instance type: `t2.micro` or `t3.micro`
- Security group inbound rules:
  - SSH: port `22`
  - HTTP: port `80`
  - App test port: `5000`

## 2. Connect to EC2

```bash
ssh -i key.pem ubuntu@YOUR_PUBLIC_IP
```

## 3. Install Required Packages

```bash
sudo apt update
sudo apt install git nginx ca-certificates curl -y
```

Install Docker:

```bash
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker ubuntu
```

Log out and log in again after adding the user to the Docker group.

Check Docker:

```bash
docker --version
docker compose version
```

## 4. Clone Project

```bash
git clone YOUR_REPOSITORY_URL attendance-devops-project
cd attendance-devops-project
```

## 5. Create Environment File

```bash
cp .env.example .env
```

For Docker Compose on EC2, this value works:

```env
MONGO_URI=mongodb://mongo:27017/attendanceDB
PORT=5000
NODE_ENV=production
```

## 6. Start Application

```bash
docker compose up -d --build
```

Check containers:

```bash
docker ps
```

Open the app using:

```text
http://YOUR_PUBLIC_IP:5000
```

## 7. Configure Nginx Reverse Proxy

Copy the provided config:

```bash
sudo cp nginx/attendance.conf /etc/nginx/sites-available/attendance
sudo ln -s /etc/nginx/sites-available/attendance /etc/nginx/sites-enabled/attendance
sudo nginx -t
sudo systemctl restart nginx
```

Now open:

```text
http://YOUR_PUBLIC_IP
```

## 8. Configure GitHub Actions Secrets

In GitHub, go to:

```text
Repository → Settings → Secrets and variables → Actions → New repository secret
```

Add:

| Secret | Example |
| --- | --- |
| `EC2_HOST` | `13.233.xx.xx` |
| `EC2_USER` | `ubuntu` |
| `EC2_SSH_KEY` | Full private key content |
| `EC2_PROJECT_PATH` | `/home/ubuntu/attendance-devops-project` |

After this, every push to `main` will run CI and deploy to EC2.
