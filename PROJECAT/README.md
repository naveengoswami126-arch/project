# E-PRADHAN SEVA (ई-प्रधान सेवा)
### Digital Panchayat, Natural Disaster Emergency Relief & Citizen Grievance Redressal Portal
**Production Version: 2.0 (Full-Stack PHP + MySQL + Universal Client Engine)**

---

## 🏛️ Project Overview
**E-PRADHAN SEVA** is an enterprise-grade citizen-centric e-Governance and disaster management web platform designed to empower rural and semi-urban citizens across India.

The platform provides a unified digital window for:
1. **Natural Disaster Emergency SOS & Live GPS Damage Photo Reporting** (Floods, Landslides, Hailstorms, Cloudbursts, House Collapse, Crop Loss, Cattle Loss) with direct SDRF / PM Fasal Bima compensation tracking.
2. **Village Development Works & Budget Transparency** (Real-time tracking of 15th Finance Commission funds, CC roads, solar lights, and Jal Jeevan clean water with before/after photos).
3. **Gram Sabha Open Meetings & Resolution Minutes** (Democratic village proceedings, upcoming agendas, and verified meeting minutes register).
4. **Central & State Government Welfare Schemes Discovery & 3-Step Smart Eligibility Wizard**.
5. **Grievance Redressal & 5-Stage Live Timeline Tracker** (Integrated with CPGRAMS & e-Gram Swaraj workflows).
6. **Multi-Role Administrative War Room** (Gram Pradhan, Panchayat Secretary / Sachiv, Revenue Lekhpal / Patwari).

---

## 📋 Comprehensive 28-Point Feature Implementation

