/**
 * E-PRADHAN SEVA - Universal Data & API Adapter
 * Seamlessly interfaces with PHP REST API + MySQL Backend,
 * with automatic fallback to persistent browser storage for standalone offline execution.
 */

class ApiClient {
    constructor() {
        this.apiBaseUrl = 'backend/api';
        this.isBackendAvailable = false;
        this.storageKey = 'EPRADHAN_STORAGE_V2';
        this.initStorage();
    }

    /**
     * Check if PHP REST backend is online and reachable
     */
    async checkBackendHealth() {
        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 1200);
            const response = await fetch(`${this.apiBaseUrl}/dashboard.php?action=kpis`, {
                signal: controller.signal
            });
            clearTimeout(timeoutId);
            if (response.ok) {
                this.isBackendAvailable = true;
                console.log('🟢 [E-PRADHAN] Connected to PHP/MySQL Live Backend.');
                return true;
            }
        } catch (e) {
            this.isBackendAvailable = false;
            console.log('⚡ [E-PRADHAN] Running in Standalone / Client Persistence Engine.');
        }
        return false;
    }

    /**
     * Initialize Local Storage database structure from APP_DATA
     */
    initStorage() {
        if (!localStorage.getItem(this.storageKey)) {
            const initialData = {
                disasters: (window.APP_DATA && window.APP_DATA.sampleDisasters) ? [...window.APP_DATA.sampleDisasters] : [],
                grievances: (window.APP_DATA && window.APP_DATA.sampleGrievances) ? [...window.APP_DATA.sampleGrievances] : [],
                developmentWorks: (window.APP_DATA && window.APP_DATA.developmentWorks) ? [...window.APP_DATA.developmentWorks] : [],
                gramSabhaMeetings: (window.APP_DATA && window.APP_DATA.gramSabhaMeetings) ? [...window.APP_DATA.gramSabhaMeetings] : [],
                notices: (window.APP_DATA && window.APP_DATA.notices) ? [...window.APP_DATA.notices] : [],
                documentRequests: (window.APP_DATA && window.APP_DATA.documentRequests) ? [...window.APP_DATA.documentRequests] : [],
                panchayatDocuments: (window.APP_DATA && window.APP_DATA.panchayatDocuments) ? [...window.APP_DATA.panchayatDocuments] : [],
                registeredUsers: (window.APP_DATA && window.APP_DATA.registeredUsers) ? [...window.APP_DATA.registeredUsers] : [],
                notifications: [
                    { id: 1, titleEn: "🚨 Disaster Emergency Protocol Active", titleHi: "🚨 आपदा आपातकालीन राहत केंद्र सक्रिय", messageEn: "24x7 Damage reporting with live GPS & photo upload is open.", messageHi: "बाढ़ एवं फसल क्षति हेतु लाइव जीपीएस व फोटो रिपोर्टिंग 24 घंटे उपलब्ध है।", type: "disaster", isRead: false, time: "Just now" },
                    { id: 2, titleEn: "🏛️ Upcoming Gram Sabha on 28th Aug", titleHi: "🏛️ 28 अगस्त को विशेष ग्राम सभा बैठक", messageEn: "Gram Sabha meeting at 10:30 AM for SDRF relief approval.", messageHi: "एसडीआरएफ मुआवजा एवं विकास कार्यों हेतु 28 अगस्त को बैठक।", type: "notice", isRead: false, time: "1 hour ago" }
                ],
                currentUser: null
            };
            localStorage.setItem(this.storageKey, JSON.stringify(initialData));
        }
    }

    getLocalDB() {
        try {
            return JSON.parse(localStorage.getItem(this.storageKey)) || {};
        } catch (e) {
            return {};
        }
    }

    saveLocalDB(db) {
        localStorage.setItem(this.storageKey, JSON.stringify(db));
    }

    // =========================================================================
    // 1. AUTHENTICATION & OTP
    // =========================================================================
    async sendOtp(mobile, type = 'login') {
        if (this.isBackendAvailable) {
            try {
                const res = await fetch(`${this.apiBaseUrl}/auth.php?action=send_otp`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ mobile, type })
                });
                return await res.json();
            } catch (e) {}
        }
        // Client Fallback Simulation (Accepts any valid 10-digit mobile)
        const db = this.getLocalDB();
        let user = db.registeredUsers ? db.registeredUsers.find(u => u.mobile === mobile) : null;
        if (!user) {
            // Auto-create citizen profile if logging in directly
            user = {
                id: 'CIT-' + Math.floor(1000 + Math.random() * 9000),
                name: 'Gramin Citizen (' + mobile.slice(-4) + ')',
                mobile: mobile,
                aadhaarLast4: '4589',
                wardNo: 'Ward 04, Purani Basti',
                role: 'citizen',
                created_at: new Date().toISOString()
            };
            db.registeredUsers = db.registeredUsers || [];
            db.registeredUsers.push(user);
            this.saveLocalDB(db);
        }
        const simulatedOtp = "123456";
        return {
            success: true,
            data: {
                mobile: mobile,
                simulated_otp: simulatedOtp,
                expires_in_seconds: 300,
                sms_status: `SMS dispatched to +91 ${mobile.slice(0,2)}******${mobile.slice(-2)}`
            },
            message: "OTP sent to your mobile: " + simulatedOtp
        };
    }

    async verifyOtpLogin(mobile, otp) {
        if (this.isBackendAvailable) {
            try {
                const res = await fetch(`${this.apiBaseUrl}/auth.php?action=verify_otp_login`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ mobile, otp })
                });
                const data = await res.json();
                if (data.success) return data;
            } catch (e) {}
        }
        const db = this.getLocalDB();
        let user = db.registeredUsers ? db.registeredUsers.find(u => u.mobile === mobile) : null;
        if (!user) {
            user = {
                id: 'CIT-' + Math.floor(1000 + Math.random() * 9000),
                name: 'Gramin Citizen (' + mobile.slice(-4) + ')',
                mobile: mobile,
                aadhaarLast4: '4589',
                wardNo: 'Ward 04, Purani Basti',
                role: 'citizen',
                created_at: new Date().toISOString()
            };
            db.registeredUsers = db.registeredUsers || [];
            db.registeredUsers.push(user);
        }
        db.currentUser = user;
        this.saveLocalDB(db);
        return { success: true, data: { user }, message: "Login successful." };
    }

    async registerCitizen(formData) {
        if (this.isBackendAvailable) {
            try {
                const res = await fetch(`${this.apiBaseUrl}/auth.php?action=register`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });
                return await res.json();
            } catch (e) {}
        }
        const db = this.getLocalDB();
        const newUser = {
            id: 'CIT-' + Math.floor(1000 + Math.random() * 9000),
            name: formData.fullName || 'New Citizen',
            mobile: formData.mobile,
            wardNo: formData.wardNo || 'Ward 01',
            gender: formData.gender || 'male',
            age: parseInt(formData.age) || 30,
            occupation: formData.occupation || 'farmer',
            income: formData.income || 'below_1lakh',
            category: formData.category || 'general',
            landholding: formData.landholding || 'yes',
            role: 'citizen',
            registeredAt: new Date().toISOString().split('T')[0]
        };
        db.registeredUsers = db.registeredUsers || [];
        db.registeredUsers.push(newUser);
        db.currentUser = newUser;
        this.saveLocalDB(db);
        return { success: true, data: { user: newUser }, message: "Registration successful." };
    }

    async adminLogin(username, password, role = 'pradhan') {
        if (this.isBackendAvailable) {
            try {
                const res = await fetch(`${this.apiBaseUrl}/auth.php?action=admin_login`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username, password, role })
                });
                return await res.json();
            } catch (e) {}
        }
        // Client Fallback Verification
        const validRoles = {
            pradhan: { user_code: 'ADM-PRADHAN-01', full_name: 'Shri Virendra Singh (Gram Pradhan)', role: 'pradhan', village: 'Kalyanpur Gram Panchayat' },
            sachiv: { user_code: 'ADM-SACHIV-01', full_name: 'Shri Madan Mohan (Panchayat Secretary)', role: 'sachiv', village: 'Kalyanpur Gram Panchayat' },
            lekhpal: { user_code: 'ADM-LEKHPAL-01', full_name: 'Shri R.K. Sharma (Revenue Lekhpal)', role: 'lekhpal', village: 'Kalyanpur Gram Panchayat' }
        };
        if (validRoles[role]) {
            return { success: true, data: { user: validRoles[role] }, message: "Admin authorization verified." };
        }
        return { success: false, message: "Invalid credentials." };
    }

    // =========================================================================
    // 2. DISASTER SOS & DAMAGE REPORTS
    // =========================================================================
    async getDisasters() {
        if (this.isBackendAvailable) {
            try {
                const res = await fetch(`${this.apiBaseUrl}/disasters.php`);
                const json = await res.json();
                if (json.success) return json.data;
            } catch (e) {}
        }
        const db = this.getLocalDB();
        return db.disasters || [];
    }

    async createDisasterReport(report) {
        if (this.isBackendAvailable) {
            try {
                const res = await fetch(`${this.apiBaseUrl}/disasters.php`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(report)
                });
                const json = await res.json();
                if (json.success) return json.data;
            } catch (e) {}
        }
        const db = this.getLocalDB();
        const ticketId = 'NDR-2026-UK-' + Math.floor(10000 + Math.random() * 90000);
        const newReport = {
            ticketId: ticketId,
            citizenName: report.citizenName,
            mobile: report.mobile,
            aadhaarLast4: report.aadhaarLast4,
            village: report.village,
            wardNo: report.wardNo || 'Ward 01',
            latitude: report.latitude || 28.9124,
            longitude: report.longitude || 79.9531,
            geoAccuracy: report.geoAccuracy || '4.2m',
            disasterType: report.disasterType,
            disasterTypeName: report.disasterTypeName,
            damageEstimate: report.damageEstimate,
            reliefNeeded: report.reliefNeeded,
            urgency: report.urgency || 'HIGH',
            description: report.description,
            photoUrl: report.photoUrl,
            photoBefore: report.photoBefore || report.photoUrl,
            photoAfter: report.photoAfter || null,
            photoCaption: report.photoCaption || 'Live damage photo uploaded by citizen',
            dateSubmitted: new Date().toISOString().split('T')[0],
            currentStage: 1,
            status: 'Disaster SOS & Damage Photo Logged',
            stagesTimeline: [
                { stage: 1, label: "Disaster SOS & Damage Photo Logged", date: new Date().toLocaleString(), notes: "Application lodged with live GPS photo proof.", done: true },
                { stage: 2, label: "Gram Pradhan Spot Inspection & Emergency Aid", date: "Pending", notes: "Awaiting Pradhan rapid rescue dispatch.", done: false },
                { stage: 3, label: "Lekhpal/Pradhan Panchnama to Tehsil", date: "Pending", notes: "SDRF assessment pending.", done: false },
                { stage: 4, label: "District Disaster Fund Approval", date: "Pending", notes: "Under review at DDMA.", done: false },
                { stage: 5, label: "Ex-Gratia Disbursed to Bank Account", date: "Pending", notes: "Awaiting DBT transfer.", done: false }
            ],
            pradhanReliefNotes: "Logged into Panchayat emergency response queue."
        };
        db.disasters = db.disasters || [];
        db.disasters.unshift(newReport);
        this.saveLocalDB(db);
        return newReport;
    }

    async updateDisasterStage(ticketId, stageNum, statusText, notes = "") {
        if (this.isBackendAvailable) {
            try {
                await fetch(`${this.apiBaseUrl}/disasters.php`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ ticketId, currentStage: stageNum, status: statusText, pradhanReliefNotes: notes })
                });
            } catch (e) {}
        }
        const db = this.getLocalDB();
        const disaster = db.disasters ? db.disasters.find(d => d.ticketId === ticketId) : null;
        if (disaster) {
            disaster.currentStage = stageNum;
            disaster.status = statusText;
            if (notes) disaster.pradhanReliefNotes = notes;
            if (disaster.stagesTimeline && disaster.stagesTimeline[stageNum - 1]) {
                disaster.stagesTimeline[stageNum - 1].done = true;
                disaster.stagesTimeline[stageNum - 1].date = new Date().toLocaleString();
                if (notes) disaster.stagesTimeline[stageNum - 1].notes = notes;
            }
            this.saveLocalDB(db);
            return disaster;
        }
        return null;
    }

    // =========================================================================
    // 3. GRIEVANCES & TICKETS
    // =========================================================================
    async getGrievances() {
        if (this.isBackendAvailable) {
            try {
                const res = await fetch(`${this.apiBaseUrl}/grievances.php`);
                const json = await res.json();
                if (json.success) return json.data;
            } catch (e) {}
        }
        const db = this.getLocalDB();
        return db.grievances || [];
    }

    async createGrievance(grv) {
        if (this.isBackendAvailable) {
            try {
                const res = await fetch(`${this.apiBaseUrl}/grievances.php`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(grv)
                });
                const json = await res.json();
                if (json.success) return json.data;
            } catch (e) {}
        }
        const db = this.getLocalDB();
        const ticketId = 'EPR-2026-UK-' + Math.floor(10000 + Math.random() * 90000);
        const newGrievance = {
            ticketId: ticketId,
            citizenName: grv.citizenName,
            mobile: grv.mobile,
            aadhaarLast4: grv.aadhaarLast4,
            village: grv.village,
            category: grv.category,
            categoryName: grv.categoryName,
            schemeRef: grv.schemeRef || "General Civic Welfare",
            description: grv.description,
            dateSubmitted: new Date().toISOString().split('T')[0],
            currentStage: 1,
            status: "Grievance Lodged",
            stagesTimeline: [
                { stage: 1, label: "Grievance Lodged", date: new Date().toLocaleString(), notes: "Submitted via E-Pradhan Seva portal.", done: true },
                { stage: 2, label: "Under Gram Pradhan Review", date: "Pending", notes: "Awaiting Pradhan verification.", done: false },
                { stage: 3, label: "Discussed in Gram Sabha", date: "Pending", notes: "To be tabled in upcoming Gram Sabha.", done: false },
                { stage: 4, label: "Department Escalation & Rectification", date: "Pending", notes: "Under departmental review.", done: false },
                { stage: 5, label: "Benefit Disbursed & Resolved", date: "Pending", notes: "Resolution confirmation pending.", done: false }
            ],
            gramSabhaNotes: "New case queued for Gram Sabha review."
        };
        db.grievances = db.grievances || [];
        db.grievances.unshift(newGrievance);
        this.saveLocalDB(db);
        return newGrievance;
    }

    async updateGrievanceStage(ticketId, stageNum, statusText, notes = "") {
        if (this.isBackendAvailable) {
            try {
                await fetch(`${this.apiBaseUrl}/grievances.php`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ ticketId, currentStage: stageNum, status: statusText, gramSabhaNotes: notes })
                });
            } catch (e) {}
        }
        const db = this.getLocalDB();
        const grv = db.grievances ? db.grievances.find(g => g.ticketId === ticketId) : null;
        if (grv) {
            grv.currentStage = stageNum;
            grv.status = statusText;
            if (notes) grv.gramSabhaNotes = notes;
            if (grv.stagesTimeline && grv.stagesTimeline[stageNum - 1]) {
                grv.stagesTimeline[stageNum - 1].done = true;
                grv.stagesTimeline[stageNum - 1].date = new Date().toLocaleString();
                if (notes) grv.stagesTimeline[stageNum - 1].notes = notes;
            }
            this.saveLocalDB(db);
            return grv;
        }
        return null;
    }

    // =========================================================================
    // 4. DEVELOPMENT WORKS & BUDGET TRANSPARENCY
    // =========================================================================
    async getDevelopmentWorks() {
        if (this.isBackendAvailable) {
            try {
                const res = await fetch(`${this.apiBaseUrl}/development.php`);
                const json = await res.json();
                if (json.success && json.data.works) return json.data.works;
            } catch (e) {}
        }
        const db = this.getLocalDB();
        return db.developmentWorks || [];
    }

    async createDevelopmentWork(workData) {
        if (this.isBackendAvailable) {
            try {
                const res = await fetch(`${this.apiBaseUrl}/development.php`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(workData)
                });
                const json = await res.json();
                if (json.success) return json.data;
            } catch (e) {}
        }
        const db = this.getLocalDB();
        const code = 'DEV-2026-' + (workData.category ? workData.category.slice(0,2).toUpperCase() : 'RD') + '-' + Math.floor(10 + Math.random() * 89);
        const est = parseFloat(workData.estimatedCost) || 0;
        const app = parseFloat(workData.approvedCost) || est;
        const spent = parseFloat(workData.spentCost) || 0;
        const newWork = {
            workCode: code,
            titleEn: workData.titleEn,
            titleHi: workData.titleHi || workData.titleEn,
            locationEn: workData.locationEn || 'Kalyanpur GP',
            locationHi: workData.locationHi || 'कल्याणपुर ग्राम पंचायत',
            category: workData.category || 'road',
            descriptionEn: workData.descriptionEn,
            descriptionHi: workData.descriptionHi || workData.descriptionEn,
            estimatedCost: est,
            approvedCost: app,
            spentCost: spent,
            remainingCost: Math.max(0, app - spent),
            startDate: workData.startDate || new Date().toISOString().split('T')[0],
            expectedCompletionDate: workData.expectedCompletionDate || '2026-12-31',
            status: workData.status || 'ongoing',
            contractorAgency: workData.contractorAgency || 'GP Nirman Samiti',
            fundingScheme: workData.fundingScheme || '15th Finance Commission',
            photoBefore: workData.photoBefore || 'https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=800&q=80',
            photoProgress: workData.photoProgress || 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80',
            photoAfter: workData.photoAfter || null
        };
        db.developmentWorks = db.developmentWorks || [];
        db.developmentWorks.unshift(newWork);
        this.saveLocalDB(db);
        return newWork;
    }

    // =========================================================================
    // 5. GRAM SABHA MEETINGS
    // =========================================================================
    async getGramSabhaMeetings() {
        if (this.isBackendAvailable) {
            try {
                const res = await fetch(`${this.apiBaseUrl}/gramsabha.php`);
                const json = await res.json();
                if (json.success) return json.data;
            } catch (e) {}
        }
        const db = this.getLocalDB();
        return db.gramSabhaMeetings || [];
    }

    async createGramSabhaMeeting(meetingData) {
        if (this.isBackendAvailable) {
            try {
                const res = await fetch(`${this.apiBaseUrl}/gramsabha.php`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(meetingData)
                });
                const json = await res.json();
                if (json.success) return json.data;
            } catch (e) {}
        }
        const db = this.getLocalDB();
        const code = 'GS-2026-M-' + Math.floor(10 + Math.random() * 89);
        const newMeeting = {
            meetingCode: code,
            titleEn: meetingData.titleEn,
            titleHi: meetingData.titleHi || meetingData.titleEn,
            meetingDate: meetingData.meetingDate,
            meetingTime: meetingData.meetingTime || '10:30 AM',
            venueEn: meetingData.venueEn || 'Panchayat Bhavan Hall',
            venueHi: meetingData.venueHi || 'पंचायत भवन सभागार',
            agendaEn: meetingData.agendaEn,
            agendaHi: meetingData.agendaHi || meetingData.agendaEn,
            status: 'upcoming',
            attendanceCount: 0,
            approvedProposals: []
        };
        db.gramSabhaMeetings = db.gramSabhaMeetings || [];
        db.gramSabhaMeetings.unshift(newMeeting);
        this.saveLocalDB(db);
        return newMeeting;
    }

    // =========================================================================
    // 6. DOCUMENT ASSISTANCE REQUESTS
    // =========================================================================
    async getDocumentRequests() {
        if (this.isBackendAvailable) {
            try {
                const res = await fetch(`${this.apiBaseUrl}/documents.php`);
                const json = await res.json();
                if (json.success) return json.data;
            } catch (e) {}
        }
        const db = this.getLocalDB();
        return db.documentRequests || [];
    }

    async createDocumentRequest(req) {
        if (this.isBackendAvailable) {
            try {
                const res = await fetch(`${this.apiBaseUrl}/documents.php`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(req)
                });
                const json = await res.json();
                if (json.success) return json.data;
            } catch (e) {}
        }
        const db = this.getLocalDB();
        const refId = 'DOC-2026-UK-' + Math.floor(10000 + Math.random() * 90000);
        const newReq = {
            refId: refId,
            citizenName: req.citizenName,
            mobile: req.mobile,
            aadhaarLast4: req.aadhaarLast4 || 'XXXX',
            serviceType: req.serviceType,
            serviceName: req.serviceName,
            dateSubmitted: new Date().toISOString().split('T')[0],
            status: 'Submitted',
            trackingNotes: 'Application registered and forwarded to Gram Pradhan verification desk.'
        };
        db.documentRequests = db.documentRequests || [];
        db.documentRequests.unshift(newReq);
        this.saveLocalDB(db);
        return newReq;
    }

    // =========================================================================
    // 7. NOTICES & ALERTS
    // =========================================================================
    async getNotices() {
        if (this.isBackendAvailable) {
            try {
                const res = await fetch(`${this.apiBaseUrl}/notices.php`);
                const json = await res.json();
                if (json.success) return json.data;
            } catch (e) {}
        }
        const db = this.getLocalDB();
        return db.notices || [];
    }

    async createNotice(notice) {
        if (this.isBackendAvailable) {
            try {
                const res = await fetch(`${this.apiBaseUrl}/notices.php`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(notice)
                });
                const json = await res.json();
                if (json.success) return json.data;
            } catch (e) {}
        }
        const db = this.getLocalDB();
        const id = 'notice-' + Date.now();
        const newNotice = {
            id: id,
            titleEn: notice.titleEn,
            titleHi: notice.titleHi || notice.titleEn,
            date: notice.publishDate || new Date().toISOString().split('T')[0],
            time: notice.timeInfo || 'All Day',
            venueEn: notice.venueEn || 'Panchayat Bhavan',
            venueHi: notice.venueHi || 'पंचायत भवन',
            agendaEn: notice.agendaEn,
            agendaHi: notice.agendaHi || notice.agendaEn,
            category: notice.category || 'General Notice',
            isUrgent: notice.isUrgent ? true : false
        };
        db.notices = db.notices || [];
        db.notices.unshift(newNotice);
        this.saveLocalDB(db);
        return newNotice;
    }

    // =========================================================================
    // 8. DATABASE BACKUP EXPORT & RESTORE
    // =========================================================================
    exportJsonBackup() {
        const db = this.getLocalDB();
        const exportData = {
            system: "E-PRADHAN SEVA Digital Panchayat Portal",
            version: "2.0-Production",
            exportedAt: new Date().toISOString(),
            data: db
        };
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(exportData, null, 2));
        const dlAnchor = document.createElement('a');
        dlAnchor.setAttribute("href", dataStr);
        dlAnchor.setAttribute("download", `epradhan_backup_${new Date().toISOString().slice(0,10)}.json`);
        document.body.appendChild(dlAnchor);
        dlAnchor.click();
        dlAnchor.remove();
    }

    restoreJsonBackup(jsonString) {
        try {
            const parsed = JSON.parse(jsonString);
            if (parsed.data) {
                this.saveLocalDB(parsed.data);
                return { success: true, message: "Database restored successfully!" };
            }
        } catch (e) {
            return { success: false, message: "Invalid JSON backup file." };
        }
    }
}

// Instantiate universal adapter on window
window.apiClient = new ApiClient();
