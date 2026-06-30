#!/bin/bash
BACKUP_DIR="/home/backups/elan-store"
DATE=$(date +%Y-%m-%d_%H%M%S)
DB_CONTAINER_NAME="elan_db"
DB_NAME="elan_db"
DB_USER="elan_admin"
DB_PASSWORD="elan_secure_pass_2024"
WP_UPLOADS_DIR="/var/www/html/wp-content/uploads"

mkdir -p $BACKUP_DIR

# 1. DB Backup
docker exec $DB_CONTAINER_NAME mysqldump -u$DB_USER -p$DB_PASSWORD $DB_NAME | gzip > $BACKUP_DIR/elan_db_$DATE.sql.gz

# 2. Uploads folder backup
tar -czf $BACKUP_DIR/elan_uploads_$DATE.tar.gz $WP_UPLOADS_DIR

# 3. Clean older than 7 days
find $BACKUP_DIR -type f -mtime +7 -name "*.gz" -delete

echo "Backup success for élan.store at $DATE"
