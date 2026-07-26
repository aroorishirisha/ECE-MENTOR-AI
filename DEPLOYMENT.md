# ECE Mentor AI - Deployment Guide

## Overview

This guide covers deployment of ECE Mentor AI using Docker Compose, Kubernetes, or manual setup.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Docker Compose Deployment](#docker-compose-deployment)
3. [Kubernetes Deployment](#kubernetes-deployment)
4. [Manual Deployment](#manual-deployment)
5. [Environment Configuration](#environment-configuration)
6. [Health Checks & Monitoring](#health-checks--monitoring)
7. [Backup & Recovery](#backup--recovery)
8. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### System Requirements
- Ubuntu 20.04+ or CentOS 8+
- 4GB RAM minimum (8GB recommended)
- 20GB disk space
- Internet connectivity

### Software Requirements

**For Docker Compose:**
```bash
# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Install Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose
```

**For Kubernetes:**
```bash
# Install kubectl
curl -LO "https://dl.k8s.io/release/$(curl -L -s https://dl.k8s.io/release/stable.txt)/bin/linux/amd64/kubectl"
sudo install -o root -g root -m 0755 kubectl /usr/local/bin/kubectl
```

---

## Docker Compose Deployment

### Step 1: Clone the Repository

```bash
git clone https://github.com/aroorishirisha/ECE-MENTOR-AI.git
cd ECE-MENTOR-AI
git checkout deployment-setup
```

### Step 2: Configure Environment

```bash
cp .env.example .env.production
# Edit the file with your settings
nano .env.production
```

**Key configurations:**
```bash
# Database
DB_USER=ecementor
DB_PASSWORD=your_secure_password_here
DB_NAME=ece_mentor

# Security
JWT_SECRET=your-super-secret-jwt-key

# API Configuration
VITE_API_URL=http://your-domain.com/api

# AI Services
OPENAI_API_KEY=your_openai_key
HUGGINGFACE_API_KEY=your_huggingface_key
```

### Step 3: Deploy with Docker Compose

```bash
# Start all services
docker-compose -f docker-compose.prod.yml up -d

# Verify services
docker-compose -f docker-compose.prod.yml ps

# View logs
docker-compose -f docker-compose.prod.yml logs -f
```

### Step 4: Initialize Database

```bash
# Run migrations
docker exec ece-mentor-backend flask db upgrade

# Create admin user
docker exec ece-mentor-backend python scripts/create_admin.py
```

### Accessing the Application

- **Frontend:** http://localhost:3000
- **API:** http://localhost:5000/api
- **Adminer (Database UI):** http://localhost:8080 (optional)

---

## Kubernetes Deployment

### Step 1: Create Kubernetes Secrets

```bash
kubectl create secret generic ece-mentor-secrets \
  --from-literal=database-url='postgresql://user:password@postgres:5432/ece_mentor' \
  --from-literal=jwt-secret='your-super-secret-key'
```

### Step 2: Deploy Application

```bash
# Apply configurations
kubectl apply -f kubernetes/deployment.yaml

# Verify deployment
kubectl get deployments
kubectl get services

# Check pod status
kubectl get pods
```

### Step 3: Expose Services

```bash
# Create ingress for external access
kubectl apply -f kubernetes/ingress.yaml

# Get external IP
kubectl get ingress
```

### Step 4: Monitor Deployment

```bash
# View logs
kubectl logs -f deployment/ece-mentor-backend
kubectl logs -f deployment/ece-mentor-frontend

# Check resource usage
kubectl top pods
kubectl top nodes
```

---

## Manual Deployment

### Backend Setup

```bash
# Navigate to backend
cd backend

# Create virtual environment
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp ../.env.production .env

# Run migrations
flask db upgrade

# Start server
gunicorn --bind 0.0.0.0:5000 --workers 4 app:app
```

### Frontend Setup

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Build for production
npm run build

# Serve production build
npm run preview
```

---

## Environment Configuration

### Database Setup

```sql
-- Create database and user
CREATE USER ecementor WITH PASSWORD 'secure_password';
CREATE DATABASE ece_mentor OWNER ecementor;

-- Grant privileges
GRANT ALL PRIVILEGES ON DATABASE ece_mentor TO ecementor;
GRANT ALL PRIVILEGES ON SCHEMA public TO ecementor;
```

### SSL/TLS Configuration

1. **Generate self-signed certificate (development):**
```bash
openssl req -x509 -newkey rsa:4096 -keyout key.pem -out cert.pem -days 365 -nodes
mv cert.pem key.pem nginx/ssl/
```

2. **Use Let's Encrypt (production):**
```bash
certbot certonly --standalone -d your-domain.com
cp /etc/letsencrypt/live/your-domain.com/fullchain.pem nginx/ssl/cert.pem
cp /etc/letsencrypt/live/your-domain.com/privkey.pem nginx/ssl/key.pem
```

---

## Health Checks & Monitoring

### Run Health Check Script

```bash
chmod +x scripts/health-check.sh
./scripts/health-check.sh
```

### API Health Endpoint

```bash
curl http://localhost:5000/api/health
```

### Database Health

```bash
# Docker
docker exec ece-mentor-db pg_isready -U ecementor

# Local
psql -U ecementor -d ece_mentor -c "SELECT 1;"
```

### Monitor Logs

```bash
# Docker Compose
docker-compose -f docker-compose.prod.yml logs -f backend

# Kubernetes
kubectl logs -f deployment/ece-mentor-backend
```

---

## Backup & Recovery

### Create Database Backup

```bash
chmod +x scripts/backup.sh
./scripts/backup.sh
```

### Manual Backup

```bash
# Docker
docker exec ece-mentor-db pg_dump -U ecementor ece_mentor > backup.sql

# Local
pg_dump -U ecementor -d ece_mentor > backup.sql
```

### Restore Database

```bash
# Docker
cat backup.sql | docker exec -i ece-mentor-db psql -U ecementor ece_mentor

# Local
psql -U ecementor -d ece_mentor < backup.sql
```

---

## Troubleshooting

### Container Issues

```bash
# View container logs
docker logs ece-mentor-backend

# Restart container
docker restart ece-mentor-backend

# Inspect container
docker inspect ece-mentor-backend
```

### Database Connection Issues

```bash
# Check database container
docker exec ece-mentor-db psql -U ecementor -d ece_mentor -c "SELECT 1;"

# Check connection
psql -h localhost -U ecementor -d ece_mentor
```

### Port Conflicts

```bash
# Find process using port
lsof -i :5000
lsof -i :3000
lsof -i :5432

# Kill process
kill -9 <PID>
```

### Memory Issues

```bash
# Check memory usage
docker stats

# Limit container memory
docker update --memory 512m ece-mentor-backend
```

### Clean Up

```bash
# Remove all containers
docker-compose -f docker-compose.prod.yml down -v

# Remove orphan images
docker image prune -a

# Clean up volumes
docker volume prune
```

---

## Scaling & Performance

### Horizontal Scaling (Docker Compose)

```bash
# Scale backend service
docker-compose -f docker-compose.prod.yml up -d --scale backend=3
```

### Load Balancing

Nginx automatically distributes traffic using the upstream configuration.

### Database Optimization

```sql
-- Create indexes
CREATE INDEX idx_user_email ON users(email);
CREATE INDEX idx_course_category ON courses(category);

-- Analyze query performance
EXPLAIN ANALYZE SELECT * FROM users WHERE email = 'test@example.com';
```

---

## Security Best Practices

1. **Environment Variables:** Never commit secrets to version control
2. **SSL/TLS:** Always use HTTPS in production
3. **Database:** Use strong passwords, limit access
4. **Firewall:** Configure firewall rules appropriately
5. **Updates:** Keep dependencies updated regularly

---

## Support

For issues or questions:
- Check logs: `docker-compose -f docker-compose.prod.yml logs`
- Review error messages in container output
- Contact: support@ecementarai.com

---

**Last Updated:** 2026-07-26
