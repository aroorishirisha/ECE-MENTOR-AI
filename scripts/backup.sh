#!/bin/bash

# Database Backup Script
# Usage: ./scripts/backup.sh

BACKUP_DIR="./backups"
BACKUP_FILE="$BACKUP_DIR/ece_mentor_backup_$(date +%Y%m%d_%H%M%S).sql"
DB_NAME="ece_mentor"
DB_USER="ecementor"
DB_HOST="localhost"

# Create backup directory if it doesn't exist
mkdir -p "$BACKUP_DIR"

echo "Starting database backup..."

# Check if using Docker
if docker ps | grep -q ece-mentor-db; then
    echo "Backing up Docker database..."
    docker exec ece-mentor-db pg_dump -U "$DB_USER" "$DB_NAME" > "$BACKUP_FILE"
else
    echo "Backing up local database..."
    pg_dump -U "$DB_USER" -h "$DB_HOST" "$DB_NAME" > "$BACKUP_FILE"
fi

# Compress backup
gzip "$BACKUP_FILE"

echo "Backup completed: ${BACKUP_FILE}.gz"

# Remove backups older than 30 days
echo "Cleaning up old backups..."
find "$BACKUP_DIR" -name "*.sql.gz" -mtime +30 -delete

echo "Backup script finished."
