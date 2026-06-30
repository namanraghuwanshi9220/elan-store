# Élan Store (Stitch Fix Clone) - Hybrid WordPress + React Platform

Welcome to the **Élan Store** repository. This is a high-performance, hybrid subscription commerce platform (inspired by Stitch Fix) built using a WordPress core backend for CMS/WooCommerce, and a modern React.js frontend for interactive elements like the Style Quiz and Member Dashboard.

---

##  Tech Stack & Architecture

*   **Backend:** WordPress (PHP 8.2-FPM Alpine)
*   **Database:** MariaDB (10.11)
*   **Web Server:** Nginx (Stable Alpine Container)
*   **Frontend Engine:** React.js + Vite (Vite Watch Mode for hybrid compiling)
*   **Deployment:** GitHub Actions (CI/CD via SSH Rsync)
*   **Orchestration:** Docker & Docker Compose
*   **Target VPS OS:** Ubuntu (Hostinger KVM 2 VPS)

---

##  Local Development Setup

Follow these steps to run the complete environment on your local machine.

### 1. Prerequisites
Ensure you have the following installed on your machine:
*   [Docker & Docker Compose](https://docs.docker.com/get-docker/)
*   [Node.js (v18+) & npm](https://nodejs.org/)

### 2. Configure Environment Variables
Create a `.env` file in the root directory of the project and add your database credentials:
```env
DB_NAME=
DB_USER=
DB_PASSWORD=
DB_ROOT_PASSWORD=
3. Spin Up Docker Containers
Run the following command from the root directory to download, build, and start the local environment:
code
Bash
docker-compose up -d --build
Once started, you can access the platform at:
👉 Local Web URL: http://localhost:8080
👉 Local DB Port: 3306
4. Setup React Compiler (Watch Mode)
Since the React code runs inside a custom plugin, you need to compile the assets so WordPress can read them. Open a new terminal in VS Code and run:
code
Bash
# Navigate to the plugin directory
cd wp-content/plugins/elan-core

# Install dependencies
npm install

# Start Vite compilation in watch mode (compiles automatically on save)
npx vite build --watch
Keep this terminal open while writing React code.
WordPress Admin Initial Configuration
Once the containers are running and you complete the basic WordPress installation at http://localhost:8080, perform these configurations:
Configure Permalinks:
Go to Settings -> Permalinks.
Select Post name and click Save Changes (Crucial for clean URLs like /kids/).
Assign Page Templates:
Kids Page: Create a page named Kids and under Page Attributes -> Template, select Kids Style Page. Publish it.
Production Deployment (CI/CD)
Deployments to the Hostinger VPS are automated using GitHub Actions via Rsync over SSH.
GitHub Repository Secrets
To enable automated deployments on a git push, configure these secrets in your GitHub repository (Settings -> Secrets and variables -> Actions):
VPS_HOST - Your Hostinger VPS IP Address.
VPS_USER - SSH username (e.g., root).
VPS_PORT - SSH Port (Default is 22).
VPS_SSH_KEY - Your private SSH key associated with the VPS.
Production Path on VPS
The project on production is structured and hosted under:
📂 /root/elan-store
💾 Production Backup Strategy
The production VPS runs an automated daily backup script to preserve database dumps and user-uploaded media assets.
Backup Script Path: /root/elan-store/backups/backup-production.sh
Database Backup File: db_[TIMESTAMP].sql.gz
Media Uploads Backup File: uploads_[TIMESTAMP].tar.gz
Automation: Managed via Cron Job (triggers daily at 3:00 AM, retains last 7 days of backups).
