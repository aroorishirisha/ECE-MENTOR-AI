#!/bin/bash

# Health Check Script
# Usage: ./scripts/health-check.sh

echo "ECE Mentor AI - Health Check"
echo "============================="

# Check if Docker containers are running
echo "\nChecking Docker containers..."
if docker ps | grep -q ece-mentor; then
    echo "✓ Containers are running"
    docker ps --filter "label=com.docker.compose.project=ece-mentor-ai" --format "table {{.Names}}\t{{.Status}}"
else
    echo "✗ No ECE Mentor containers found"
    exit 1
fi

# Check Backend Health
echo "\nChecking Backend Health..."
if curl -s http://localhost:5000/api/health > /dev/null; then
    echo "✓ Backend is healthy"
else
    echo "✗ Backend is not responding"
fi

# Check Frontend Health
echo "\nChecking Frontend Health..."
if curl -s http://localhost:3000 > /dev/null; then
    echo "✓ Frontend is healthy"
else
    echo "✗ Frontend is not responding"
fi

# Check Database Health
echo "\nChecking Database Health..."
if docker exec ece-mentor-db pg_isready -U ecementor > /dev/null 2>&1; then
    echo "✓ Database is healthy"
else
    echo "✗ Database is not responding"
fi

# Check Redis Health
echo "\nChecking Redis Health..."
if docker exec ece-mentor-cache redis-cli ping > /dev/null 2>&1; then
    echo "✓ Redis is healthy"
else
    echo "✗ Redis is not responding"
fi

echo "\n============================="
echo "Health check completed."
