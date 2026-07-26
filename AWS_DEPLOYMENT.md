# AWS Deployment Guide for ECE Mentor AI

## Overview
This guide walks you through deploying ECE Mentor AI on AWS using:
- **Frontend**: AWS S3 + CloudFront (CDN)
- **Backend**: AWS EC2 or Elastic Beanstalk
- **Database**: AWS RDS (PostgreSQL)
- **Storage**: AWS S3 (for videos/images)
- **DNS**: Route 53 (optional)

---

## Prerequisites
- AWS Account (with free tier or paid)
- AWS CLI installed
- Git installed
- Docker installed (for local testing)

---

## Step 1: Create AWS Account & Setup

### 1.1 Create AWS Account
1. Go to [AWS Console](https://console.aws.amazon.com)
2. Click "Create AWS Account"
3. Complete registration and verification

### 1.2 Create IAM User (for security)
1. Go to IAM Dashboard
2. Create new user: `ece-mentor-deploy`
3. Attach policies:
   - `EC2FullAccess`
   - `S3FullAccess`
   - `RDSFullAccess`
   - `ElasticBeanstalkFullAccess`
4. Generate Access Key & Secret Key (save securely)

### 1.3 Configure AWS CLI
```bash
aws configure
# Enter:
# AWS Access Key ID: [your-access-key]
# AWS Secret Access Key: [your-secret-key]
# Default region: us-east-1
# Default output format: json
```

---

## Step 2: Create RDS Database (PostgreSQL)

### 2.1 Create RDS Instance
```bash
# Via AWS Console:
# 1. Go to RDS Dashboard
# 2. Click "Create database"
# 3. Select PostgreSQL
# 4. Use settings below:

# Free Tier Settings:
# - Engine: PostgreSQL 15.3
# - DB Instance Class: db.t3.micro (free)
# - Storage: 20 GB (free)
# - DB Instance Identifier: ece-mentor-db
# - Master Username: ecementor
# - Master Password: [STRONG_PASSWORD]
# - Public Accessibility: Yes
# - Create DB Security Group

# 5. Click "Create database"
# 6. Wait 5-10 minutes for creation
```

### 2.2 Get Database Endpoint
```bash
# Once created, find the endpoint in RDS Console
# Example: ece-mentor-db.c1a2b3c4d5e6.us-east-1.rds.amazonaws.com

# Save this! You'll need it for backend configuration
```

### 2.3 Create Database & Tables
```bash
# Connect to your RDS database
psql -h ece-mentor-db.c1a2b3c4d5e6.us-east-1.rds.amazonaws.com \
     -U ecementor \
     -d postgres

# Create database
CREATE DATABASE ece_mentor;

# Connect to new database
\c ece_mentor

# Create tables (run backend migrations)
# Copy content from database/schema.sql and paste here
```

---

## Step 3: Deploy Backend on EC2

### 3.1 Create EC2 Instance
```bash
# Via AWS Console:
# 1. Go to EC2 Dashboard
# 2. Click "Launch Instance"

# Settings:
# - AMI: Ubuntu Server 22.04 LTS
# - Instance Type: t3.micro (free tier eligible)
# - Key Pair: Create new "ece-mentor-key"
# - Security Group: Create new "ece-mentor-sg"
#   - Allow SSH (port 22)
#   - Allow HTTP (port 80)
#   - Allow HTTPS (port 443)
#   - Allow Custom TCP (port 5000)

# 3. Click "Launch Instance"
# 4. Wait for instance to start
```

### 3.2 Get Instance Details
```bash
# Note the:
# - Public IPv4 Address: 34.123.45.67 (example)
# - Instance ID: i-0123456789abcdef
```

### 3.3 Connect to EC2 Instance
```bash
# Change permissions on key file
chmod 400 ece-mentor-key.pem

# Connect via SSH
ssh -i ece-mentor-key.pem ubuntu@34.123.45.67
```

### 3.4 Setup Backend on EC2
```bash
# Update system
sudo apt update
sudo apt upgrade -y

# Install dependencies
sudo apt install -y python3-pip python3-venv git docker.io docker-compose nginx

# Add ubuntu to docker group
sudo usermod -aG docker ubuntu

# Clone repository
cd ~
git clone https://github.com/aroorishirisha/ECE-MENTOR-AI.git
cd ECE-MENTOR-AI
git checkout feature/complete-app

# Create .env file
cat > backend/.env << EOF
DATABASE_URL=postgresql://ecementor:YOUR_PASSWORD@ece-mentor-db.c1a2b3c4d5e6.us-east-1.rds.amazonaws.com:5432/ece_mentor
FLASK_ENV=production
JWT_SECRET=your-super-secret-jwt-key-change-this
API_HOST=0.0.0.0
API_PORT=5000
CORS_ORIGINS=http://34.123.45.67,http://your-domain.com
EOF

# Setup backend
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# Test backend
python3 app.py
# Should see: "Running on http://0.0.0.0:5000"
# Press Ctrl+C to stop
```

### 3.5 Setup Gunicorn & Systemd Service
```bash
# Install gunicorn
pip install gunicorn

# Create systemd service
sudo cat > /etc/systemd/system/ece-mentor.service << EOF
[Unit]
Description=ECE Mentor AI Backend
After=network.target

[Service]
User=ubuntu
WorkingDirectory=/home/ubuntu/ECE-MENTOR-AI/backend
Environment="PATH=/home/ubuntu/ECE-MENTOR-AI/backend/venv/bin"
ExecStart=/home/ubuntu/ECE-MENTOR-AI/backend/venv/bin/gunicorn \\
    --workers 4 \\
    --worker-class sync \\
    --bind 0.0.0.0:5000 \\
    --timeout 120 \\
    app:app

[Install]
WantedBy=multi-user.target
EOF

# Enable and start service
sudo systemctl daemon-reload
sudo systemctl enable ece-mentor
sudo systemctl start ece-mentor

# Check status
sudo systemctl status ece-mentor
```

### 3.6 Setup Nginx Reverse Proxy
```bash
# Create nginx config
sudo cat > /etc/nginx/sites-available/ece-mentor << 'EOF'
upstream flask_app {
    server 127.0.0.1:5000;
}

server {
    listen 80;
    server_name 34.123.45.67;
    
    location / {
        proxy_pass http://flask_app;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
EOF

# Enable site
sudo ln -s /etc/nginx/sites-available/ece-mentor /etc/nginx/sites-enabled/

# Test nginx config
sudo nginx -t

# Restart nginx
sudo systemctl restart nginx
```

### 3.7 Setup SSL with Let's Encrypt (Optional but Recommended)
```bash
# Install certbot
sudo apt install -y certbot python3-certbot-nginx

# Get certificate (requires domain name)
sudo certbot certonly --nginx -d your-domain.com

# Auto-renew SSL
sudo systemctl enable certbot.timer
sudo systemctl start certbot.timer
```

---

## Step 4: Deploy Frontend on S3 + CloudFront

### 4.1 Build Frontend
```bash
# On your local machine
cd frontend
npm install
npm run build

# This creates a 'dist' folder with optimized files
```

### 4.2 Create S3 Bucket
```bash
# Via AWS Console or CLI:
aws s3 mb s3://ece-mentor-frontend --region us-east-1

# Enable static website hosting
aws s3api put-bucket-website \
  --bucket ece-mentor-frontend \
  --website-configuration '{"IndexDocument": {"Suffix": "index.html"}, "ErrorDocument": {"Key": "index.html"}}'

# Block public access (for security)
aws s3api put-public-access-block \
  --bucket ece-mentor-frontend \
  --public-access-block-configuration "BlockPublicAcls=false,IgnorePublicAcls=false,BlockPublicPolicy=false,RestrictPublicBuckets=false"
```

### 4.3 Upload Frontend Files
```bash
# Upload all files from dist folder
aws s3 sync frontend/dist s3://ece-mentor-frontend --delete

# Set permissions
aws s3api put-bucket-policy \
  --bucket ece-mentor-frontend \
  --policy '{
    "Version": "2012-10-17",
    "Statement": [
      {
        "Sid": "PublicReadGetObject",
        "Effect": "Allow",
        "Principal": "*",
        "Action": "s3:GetObject",
        "Resource": "arn:aws:s3:::ece-mentor-frontend/*"
      }
    ]
  }'
```

### 4.4 Setup CloudFront CDN
```bash
# Via AWS Console:
# 1. Go to CloudFront
# 2. Click "Create distribution"
# 3. Settings:
#    - Origin Domain: ece-mentor-frontend.s3.amazonaws.com
#    - Origin Path: /
#    - Viewer Protocol Policy: Redirect HTTP to HTTPS
#    - Caching: Create new cache policy
#    - Compress objects automatically: Yes
#    - Root Object: index.html

# 4. Click "Create distribution"
# 5. Wait 10-15 minutes for distribution to be ready

# Note the Domain Name: d123abc456.cloudfront.net
```

### 4.5 Configure Frontend Environment
```bash
# Create .env.production in frontend
cat > frontend/.env.production << EOF
VITE_API_URL=http://34.123.45.67  # Your EC2 instance
EOF

# Rebuild
npm run build

# Re-upload
aws s3 sync frontend/dist s3://ece-mentor-frontend --delete

# Invalidate CloudFront cache
aws cloudfront create-invalidation --distribution-id D123ABC456 --paths "/*"
```

---

## Step 5: Setup Domain Name (Optional)

### 5.1 Route 53 Setup
```bash
# Via AWS Console:
# 1. Go to Route 53
# 2. Create hosted zone for your domain
# 3. Add records:

# For Backend API:
# Type: A Record
# Name: api.your-domain.com
# Value: 34.123.45.67 (your EC2 instance)

# For Frontend:
# Type: A Record (Alias)
# Name: your-domain.com
# Alias Target: d123abc456.cloudfront.net (CloudFront distribution)
```

### 5.2 Update Nginx for HTTPS
```bash
# Update your nginx config with domain:
sudo cat > /etc/nginx/sites-available/ece-mentor << 'EOF'
upstream flask_app {
    server 127.0.0.1:5000;
}

server {
    listen 80;
    server_name api.your-domain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name api.your-domain.com;
    
    ssl_certificate /etc/letsencrypt/live/api.your-domain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/api.your-domain.com/privkey.pem;
    
    location / {
        proxy_pass http://flask_app;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
EOF

sudo nginx -t
sudo systemctl restart nginx
```

---

## Step 6: Monitor & Maintain

### 6.1 Check Backend Logs
```bash
# SSH into EC2 instance
ssh -i ece-mentor-key.pem ubuntu@34.123.45.67

# View logs
sudo journalctl -u ece-mentor -f

# View nginx logs
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

### 6.2 Monitor Database
```bash
# Connect to RDS
psql -h ece-mentor-db.c1a2b3c4d5e6.us-east-1.rds.amazonaws.com \
     -U ecementor \
     -d ece_mentor

# Check connections
SELECT * FROM pg_stat_activity;

# Check database size
SELECT pg_size_pretty(pg_database_size('ece_mentor'));
```

### 6.3 Setup CloudWatch Alerts
```bash
# Via AWS Console:
# 1. Go to CloudWatch
# 2. Create alarm for:
#    - CPU usage > 80%
#    - Disk usage > 80%
#    - Database connections > 90%
# 3. Set SNS notification to your email
```

---

## Step 7: Scaling & Optimization

### 7.1 Enable Auto Scaling
```bash
# Create AMI from EC2 instance
# Create Launch Template
# Create Auto Scaling Group:
#   - Min: 1, Desired: 2, Max: 4
#   - Scaling Policy: Target CPU 70%

# Create Load Balancer:
#   - Application Load Balancer
#   - Distribute across auto-scaling instances
```

### 7.2 Optimize Backend
```bash
# Update gunicorn workers
# Increase from 4 to 8+ based on instance type

# Enable Redis caching
# Update requirements.txt with redis client
pip install redis

# Configure in app.py for caching
```

### 7.3 Optimize Database
```bash
# Create read replicas for scaling
# Enable automated backups
# Enable Enhanced Monitoring
# Setup Multi-AZ for high availability
```

---

## Estimated AWS Costs (Free Tier)

| Service | Free Tier | Beyond Free |
|---------|-----------|-------------|
| EC2 | 750 hours/month t3.micro | $0.0104/hour |
| RDS | 750 hours/month db.t3.micro | $0.018/hour |
| S3 | 5 GB storage | $0.023/GB |
| CloudFront | 1 TB egress/month | $0.085/GB |
| Data Transfer | 1 GB/month | $0.09/GB (out) |

**Estimated Monthly Cost:**
- Free Tier: $0 (first 12 months)
- After: ~$50-100/month (low traffic)

---

## Troubleshooting

### Backend not responding
```bash
sudo systemctl status ece-mentor
sudo systemctl restart ece-mentor
sudo journalctl -u ece-mentor -n 20 --no-pager
```

### Database connection issues
```bash
# Test connection
psql -h ece-mentor-db.c1a2b3c4d5e6.us-east-1.rds.amazonaws.com \
     -U ecementor -d ece_mentor -c "SELECT 1"

# Check security group allows port 5432
```

### Frontend not loading
```bash
# Check S3 bucket policy
# Invalidate CloudFront cache
# Check browser console for CORS errors
```

---

## Next Steps

1. ✅ Deploy backend on EC2
2. ✅ Create RDS database
3. ✅ Deploy frontend on S3 + CloudFront
4. ✅ Setup domain name
5. ✅ Configure SSL/HTTPS
6. ✅ Monitor & optimize
7. 📊 Setup analytics & backups

---

## Useful Links

- [AWS Free Tier](https://aws.amazon.com/free)
- [EC2 Pricing](https://aws.amazon.com/ec2/pricing)
- [RDS Pricing](https://aws.amazon.com/rds/pricing)
- [S3 Pricing](https://aws.amazon.com/s3/pricing)
- [AWS CLI Docs](https://docs.aws.amazon.com/cli)

---

## Support

For issues, check:
- AWS CloudWatch Logs
- Application logs: `sudo journalctl -u ece-mentor`
- Database logs: RDS Console → Logs & events
- Frontend errors: Browser DevTools → Console tab

Good luck! 🚀
