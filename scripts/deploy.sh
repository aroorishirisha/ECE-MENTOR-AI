#!/bin/bash

# ECE Mentor AI Deployment Script
# Usage: ./scripts/deploy.sh [environment] [action]

set -e

ENVIRONMENT=${1:-production}
ACTION=${2:-up}

echo "========================================"
echo "ECE Mentor AI Deployment"
echo "Environment: $ENVIRONMENT"
echo "Action: $ACTION"
echo "========================================"

# Load environment variables
if [ -f ".env.$ENVIRONMENT" ]; then
    export $(cat .env.$ENVIRONMENT | xargs)
else
    echo "Error: .env.$ENVIRONMENT file not found"
    exit 1
fi

# Check Docker installation
if ! command -v docker &> /dev/null; then
    echo "Docker is not installed. Please install Docker."
    exit 1
fi

# Check Docker Compose installation
if ! command -v docker-compose &> /dev/null; then
    echo "Docker Compose is not installed. Please install Docker Compose."
    exit 1
fi

# Function to deploy using Docker Compose
deploy_compose() {
    echo "Deploying with Docker Compose..."
    
    if [ "$ACTION" = "up" ]; then
        docker-compose -f docker-compose.prod.yml up -d
        echo "Waiting for services to be healthy..."
        sleep 10
        docker-compose -f docker-compose.prod.yml ps
    elif [ "$ACTION" = "down" ]; then
        docker-compose -f docker-compose.prod.yml down
    elif [ "$ACTION" = "restart" ]; then
        docker-compose -f docker-compose.prod.yml restart
    elif [ "$ACTION" = "logs" ]; then
        docker-compose -f docker-compose.prod.yml logs -f
    else
        echo "Unknown action: $ACTION"
        exit 1
    fi
}

# Function to deploy using Kubernetes
deploy_kubernetes() {
    echo "Deploying with Kubernetes..."
    
    if ! command -v kubectl &> /dev/null; then
        echo "kubectl is not installed. Please install kubectl."
        exit 1
    fi
    
    if [ "$ACTION" = "up" ]; then
        kubectl apply -f kubernetes/deployment.yaml
        echo "Waiting for deployments..."
        kubectl rollout status deployment/ece-mentor-backend
        kubectl rollout status deployment/ece-mentor-frontend
    elif [ "$ACTION" = "down" ]; then
        kubectl delete -f kubernetes/deployment.yaml
    elif [ "$ACTION" = "restart" ]; then
        kubectl rollout restart deployment/ece-mentor-backend
        kubectl rollout restart deployment/ece-mentor-frontend
    elif [ "$ACTION" = "logs" ]; then
        kubectl logs -f deployment/ece-mentor-backend
    else
        echo "Unknown action: $ACTION"
        exit 1
    fi
}

# Build images if needed
if [ "$ACTION" = "up" ] || [ "$ACTION" = "build" ]; then
    echo "Building Docker images..."
    docker-compose -f docker-compose.prod.yml build
fi

# Deploy based on platform
if [ "$ENVIRONMENT" = "kubernetes" ]; then
    deploy_kubernetes
else
    deploy_compose
fi

echo "Deployment completed successfully!"
