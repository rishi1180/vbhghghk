# Billing Panel (MySQL version)

This version of the billing panel uses MySQL / MariaDB instead of SQLite.
It is prepared for deployment on Render / Railway / your VPS.

## Setup (local)

1. Install Node.js 20.x
2. Create a MySQL database and user, or use Docker:
   ```bash
   docker run --name mysql-billing -e MYSQL_ROOT_PASSWORD=rootpw -e MYSQL_DATABASE=billing_panel_db -e MYSQL_USER=billing -e MYSQL_PASSWORD=billingpw -p 3306:3306 -d mysql:8
   ```
3. Copy `.env.example` to `.env` and update MySQL credentials.
4. Install dependencies and initialize DB:
   ```bash
   npm install
   npm run init-db
   npm start
   ```

## Render notes
- Add the MySQL database (Managed DB) and set the environment variables accordingly.
- Build command: `npm install && npm run init-db`
- Start command: `npm start`
- Ensure `node` version is 20 (this repo contains .nvmrc and package.json engines)


