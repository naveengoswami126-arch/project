# E-PRADHAN SEVA — Deployment & Production Setup Guide

This guide provides step-by-step instructions for deploying the **E-PRADHAN SEVA** e-Governance & Disaster Response Portal with a complete PHP 8.x REST backend and MySQL database, as well as running it in standalone offline mode.

---

## 🏛️ System Architecture

```
PROJECAT/
├── backend/
│   ├── config/
│   │   ├── db.php             # PDO MySQL connection
│   │   ├── cors.php           # CORS, XSS & Security headers
│   │   └── auth.php           # Password hashing & RBAC
│   └── api/
│       ├── auth.php           # Citizen OTP & Admin authentication
│       ├── disasters.php      # Disaster SOS, GPS & damage photos
│       ├── grievances.php     # Complaints & tracking
│       ├── development.php    # Development works & budget
│       ├── gramsabha.php      # Gram Sabha meetings & resolutions
│       ├── notices.php        # Notice board & emergency alerts
│       ├── documents.php      # Document assistance & public repo
│       ├── schemes.php        # Verified welfare schemes catalog
│       ├── dashboard.php      # KPIs & CSV/Excel export
│       └── backup.php         # Database backup dumps (JSON/SQL)
├── api-client.js              # Universal data adapter (PHP API + LocalStorage fallback)
├── data.js                    # Verified seed datasets & village profile
├── index.html                 # Complete responsive single-page web app
├── styles.css                 # GovTech design system
├── database.sql               # Complete MySQL schema & seed records
├── DEPLOYMENT.md              # Deployment manual
└── README.md                  # Project documentation
```

---

## 🚀 Deployment Option 1: XAMPP on Windows (Recommended for Local Server)

### Step 1: Install XAMPP
1. Download and install XAMPP with **Apache** and **MySQL** enabled from [Apache Friends](https://www.apachefriends.org/).
2. Open XAMPP Control Panel and start **Apache** and **MySQL**.

### Step 2: Place Project Files in `htdocs`
1. Copy the entire `PROJECAT` folder into `C:\xampp\htdocs\epradhan`.

### Step 3: Import the MySQL Database
1. Open your browser and navigate to `http://localhost/phpmyadmin`.
2. Click **New** on the left panel, name the database `epradhan_db`, and select collation `utf8mb4_unicode_ci`.
3. Click the **Import** tab.
4. Click **Choose File**, select `database.sql` from your project folder, and click **Import** (or **Go**).
5. All 11 tables (`users`, `disaster_reports`, `grievances`, `development_works`, `gram_sabha_meetings`, `notices`, `document_requests`, `panchayat_documents`, `notifications`, `audit_logs`, `schemes`) will be created with pre-loaded seed data.

### Step 4: Configure Database Credentials (if needed)
- Default database settings in [`backend/config/db.php`](file:///c:/Users/pc/OneDrive/Desktop/PROJECAT/backend/config/db.php):
  - Host: `127.0.0.1` (or `localhost`)
  - Port: `3306`
  - Database: `epradhan_db`
  - Username: `root`
  - Password: `""` (blank)

### Step 5: Launch the Application
- Open your browser and navigate to:
  `http://localhost/epradhan/`

---

## 🌐 Deployment Option 2: Live cPanel / Web Hosting

1. **Upload Files**: Upload the project files to `public_html` via File Manager or FTP.
2. **Create MySQL Database**: In cPanel, go to **MySQL Databases**, create a database (e.g. `youruser_epradhan`), create a user, and grant **All Privileges**.
3. **Import SQL**: Open **phpMyAdmin** from cPanel, select your database, and import `database.sql`.
4. **Update `backend/config/db.php`**: Set `$db`, `$user`, and `$pass` to match your cPanel MySQL credentials.
5. **Enable HTTPS (SSL)**: Ensure Let's Encrypt / AutoSSL is active on your domain.

---

## 💻 Deployment Option 3: Standalone Browser Mode (Zero Server Setup)

The built-in **Universal Data Adapter (`api-client.js`)** automatically falls back to browser persistent storage (`localStorage`) if no PHP server is running.

1. Double-click [`index.html`](file:///c:/Users/pc/OneDrive/Desktop/PROJECAT/index.html) to open the website directly in any modern browser (Chrome, Edge, Firefox, Safari).
2. All 28 features (Disaster SOS with GPS, Development Works, Gram Sabha, Grievances, Schemes Wizard, OTP login, Admin War Room, CSV Export, Backup) work 100% interactively without requiring any server!

---

## 🔐 Default Login Credentials

### 1. Administrative Logins (War Room Desk)
- **Gram Pradhan**: Role: `Gram Pradhan` | Password: `Pradhan@2026` (or `Admin@123`)
- **Panchayat Secretary (Sachiv)**: Role: `Panchayat Secretary` | Password: `Pradhan@2026`
- **Revenue Lekhpal**: Role: `Revenue Lekhpal` | Password: `Pradhan@2026`

### 2. Citizen Accounts (OTP / Password)
- **Citizen 1**: Mobile: `9876543210` (Ramesh Chandra) | Master OTP: `123456`
- **Citizen 2**: Mobile: `9823114455` (Sunita Devi) | Master OTP: `123456`
- **Citizen 3**: Mobile: `9756123456` (Gopal Ram) | Master OTP: `123456`