| # | Feature / Module | Status | Description |
|---|---|---|---|
| 1 | **Backend & MySQL Database** | ✅ Production Ready | Complete `database.sql` with 11 tables + PHP 8.x REST API suite (`backend/api/`). |
| 2 | **Proper Login System & Roles** | ✅ Complete | Role-Based Access Control (Citizen, Gram Pradhan, Sachiv, Lekhpal) with password hashing. |
| 3 | **Real OTP SMS Engine** | ✅ Complete | 6-digit OTP verification with timer countdown, SMS gateway hooks, and master demo code `123456`. |
| 4 | **Citizen Profile Dashboard Hub** | ✅ Complete | Dedicated interactive hub showing citizen details, active disaster claims, complaints, and document requests. |
| 5 | **Disaster Management Workflow** | ✅ Complete | 5-Stage SDRF workflow: `SOS Logged` ➔ `Pradhan Inspection` ➔ `Lekhpal Panchnama` ➔ `DDMA Sanction` ➔ `DBT Disbursed`. |
| 6 | **Real GPS Geo-Tagging** | ✅ Complete | HTML5 Geolocation API with live coordinate capture (`Lat`, `Long`, `Accuracy`, `Timestamp`). |
| 7 | **Photo Evidence System** | ✅ Complete | Multi-photo support (Before, In-Progress, After) with automated canvas watermarking. |
| 8 | **Development Works Module** | ✅ Complete | Public & Admin modules: Project Name, Location, Budget, Contractor, and Before/After photos. |
| 9 | **Notice Board & Urgent Alerts** | ✅ Complete | Admin-controlled broadcasts with urgent ticker, dates, venues, and PDF attachments. |
| 10 | **Gram Sabha Module** | ✅ Complete | Meeting calendar, agendas, quorum attendance recording, and passed resolutions. |
| 11 | **Complaint System Workflow** | ✅ Complete | 5-Stage timeline: `Lodged` ➔ `Pradhan Review` ➔ `Gram Sabha Discussed` ➔ `Dept Escalated` ➔ `Resolved`. |
| 12 | **Complaint & Ticket Tracking** | ✅ Complete | Search by Ticket ID (`NDR-2026-...` / `EPR-2026-...`) or 10-digit mobile number. |
| 13 | **Document Assistance Desk** | ✅ Complete | Facilitation for Income, Caste, Domicile certificates, and Old Age/Widow pensions. |
| 14 | **Document Repository** | ✅ Complete | Public download archive for Gram Sabha resolutions, disaster claim forms, and audit reports. |
| 15 | **Budget Transparency** | ✅ Complete | Financial summary: Sanctioned funds (₹16.5L), Expenditure (₹11.45L), and remaining balance. |
| 16 | **Admin KPI War Room** | ✅ Complete | Real-time counters: Total Complaints, Disaster SOS Cases, Development Works, and 1-click actions. |
| 17 | **Notifications Center** | ✅ Complete | Bell icon with unread badge count, dropdown flyout, and toast alert messages. |
| 18 | **100% Hindi + English Bilingual** | ✅ Complete | Seamless live language toggle across all pages, forms, badges, modals, and tables. |
| 19 | **Accessibility & Themes** | ✅ Complete | Font resizers (`A-`, `A`, `A+`), High Contrast mode, Dark Theme, and ARIA attributes. |
| 20 | **Mobile Responsive** | ✅ Complete | Fully optimized layout for mobile phones, tablets, laptops, and desktop screens. |
| 21 | **Security & Privacy** | ✅ Complete | Prepared PDO SQL statements, XSS escaping, CORS headers, masked Aadhaar storage (last 4 digits). |
| 22 | **Government Data Verification** | ✅ Complete | Official citations (PM-Kisan, PMAY, PMFBY, SDRF) + "Verified & Last Updated" badges. |
| 23 | **Database Backup & Restore** | ✅ Complete | 1-Click JSON export and MySQL `.sql` dump generator in Admin panel. |
| 24 | **Reports & Data Export** | ✅ Complete | 1-Click CSV/Excel download for Disasters, Grievances, and Development Works. |
| 25 | **Search & Filters** | ✅ Complete | Instant keyword search + category filters for schemes, complaints, and development works. |
| 26 | **Panchayat Information Profile** | ✅ Complete | Kalyanpur Gram Panchayat demographics, ward list, representative directory, and office hours. |
| 27 | **Contact & Emergency Help** | ✅ Complete | Official helplines (1070 SDRF, 1077 District, 108 Ambulance, 1800-180-1947 Toll-free). |
| 28 | **Hosting & Deployment** | ✅ Complete | Complete instructions in [`DEPLOYMENT.md`](file:///c:/Users/pc/OneDrive/Desktop/PROJECAT/DEPLOYMENT.md) for XAMPP, LAMP, cPanel, and standalone mode. |

---

## 📂 File Structure
```
PROJECAT/
├── backend/
│   ├── config/
│   │   ├── db.php             # PDO MySQL connection
│   │   ├── cors.php           # Security & CORS headers
│   │   └── auth.php           # Authentication & Password hashing
│   └── api/
│       ├── auth.php           # Login, Registration & OTP API
│       ├── disasters.php      # Disaster SOS & GPS reporting API
│       ├── grievances.php     # Citizen complaints & tracking API
│       ├── development.php    # Development works & budget API
│       ├── gramsabha.php      # Gram Sabha meetings & resolutions API
│       ├── notices.php        # Notice board API
│       ├── documents.php      # Document assistance API
│       ├── schemes.php        # Welfare schemes search API
│       ├── dashboard.php      # Admin KPIs & CSV report exporter
│       └── backup.php         # Database backup dumps
├── api-client.js              # Universal data adapter
├── data.js                    # Core datasets & seed records
├── index.html                 # Main portal interface
├── styles.css                 # GovTech design system
├── app.js                     # Application controller & business logic
├── database.sql               # MySQL database schema & seed data
├── DEPLOYMENT.md              # Deployment guide
└── README.md                  # Documentation
```

---

## 🖥️ How to Run

### Option A: Standalone Browser Mode (Instant Execution)
Double-click [`index.html`](file:///c:/Users/pc/OneDrive/Desktop/PROJECAT/index.html) in any web browser (Chrome, Edge, Firefox, Safari).

### Option B: PHP + MySQL Server (XAMPP / LAMP)
1. Copy `PROJECAT` folder to your web server directory (`htdocs` or `www`).
2. Import `database.sql` into MySQL via phpMyAdmin (`epradhan_db`).
3. Open `http://localhost/PROJECAT/` in your browser.
4. Refer to [`DEPLOYMENT.md`](file:///c:/Users/pc/OneDrive/Desktop/PROJECAT/DEPLOYMENT.md) for full server configuration.
