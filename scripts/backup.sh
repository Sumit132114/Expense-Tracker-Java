#!/bin/bash

# Configuration
BACKUP_DIR="./backups"
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
DB_CONTAINER="expensy-db"
DB_NAME="expense_tracker"

# Create backup directory if it doesn't exist
mkdir -p $BACKUP_DIR

# Load environment variables
if [ -f .env ]; then
  export $(grep -v '^#' .env | xargs)
fi

# Perform backup
echo "Starting backup of $DB_NAME..."
docker exec $DB_CONTAINER /usr/bin/mysqldump -u root --password=$DB_ROOT_PASSWORD $DB_NAME > $BACKUP_DIR/backup_$TIMESTAMP.sql

# Remove backups older than 7 days
find $BACKUP_DIR -type f -name "*.sql" -mtime +7 -delete

echo "Backup completed: $BACKUP_DIR/backup_$TIMESTAMP.sql"
