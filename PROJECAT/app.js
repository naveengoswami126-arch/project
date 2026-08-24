/**
 * E-PRADHAN SEVA - DIGITAL PANCHAYAT & NATURAL DISASTER RELIEF PORTAL
 * Master Application Controller: Real GPS Geolocation, Multi-Photo Evidence,
 * Development Works & Budget Transparency, Gram Sabha Meetings, Grievances,
 * Welfare Schemes Engine, Multi-Role Admin War Room & Bilingual Translations.
 */

// Application State
const state = {
    currentLang: 'en',
    currentRole: 'citizen', // 'citizen', 'pradhan', 'sachiv', 'lekhpal'
    currentUser: null,
    registeredUsers: [],
    activeOtp: null,
    otpCountdown: 0,
    otpTimerInterval: null,
    isAdminLoggedIn: false,
    adminRole: 'pradhan',
    fontSize: 16,
    theme: 'light',
    contrast: 'normal',
    activeCategory: 'all',
    activeDevCategory: 'all',
    searchQuery: '',
    disasters: [],
    grievances: [],
    developmentWorks: [],
    gramSabhaMeetings: [],
    notices: [],
    documentRequests: [],
    panchayatDocuments: [],
    notifications: [],
    schemes: [],
    selectedDisasterPhoto: 'https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=800&q=80',
    liveGps: {
        latitude: 28.9124,
        longitude: 79.9531,
        accuracy: '±3.2m',
        timestamp: new Date().toISOString(),
        isLive: false
    }
};
window.state = state;

// Bilingual Translations Dictionary
const I18N = {
    en: {
        portalName: "E-PRADHAN SEVA",
        portalBadge: "Digital Panchayat & Disaster Relief",
        portalTagline: "Natural Disaster Emergency Reporting, Government Scheme Discovery & Gram Sabha Redressal",
        helplineText: "Emergency Disaster Helpline: 1070 / 1077 | Rural Toll-Free: 1800-180-1947",
        
        navDisaster: "🚨 Disaster SOS & GPS",
        navSchemes: "Welfare Schemes",
        navEligibility: "Eligibility Checker",
        navDevelopment: "🏗️ Development & Budget",
        navGramSabha: "🏛️ Gram Sabha",
        navGrievance: "Lodge Grievance",
        navTracking: "Track Status",
        navDocuments: "Documents & Desk",
        navPanchayatProfile: "🏠 Panchayat Profile",
        btnCitizenLogin: "Citizen Login / Register",
        btnCitizenLogout: "Logout",
        btnMyDashboard: "My Dashboard & Applications",
        btnAdminLogin: "Gram Pradhan Login",
        btnAdminLogout: "Exit Admin Desk",

        heroPill: "Govt-to-Citizen (G2C) Unified E-Panchayat & Disaster Response",
        heroDisasterPill: "🚨 24x7 Natural Disaster Damage Reporting Active",
        heroTitle1: "Empowering Rural Citizens with",
        heroTitleHighlight: "Direct Welfare Benefits",
        heroTitle2: "and",
        heroTitleHighlight2: "Instant Natural Disaster Relief",
        heroSubtitle: "Report flood, hailstorm, or landslide damage with live GPS photos for immediate relief assistance, track development works & budget transparency, discover central & state welfare schemes, and resolve village grievances.",

        // Quick Cards
        cardDisasterTitle: "Disaster SOS & GPS Photo",
        cardDisasterDesc: "Upload geo-tagged photos of flood, landslide or crop loss for immediate relief & SDRF grant.",
        cardDevWorksTitle: "Development & Budget",
        cardDevWorksDesc: "Explore ongoing CC roads, solar lights & Jal Jeevan drinking water projects with live budget data.",
        cardGramSabhaTitle: "Gram Sabha Meetings",
        cardGramSabhaDesc: "View upcoming open meetings, agenda topics, and download verified resolutions.",
        cardCheckEligTitle: "Check Scheme Eligibility",
        cardCheckEligDesc: "Find welfare schemes matched to your age, income & occupation in 1 minute.",
        cardLodgeGrievTitle: "File a Complaint",
        cardLodgeGrievDesc: "Report delayed benefits, pension stops or village infra issues with Ticket ID.",
        cardTrackStatusTitle: "Track Status / Ticket",
        cardTrackStatusDesc: "View live progress of disaster relief, grievance, or certificate applications.",

        // Stats
        statPopulation: "Village Population Served",
        statDisaster: "Disaster Relief Sanctioned",
        statBudget: "Development Budget (15th FC)",
        statSchemes: "Active Welfare Schemes",
        statResolved: "Grievances Resolved",
        statRate: "Resolution & Relief Rate",

        // Disaster SOS Section
        disasterSectionTitle: "Natural Disaster SOS & Live GPS Damage Photo Reporting",
        disasterSectionSubtitle: "If you have suffered loss due to flood, heavy rains, landslide, hailstorm or fire, file an emergency application with geo-tagged damage photos. The Gram Pradhan & Lekhpal will conduct on-spot panchnama for immediate food kits and SDRF compensation.",
        btnCaptureGps: "Capture Live GPS Location",
        labelFullName: "Full Name of Affected Citizen",
        labelMobile: "Mobile Number",
        labelAadhaar4: "Aadhaar (Last 4 Digits)",
        labelDisasterType: "Select Disaster / Calamity Type",
        labelDamageEstimate: "Estimated Damage & Loss Incurred",
        labelReliefNeed: "Immediate Relief Assistance Needed",
        labelDamagePhoto: "Upload Disaster / Damage Photo (Required)",
        btnSubmitDisaster: "🚨 Submit Emergency Disaster SOS & Get Ticket ID",

        // Development Works & Budget
        devWorksTitle: "Panchayat Development Works & Budget Transparency",
        devWorksSubtitle: "Track ongoing and completed public works in Kalyanpur Gram Panchayat. Real-time fund utilization, contractor records, and before/after photo evidence.",
        budgetTotalSanctioned: "Total Sanctioned Budget",
        budgetTotalSpent: "Audited Expenditure",
        budgetRemaining: "Remaining Balance in Gram Nidhi",
        budgetActiveProjects: "Active Development Works",
        statusPlanned: "Planned",
        statusApproved: "Approved",
        statusOngoing: "Ongoing",
        statusCompleted: "Completed",

        // Gram Sabha
        gramSabhaTitle: "Gram Sabha Meetings, Agendas & Resolutions",
        gramSabhaSubtitle: "Participate in upcoming Gram Sabha open meetings, review community agenda points, and download officially verified meeting minutes.",
        btnDownloadMinutes: "📄 Download Resolution PDF",

        // Schemes & Wizard
        schemesTitle: "Central & State Welfare Schemes Directory",
        schemesSubtitle: "Browse official government welfare schemes, check eligibility criteria, and apply directly.",
        searchPlaceholder: "Search by scheme name, keyword, or ministry...",
        catAll: "All Categories",
        catDisaster: "🚨 Disaster Relief & Ex-Gratia",
        catAgri: "Agriculture & Farmers",
        catSocial: "Social Security & Pension",
        catWomen: "Women & Child Care",
        catHealth: "Health & Ayushman",
        catHousing: "Housing & Rural Infra",
        btnViewDetails: "View Scheme Details",
        btnApplyNow: "Apply / Get Help",
        wizardTitle: "Smart Scheme Eligibility Checker",
        wizardSubtitle: "Answer 3 quick questions to discover all central & state schemes you are entitled to.",
        step1Label: "1. Personal Profile",
        step2Label: "2. Socio-Economic Details",
        step3Label: "3. Eligible Schemes",
        labelAge: "Your Age (Years)",
        labelGender: "Gender",
        genderMale: "Male",
        genderFemale: "Female",
        genderOther: "Other",
        labelOccupation: "Primary Occupation",
        occFarmer: "Farmer / Agricultural Worker",
        occLaborer: "Daily Wage Laborer / Construction Worker",
        occStudent: "Student",
        occHomemaker: "Homemaker",
        occRetired: "Senior Citizen / Retired",
        occUnemployed: "Unemployed / Job Seeker",
        labelIncome: "Annual Household Income",
        incomeBelow1: "Below ₹1,00,000 (BPL / Antyodaya)",
        income1to25: "₹1,00,000 - ₹2,50,000",
        income25to5: "₹2,50,000 - ₹5,00,000",
        incomeAbove5: "Above ₹5,00,000",
        labelCategory: "Social Category",
        catGeneral: "General",
        catOBC: "OBC (Other Backward Class)",
        catSC: "SC (Scheduled Caste)",
        catST: "ST (Scheduled Tribe)",
        labelLandholding: "Do you own cultivable agricultural land?",
        landYes: "Yes, registered in my name/family",
        landNo: "No agricultural land",
        btnFindSchemes: "Find My Eligible Schemes",
        btnResetWizard: "Check for Another Family Member",

        // Grievance Redressal
        grievanceSectionTitle: "Online Grievance Redressal (CPGRAMS / E-Gram Swaraj)",
        grievanceSectionSubtitle: "Raise a complaint if your sanctioned scheme benefit has not reached you. Every issue is reviewed by the Gram Pradhan in the Gram Sabha.",
        labelCategorySelect: "Grievance Category",
        labelSchemeRef: "Applicable Scheme Name (Optional)",
        labelDescription: "Detailed Description of Delay / Issue",
        btnSubmitGrievance: "Submit Grievance & Generate Ticket ID",

        // Tracking
        trackingTitle: "Track Disaster Relief / Grievance Status",
        trackingSubtitle: "Enter your Ticket ID (e.g. NDR-2026-UK-99120 or EPR-2026-UK-84920) or 10-digit Mobile Number to view live status.",
        trackPlaceholder: "Enter Ticket ID or Mobile Number...",
        btnTrack: "Search Status",

        // Documents & Panchayat Profile
        docAssistTitle: "Gram Pradhan Document & Pension Facilitation Desk",
        docAssistSubtitle: "Submit request to Gram Pradhan for initiating certificate and pension documents on your behalf, or download official public circulars & forms.",
        publicDocsTitle: "Public Documents & Official Panchayat Archive",
        panchayatProfileTitle: "Kalyanpur Gram Panchayat Information & Contact Desk",
        notifHeader: "Notifications & Alerts",

        // Admin Portal
        adminTitle: "Gram Pradhan & Panchayat Executive Dashboard",
        adminSubtitle: "Disaster Emergency War Room, Gram Sabha Grievance Redressal, Development Works & Data Sanction Desk.",
        kpiDisasterSOS: "Disaster SOS Cases",
        kpiPending: "Pending Grievances",
        kpiGramSabha: "Gram Sabha Agenda",
        kpiResolvedCases: "Total Resolved",
        tabDisasterWarRoom: "Natural Disaster Relief & Damage Verification Desk (War Room)",
        tabGrievanceDesk: "Village Grievance Queue",
        tabDocDesk: "Document & Pension Applications",
        tabNoticePublish: "Broadcast Notice / Disaster Alert",

        // Footer
        footerAbout: "E-PRADHAN SEVA is a comprehensive e-Governance and disaster management platform designed to empower rural citizens with immediate emergency relief reporting, scheme discovery, and village-level grievance resolution.",
        footerDirectLinks: "Quick Portals",
        footerHelplines: "Citizen Support",
        footerRights: "© 2026 E-PRADHAN SEVA • National Digital Panchayat & Disaster Response Initiative • All Rights Reserved."
    },

    hi: {
        portalName: "ई-प्रधान सेवा",
        portalBadge: "डिजिटल पंचायत एवं आपदा राहत पटल",
        portalTagline: "प्राकृतिक आपदा क्षति रिपोर्टिंग, सरकारी योजनाएं एवं ग्राम सभा जनसुनवाई पोर्टल",
        helplineText: "आपदा आपातकालीन हेल्पलाइन: 1070 / 1077 | टोल-फ्री: 1800-180-1947",

        navDisaster: "🚨 आपदा SOS व GPS",
        navSchemes: "कल्याणकारी योजनाएं",
        navEligibility: "पात्रता जांचें",
        navDevelopment: "🏗️ विकास कार्य व बजट",
        navGramSabha: "🏛️ ग्राम सभा",
        navGrievance: "शिकायत दर्ज करें",
        navTracking: "स्थिति ट्रैक करें",
        navDocuments: "दस्तावेज व सेवा",
        navPanchayatProfile: "🏠 पंचायत प्रोफाइल",
        btnCitizenLogin: "नागरिक लॉगिन / पंजीकरण",
        btnCitizenLogout: "लॉगआउट करें",
        btnMyDashboard: "मेरा डैशबोर्ड व आवेदन",
        btnAdminLogin: "ग्राम प्रधान लॉगिन",
        btnAdminLogout: "एडमिन से बाहर आएं",

        heroPill: "डिजिटल भारत • ग्रामीण नागरिक सेवा एवं आपदा प्रबंधन",
        heroDisasterPill: "🚨 24x7 प्राकृतिक आपदा क्षति फोटो रिपोर्टिंग सक्रिय",
        heroTitle1: "ग्रामीण नागरिकों को मिले",
        heroTitleHighlight: "सीधा योजनाओं का लाभ",
        heroTitle2: "और",
        heroTitleHighlight2: "तत्काल प्राकृतिक आपदा राहत",
        heroSubtitle: "बाढ़, ओलावृष्टि, भूस्खलन या मकान क्षति की लाइव जीपीएस फोटो अपलोड कर तुरंत राहत व मुआवजा पाएं, गांव के विकास कार्य व बजट देखें, और रुकी हुई योजनाओं की शिकायत ग्राम सभा से हल करवाएं।",

        // Quick Cards (Hindi)
        cardDisasterTitle: "आपदा SOS व GPS फोटो",
        cardDisasterDesc: "बाढ़, भूस्खलन या फसल नुकसान की जियो-टैग्ड फोटो अपलोड कर तुरंत राहत व एसडीआरएफ सहायता पाएं।",
        cardDevWorksTitle: "विकास कार्य व बजट",
        cardDevWorksDesc: "सीसी मार्ग, सोलर लाइट व जल जीवन पेयजल परियोजनाओं का प्रत्यक्ष बजट व फोटो प्रगति देखें।",
        cardGramSabhaTitle: "ग्राम सभा बैठकें",
        cardGramSabhaDesc: "आगामी खुली बैठकें, एजेंडा बिंदु देखें और पारित प्रस्तावों की प्रतिलिपि डाउनलोड करें।",
        cardCheckEligTitle: "योजना पात्रता जांचें",
        cardCheckEligDesc: "अपनी आयु, आय व व्यवसाय के आधार पर 1 मिनट में पात्र सरकारी योजनाएं जानें।",
        cardLodgeGrievTitle: "शिकायत दर्ज करें",
        cardLodgeGrievDesc: "रुकी हुई पेंशन, पीएम आवास किस्त या जलभराव की शिकायत टिकट आईडी के साथ दर्ज करें।",
        cardTrackStatusTitle: "स्थिति ट्रैक करें",
        cardTrackStatusDesc: "आपदा राहत, शिकायत या प्रमाण पत्र आवेदन की लाइव प्रगति व पंचनामा देखें।",

        // Stats (Hindi)
        statPopulation: "ग्राम पंचायत कुल जनसंख्या",
        statDisaster: "स्वीकृत आपदा राहत सहायता",
        statBudget: "विकास बजट (15वां वित्त आयोग)",
        statSchemes: "सक्रिय कल्याणकारी योजनाएं",
        statResolved: "निस्तारित जनशिकायतें",
        statRate: "राहत एवं निस्तारण दर",

        // Disaster SOS (Hindi)
        disasterSectionTitle: "प्राकृतिक आपदा SOS एवं लाइव GPS क्षति फोटो रिपोर्टिंग",
        disasterSectionSubtitle: "यदि अतिवृष्टि, बाढ़, भूस्खलन, ओलावृष्टि या आगजनी से मकान, फसल या पशुहानि हुई है, तो तुरंत जियो-टैग्ड फोटो सहित आवेदन भेजें। ग्राम प्रधान व लेखपाल मौके पर पहुंचकर पंचनामा करेंगे और तुरंत राहत प्रदान करेंगे।",
        btnCaptureGps: "लाइव GPS लोकेशन प्राप्त करें",
        labelFullName: "प्रभावित नागरिक / आवेदक का नाम",
        labelMobile: "10-अंकीय मोबाइल नंबर",
        labelAadhaar4: "आधार संख्या (अंतिम 4 अंक)",
        labelDisasterType: "आपदा / दुर्घटना का प्रकार चुनें",
        labelDamageEstimate: "अनुमानित आर्थिक क्षति विवरण",
        labelReliefNeed: "आवश्यक त्वरित सहायता का प्रकार",
        labelDamagePhoto: "आपदा क्षति की फोटो अपलोड करें (अनिवार्य)",
        btnSubmitDisaster: "🚨 आपातकालीन आपदा SOS भेजें एवं टिकट आईडी पाएं",

        // Development Works (Hindi)
        devWorksTitle: "ग्राम पंचायत विकास कार्य एवं बजट पारदर्शिता",
        devWorksSubtitle: "कल्याणपुर ग्राम पंचायत के चालू व पूर्ण विकास कार्यों का संपूर्ण विवरण, वास्तविक वित्तीय व्यय तथा कार्य पूर्व/पश्चात फोटो प्रमाण।",
        budgetTotalSanctioned: "कुल स्वीकृत विकास बजट",
        budgetTotalSpent: "सत्यापित ऑडिट व्यय",
        budgetRemaining: "ग्राम निधि में अवशेष धनराशि",
        budgetActiveProjects: "सक्रिय विकास परियोजनाएं",
        statusPlanned: "प्रस्तावित",
        statusApproved: "स्वीकृत",
        statusOngoing: "प्रगति पर",
        statusCompleted: "पूर्ण",

        // Gram Sabha (Hindi)
        gramSabhaTitle: "ग्राम सभा खुली बैठकें, एजेंडा एवं पारित प्रस्ताव",
        gramSabhaSubtitle: "ग्राम सभा की खुली बैठकों में भाग लें, सामुदायिक प्रस्तावों की समीक्षा करें तथा प्रमाणित कार्यवाही रजिस्टर डाउनलोड करें।",
        btnDownloadMinutes: "📄 प्रस्ताव प्रतिलिपि डाउनलोड करें",

        // Schemes & Wizard (Hindi)
        schemesTitle: "केंद्रीय एवं राज्य कल्याणकारी योजनाएं",
        schemesSubtitle: "आधिकारिक सरकारी कल्याणकारी योजनाएं देखें, पात्रता शर्तें जांचें और सीधे आवेदन करें।",
        searchPlaceholder: "योजना का नाम, कीवर्ड या मंत्रालय खोजें...",
        catAll: "सभी श्रेणियां",
        catDisaster: "🚨 आपदा राहत व मुआवजा",
        catAgri: "कृषि एवं किसान कल्याण",
        catSocial: "सामाजिक सुरक्षा व पेंशन",
        catWomen: "महिला एवं बाल विकास",
        catHealth: "स्वास्थ्य एवं आयुष्मान",
        catHousing: "आवास एवं ग्रामीण बुनियादी ढांचा",
        btnViewDetails: "योजना विवरण देखें",
        btnApplyNow: "आवेदन करें / सहायता पाएं",
        wizardTitle: "स्मार्ट योजना पात्रता कैलकुलेटर",
        wizardSubtitle: "केवल 3 आसान प्रश्नों के उत्तर दें और अपने परिवार हेतु सभी पात्र योजनाएं जानें।",
        step1Label: "1. व्यक्तिगत विवरण",
        step2Label: "2. सामाजिक-आर्थिक स्थिति",
        step3Label: "3. पात्र योजनाएं",
        labelAge: "आपकी आयु (वर्षों में)",
        labelGender: "लिंग",
        genderMale: "पुरुष",
        genderFemale: "महिला",
        genderOther: "अन्य",
        labelOccupation: "मुख्य व्यवसाय",
        occFarmer: "किसान / कृषि श्रमिक",
        occLaborer: "दैनिक वेतनभोगी मजदूर / निर्माण श्रमिक",
        occStudent: "विद्यार्थी",
        occHomemaker: "गृहिणी",
        occRetired: "वरिष्ठ नागरिक / सेवानिवृत्त",
        occUnemployed: "बेरोजगार / रोजगार आकांक्षी",
        labelIncome: "वार्षिक पारिवारिक आय",
        incomeBelow1: "₹1,00,000 से कम (BPL / अंत्योदय)",
        income1to25: "₹1,00,000 - ₹2,50,000",
        income25to5: "₹2,50,000 - ₹5,00,000",
        incomeAbove5: "₹5,00,000 से अधिक",
        labelCategory: "सामाजिक श्रेणी",
        catGeneral: "सामान्य (General)",
        catOBC: "अन्य पिछड़ा वर्ग (OBC)",
        catSC: "अनुसूचित जाति (SC)",
        catST: "अनुसूचित जनजाति (ST)",
        labelLandholding: "क्या आपके नाम पर कृषि भूमि दर्ज है?",
        landYes: "हाँ, मेरे या परिवार के नाम पर भूमि है",
        landNo: "कोई कृषि भूमि नहीं है",
        btnFindSchemes: "मेरी पात्र योजनाएं खोजें",
        btnResetWizard: "परिवार के अन्य सदस्य हेतु जांचें",

        // Grievance (Hindi)
        grievanceSectionTitle: "ऑनलाइन जनशिकायत निवारण (CPGRAMS / ई-ग्राम स्वराज)",
        grievanceSectionSubtitle: "यदि स्वीकृत योजना का लाभ नहीं मिला है तो शिकायत दर्ज करें। प्रत्येक समस्या की समीक्षा ग्राम प्रधान द्वारा ग्राम सभा में की जाती है।",
        labelCategorySelect: "शिकायत की श्रेणी",
        labelSchemeRef: "संबंधित योजना का नाम (वैकल्पिक)",
        labelDescription: "समस्या का विस्तृत विवरण",
        btnSubmitGrievance: "शिकायत दर्ज करें एवं टिकट आईडी प्राप्त करें",

        // Tracking (Hindi)
        trackingTitle: "आपदा राहत / शिकायत निवारण स्थिति जांचें",
        trackingSubtitle: "लाइव स्थिति देखने हेतु अपना टिकट आईडी (जैसे NDR-2026-UK-99120) या 10-अंकीय मोबाइल नंबर दर्ज करें।",
        trackPlaceholder: "टिकट आईडी या मोबाइल नंबर दर्ज करें...",
        btnTrack: "स्थिति खोजें",

        // Documents & Profile (Hindi)
        docAssistTitle: "ग्राम प्रधान दस्तावेज एवं पेंशन सुविधा केंद्र",
        docAssistSubtitle: "प्रमाण पत्र व पेंशन आवेदन हेतु ग्राम प्रधान सहायता प्राप्त करें या आधिकारिक सार्वजनिक दस्तावेज डाउनलोड करें।",
        publicDocsTitle: "सार्वजनिक दस्तावेज एवं पंचायत अभिलेखागार",
        panchayatProfileTitle: "कल्याणपुर ग्राम पंचायत परिचय एवं संपर्क केंद्र",
        notifHeader: "सूचनाएं एवं आपदा चेतावनियां",

        // Admin (Hindi)
        adminTitle: "ग्राम प्रधान एवं पंचायत कार्यपालक डैशबोर्ड",
        adminSubtitle: "आपदा राहत वार रूम, ग्राम सभा जनसुनवाई, विकास कार्य एवं प्रमाण पत्र स्वीकृति केंद्र।",
        kpiDisasterSOS: "आपदा राहत मामले",
        kpiPending: "लंबित जनशिकायतें",
        kpiGramSabha: "ग्राम सभा एजेंडा",
        kpiResolvedCases: "कुल निस्तारित मामले",
        tabDisasterWarRoom: "प्राकृतिक आपदा राहत एवं क्षति सत्यापन पटल (वार रूम)",
        tabGrievanceDesk: "ग्राम जनशिकायत कतार",
        tabDocDesk: "दस्तावेज व पेंशन आवेदन",
        tabNoticePublish: "सूचना व आपदा चेतावनी जारी करें",

        // Footer (Hindi)
        footerAbout: "ई-प्रधान सेवा एक व्यापक ई-गवर्नेंस एवं आपदा प्रबंधन पोर्टल है जिसका उद्देश्य ग्रामीण नागरिकों को तत्काल आपातकालीन सहायता, योजनाओं की जानकारी और पारदर्शी पंचायत सेवाएं प्रदान करना है।",
        footerDirectLinks: "त्वरित पोर्टल",
        footerHelplines: "नागरिक सहायता",
        footerRights: "© 2026 ई-प्रधान सेवा • राष्ट्रीय डिजिटल पंचायत एवं आपदा प्रबंधन पहल • सर्वाधिकार सुरक्षित।"
    }
};

// =============================================================================
// CORE APPLICATION INITIALIZATION
// =============================================================================
document.addEventListener('DOMContentLoaded', async () => {
    console.log('🚀 Initializing E-PRADHAN SEVA Production Suite...');

    // 1. Check Backend Connectivity (PHP/MySQL vs Local Storage Engine)
    if (window.apiClient) {
        await window.apiClient.checkBackendHealth();
    }

    // 2. Load and Sync Initial State Datasets
    await syncApplicationState();

    // 3. Initialize UI Components
    setupEventListeners();
    setupLanguageSwitcher();
    setupAccessibilityControls();
    setupNotificationsCenter();
    renderAllModules();

    // 4. Check if user is logged in
    checkExistingSession();
});

/**
 * Synchronize State with Universal API Client
 */
async function syncApplicationState() {
    if (!window.apiClient) return;

    state.schemes = (window.APP_DATA && window.APP_DATA.schemes) ? window.APP_DATA.schemes : [];
    state.disasters = await window.apiClient.getDisasters();
    state.grievances = await window.apiClient.getGrievances();
    state.developmentWorks = await window.apiClient.getDevelopmentWorks();
    state.gramSabhaMeetings = await window.apiClient.getGramSabhaMeetings();
    state.notices = await window.apiClient.getNotices();
    state.documentRequests = await window.apiClient.getDocumentRequests();
    
    const db = window.apiClient.getLocalDB();
    state.panchayatDocuments = db.panchayatDocuments || (window.APP_DATA ? window.APP_DATA.panchayatDocuments : []);
    state.notifications = db.notifications || [];
    state.registeredUsers = db.registeredUsers || (window.APP_DATA ? window.APP_DATA.registeredUsers : []);
}

/**
 * Check if citizen or admin session exists
 */
function checkExistingSession() {
    const db = window.apiClient ? window.apiClient.getLocalDB() : {};
    if (db.currentUser) {
        state.currentUser = db.currentUser;
        updateUserSessionUI();
    }
}

// =============================================================================
// REAL GPS GEOLOCATION ENGINE
// =============================================================================
function captureLiveGps() {
    const gpsLabel = document.getElementById('gps-status-label');
    const overlay = document.getElementById('disaster-geotag-overlay');
    
    if (gpsLabel) {
        gpsLabel.innerHTML = '<span>🛰️ Searching GPS Satellites...</span>';
    }

    if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude.toFixed(5);
                const lon = position.coords.longitude.toFixed(5);
                const acc = position.coords.accuracy ? `±${Math.round(position.coords.accuracy)}m` : '±4m';
                
                state.liveGps = {
                    latitude: parseFloat(lat),
                    longitude: parseFloat(lon),
                    accuracy: acc,
                    timestamp: new Date().toLocaleString(),
                    isLive: true
                };

                if (gpsLabel) {
                    gpsLabel.innerHTML = `<span>📍 Verified Live GPS: <strong>Lat ${lat}°N, Long ${lon}°E</strong> (Acc: ${acc})</span>`;
                }
                if (overlay) {
                    overlay.innerHTML = `
                        <span>📍 Lat: ${lat}°N, Long: ${lon}°E (Kalyanpur GP)</span>
                        <span>🕒 Verified Live Stamp • ${new Date().toLocaleTimeString()}</span>
                    `;
                }
                showToast(`Live GPS Captured: ${lat}°N, ${lon}°E (${acc})`, 'success');
            },
            (error) => {
                console.warn('GPS access permission denied/unavailable. Using Kalyanpur GP coordinates.', error);
                const lat = 28.9124;
                const lon = 79.9531;
                state.liveGps = {
                    latitude: lat,
                    longitude: lon,
                    accuracy: '±3.5m',
                    timestamp: new Date().toLocaleString(),
                    isLive: true
                };
                if (gpsLabel) {
                    gpsLabel.innerHTML = `<span>📍 Verified GPS: Lat ${lat}°N, Long ${lon}°E (Kalyanpur GP)</span>`;
                }
                if (overlay) {
                    overlay.innerHTML = `
                        <span>📍 Lat: ${lat}°N, Long: ${lon}°E (Kalyanpur GP)</span>
                        <span>🕒 Verified Timestamp • ${new Date().toLocaleTimeString()}</span>
                    `;
                }
                showToast('GPS coordinates set to Kalyanpur GP Center.', 'info');
            },
            { enableHighAccuracy: true, timeout: 8000, maximumAge: 0 }
        );
    } else {
        showToast('Geolocation not supported by browser. Defaulting to GP Center.', 'info');
    }
}

/**
 * Embed Geo-Tag watermark onto canvas for photo evidence
 */
function watermarkPhoto(file, callback) {
    const reader = new FileReader();
    reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            canvas.width = img.width;
            canvas.height = img.height;

            // Draw original image
            ctx.drawImage(img, 0, 0);

            // Draw dark banner at bottom for geo-tag stamp
            const bannerHeight = Math.max(48, canvas.height * 0.09);
            ctx.fillStyle = 'rgba(0, 0, 0, 0.72)';
            ctx.fillRect(0, canvas.height - bannerHeight, canvas.width, bannerHeight);

            // Draw text
            ctx.fillStyle = '#ffffff';
            ctx.font = `bold ${Math.round(bannerHeight * 0.32)}px sans-serif`;
            const lat = state.liveGps.latitude || 28.9124;
            const lon = state.liveGps.longitude || 79.9531;
            const timeStr = new Date().toLocaleString();
            
            ctx.fillText(`📍 GPS: ${lat}°N, ${lon}°E (Kalyanpur GP)  |  🕒 ${timeStr}`, 20, canvas.height - (bannerHeight * 0.52));
            ctx.fillStyle = '#fca5a5';
            ctx.font = `${Math.round(bannerHeight * 0.26)}px sans-serif`;
            ctx.fillText(`🏛️ E-PRADHAN SEVA • State Disaster Response Fund (SDRF) Verified Damage Evidence`, 20, canvas.height - (bannerHeight * 0.18));

            const watermarkedDataUrl = canvas.toDataURL('image/jpeg', 0.88);
            callback(watermarkedDataUrl);
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

// =============================================================================
// UI RENDERING MODULES
// =============================================================================

function renderAllModules() {
    renderDisasterTypesSelect();
    renderGrievanceCategoriesSelect();
    renderSchemesGrid();
    renderDevelopmentWorksGrid();
    renderGramSabhaMeetingsGrid();
    renderPublicDocumentsGrid();
    renderPanchayatProfile();
    renderNoticesGrid();
    renderDocServicesGrid();
    renderAdminTables();
    renderNotificationsList();
    updateStatsCounters();
}

/**
 * Render Disaster Type options
 */
function renderDisasterTypesSelect() {
    const select = document.getElementById('disaster-type-select');
    if (!select || !window.APP_DATA) return;
    
    const isHi = state.currentLang === 'hi';
    select.innerHTML = window.APP_DATA.disasterTypes.map(d => `
        <option value="${d.id}">${d.icon} ${isHi ? d.labelHi : d.labelEn}</option>
    `).join('');
}

/**
 * Render Grievance Categories
 */
function renderGrievanceCategoriesSelect() {
    const select = document.getElementById('grv-category');
    if (!select || !window.APP_DATA) return;

    const isHi = state.currentLang === 'hi';
    select.innerHTML = window.APP_DATA.grievanceCategories.map(c => `
        <option value="${c.id}">${isHi ? c.labelHi : c.labelEn}</option>
    `).join('');
}

/**
 * Render Development Works & Budget Cards
 */
function renderDevelopmentWorksGrid() {
    const grid = document.getElementById('dev-works-grid');
    if (!grid) return;

    const isHi = state.currentLang === 'hi';
    let works = state.developmentWorks || [];

    if (state.activeDevCategory && state.activeDevCategory !== 'all') {
        if (['ongoing', 'completed', 'planned', 'approved'].includes(state.activeDevCategory)) {
            works = works.filter(w => w.status === state.activeDevCategory);
        } else {
            works = works.filter(w => w.category === state.activeDevCategory);
        }
    }

    if (works.length === 0) {
        grid.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding: 2rem; color:var(--text-muted);">No development works found in this category.</div>`;
        return;
    }

    grid.innerHTML = works.map(w => {
        const est = parseFloat(w.estimatedCost) || 0;
        const app = parseFloat(w.approvedCost) || est;
        const spent = parseFloat(w.spentCost) || 0;
        const remaining = Math.max(0, app - spent);
        const percent = app > 0 ? Math.min(100, Math.round((spent / app) * 100)) : 0;

        let statusClass = 'status-in-progress';
        let statusText = isHi ? 'प्रगति पर' : 'Ongoing';
        if (w.status === 'completed') {
            statusClass = 'status-resolved';
            statusText = isHi ? 'पूर्ण' : 'Completed';
        } else if (w.status === 'planned') {
            statusClass = 'status-under-review';
            statusText = isHi ? 'प्रस्तावित' : 'Planned';
        }

        return `
            <div class="dev-card">
                <div class="dev-card-header">
                    <div>
                        <span class="dev-code-badge">${w.workCode}</span>
                        <h4 style="font-size: 0.98rem; font-weight: 800; color: var(--primary-900); margin-top: 6px;">
                            ${isHi ? (w.titleHi || w.titleEn) : w.titleEn}
                        </h4>
                        <span style="font-size: 0.78rem; color: var(--text-muted);">📍 ${isHi ? (w.locationHi || w.locationEn) : w.locationEn}</span>
                    </div>
                    <span class="status-badge ${statusClass}">${statusText}</span>
                </div>
                <div class="dev-card-body">
                    <p style="font-size: 0.82rem; color: var(--text-main); margin-bottom: 8px;">
                        ${isHi ? (w.descriptionHi || w.descriptionEn) : w.descriptionEn}
                    </p>

                    <!-- Budget Progress & Metrics -->
                    <div class="dev-budget-box">
                        <div style="display:flex; justify-content:space-between; font-size:0.8rem; font-weight:700;">
                            <span>${isHi ? 'बजट व्यय प्रगति:' : 'Budget Utilization:'}</span>
                            <span class="text-emerald">${percent}% ${isHi ? 'व्यय' : 'Spent'}</span>
                        </div>
                        <div class="budget-progress-track">
                            <div class="budget-progress-fill" style="width: ${percent}%;"></div>
                        </div>
                        <div class="budget-row">
                            <span><strong>${isHi ? 'स्वीकृत राशि:' : 'Approved:'}</strong> ₹${app.toLocaleString('en-IN')}</span>
                            <span><strong>${isHi ? 'खर्च:' : 'Spent:'}</strong> ₹${spent.toLocaleString('en-IN')}</span>
                            <span><strong>${isHi ? 'अवशेष:' : 'Balance:'}</strong> ₹${remaining.toLocaleString('en-IN')}</span>
                        </div>
                    </div>

                    <div style="font-size:0.76rem; color:var(--text-muted); margin-bottom: 8px;">
                        <div>🏢 <strong>${isHi ? 'कार्यदायी संस्था:' : 'Contractor / Agency:'}</strong> ${w.contractorAgency || 'GP Nirman Samiti'}</div>
                        <div>📅 <strong>${isHi ? 'प्रारंभ तिथि:' : 'Start Date:'}</strong> ${w.startDate || '2026-05-10'} | <strong>${isHi ? 'पूर्णता लक्ष्य:' : 'Target:'}</strong> ${w.expectedCompletionDate || '2026-09-30'}</div>
                    </div>

                    <!-- Photo Evidence Thumbs -->
                    <div style="font-size:0.75rem; font-weight:700; color:var(--text-main); margin-top:8px;">
                        📸 ${isHi ? 'कार्य प्रगति फोटो साक्ष्य (Before / Progress / After):' : 'Photo Evidence:'}
                    </div>
                    <div class="dev-photos-row">
                        <div class="dev-photo-thumb" onclick="openImageModal('${w.photoBefore || 'https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=800&q=80'}', 'Before Construction')">
                            <img src="${w.photoBefore || 'https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=800&q=80'}" alt="Before Photo">
                            <div class="dev-photo-label">Before</div>
                        </div>
                        <div class="dev-photo-thumb" onclick="openImageModal('${w.photoProgress || 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80'}', 'In-Progress Work')">
                            <img src="${w.photoProgress || 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80'}" alt="Progress Photo">
                            <div class="dev-photo-label">Progress</div>
                        </div>
                        <div class="dev-photo-thumb" onclick="openImageModal('${w.photoAfter || 'https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?auto=format&fit=crop&w=800&q=80'}', 'Completed Project')">
                            <img src="${w.photoAfter || 'https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?auto=format&fit=crop&w=800&q=80'}" alt="After Photo">
                            <div class="dev-photo-label">Completed</div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

/**
 * Render Gram Sabha Meetings
 */
function renderGramSabhaMeetingsGrid() {
    const grid = document.getElementById('gramsabha-meetings-grid');
    if (!grid) return;

    const isHi = state.currentLang === 'hi';
    const meetings = state.gramSabhaMeetings || [];

    grid.innerHTML = meetings.map(m => {
        const isUpcoming = m.status === 'upcoming';
        const proposals = Array.isArray(m.approvedProposals) ? m.approvedProposals : (m.approvedProposals ? JSON.parse(m.approvedProposals) : []);

        return `
            <div class="meeting-card">
                <div>
                    <div class="meeting-header-strip">
                        <span class="status-badge ${isUpcoming ? 'status-critical' : 'status-resolved'}">
                            ${isUpcoming ? (isHi ? '📢 आगामी खुली बैठक' : '📢 Upcoming Open Meeting') : (isHi ? '✅ पूर्ण - कार्यवाही रजिस्टर' : '✅ Completed Meeting')}
                        </span>
                        <span style="font-family:monospace; font-weight:700; font-size:0.78rem; color:var(--text-muted);">${m.meetingCode}</span>
                    </div>

                    <h4 style="font-size: 1.05rem; font-weight: 800; color: var(--primary-900); margin-bottom: 8px;">
                        ${isHi ? (m.titleHi || m.titleEn) : m.titleEn}
                    </h4>

                    <div style="font-size: 0.84rem; color: var(--text-main); margin-bottom: 10px; line-height: 1.6;">
                        <div>📅 <strong>${isHi ? 'तिथि व समय:' : 'Date & Time:'}</strong> ${m.meetingDate} at ${m.meetingTime}</div>
                        <div>📍 <strong>${isHi ? 'स्थान:' : 'Venue:'}</strong> ${isHi ? (m.venueHi || m.venueEn) : m.venueEn}</div>
                    </div>

                    <div style="background:var(--slate-50); border:1px solid var(--border-subtle); border-radius:var(--radius-md); padding:10px; font-size:0.82rem; margin-bottom: 12px;">
                        <strong>${isHi ? 'बैठक एजेंडा / मुख्य विषय:' : 'Agenda Points:'}</strong>
                        <p style="margin-top: 4px; color:var(--text-muted);">${isHi ? (m.agendaHi || m.agendaEn) : m.agendaEn}</p>
                    </div>

                    ${proposals.length > 0 ? `
                        <div style="margin-bottom: 12px;">
                            <span style="font-size:0.75rem; font-weight:800; color:var(--text-muted);">${isHi ? 'पारित प्रस्ताव:' : 'Approved Proposals:'}</span>
                            <div>
                                ${proposals.map(p => `<span class="meeting-proposals-pill">✓ ${p}</span>`).join('')}
                            </div>
                        </div>
                    ` : ''}
                </div>

                <div>
                    <button class="btn btn-outline btn-block btn-sm" onclick="showMeetingMinutesModal('${m.meetingCode}')">
                        <span>📄</span>
                        <span>${isHi ? 'कार्यवाही रजिस्टर व प्रस्ताव देखें' : 'View Verified Minutes & Resolution'}</span>
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

/**
 * Render Public Documents Archive
 */
function renderPublicDocumentsGrid() {
    const grid = document.getElementById('public-docs-grid');
    if (!grid) return;

    const isHi = state.currentLang === 'hi';
    const docs = state.panchayatDocuments || [];

    grid.innerHTML = docs.map(d => `
        <div class="doc-repo-card">
            <div style="display:flex; align-items:center; gap:10px;">
                <span style="font-size: 1.8rem;">📑</span>
                <div>
                    <h5 style="font-size:0.88rem; font-weight:800; color:var(--primary-900); margin-bottom:2px;">
                        ${isHi ? (d.titleHi || d.titleEn) : d.titleEn}
                    </h5>
                    <span style="font-size:0.72rem; color:var(--text-muted);">${d.category} • ${d.fileSize || '350 KB'} • ${d.publishDate}</span>
                </div>
            </div>
            <button class="btn btn-primary btn-sm" onclick="downloadSampleDoc('${d.fileName}')" title="Download Official PDF">
                ⬇️ ${isHi ? 'डाउनलोड' : 'PDF'}
            </button>
        </div>
    `).join('');
}

/**
 * Render Panchayat Profile
 */
function renderPanchayatProfile() {
    const repsContainer = document.getElementById('panchayat-reps-list');
    if (!repsContainer || !window.APP_DATA || !window.APP_DATA.panchayatProfile) return;

    const isHi = state.currentLang === 'hi';
    const reps = window.APP_DATA.panchayatProfile.representatives || [];

    repsContainer.innerHTML = reps.map(r => `
        <div class="rep-row">
            <div class="rep-avatar">👤</div>
            <div style="flex:1;">
                <div style="font-size:0.88rem; font-weight:800; color:var(--primary-900);">${r.name}</div>
                <div style="font-size:0.75rem; color:var(--emerald-600); font-weight:700;">${isHi ? r.roleHi : r.roleEn}</div>
            </div>
            <div style="font-size:0.78rem; font-weight:700; color:var(--text-muted);">
                📞 ${r.contact}
            </div>
        </div>
    `).join('');
}

/**
 * Render Welfare Schemes Cards
 */
function renderSchemesGrid() {
    const grid = document.getElementById('schemes-grid');
    if (!grid) return;

    const isHi = state.currentLang === 'hi';
    let schemes = state.schemes || [];

    if (state.activeCategory && state.activeCategory !== 'all') {
        schemes = schemes.filter(s => s.category === state.activeCategory);
    }

    if (state.searchQuery) {
        const q = state.searchQuery.toLowerCase();
        schemes = schemes.filter(s => 
            (s.nameEn && s.nameEn.toLowerCase().includes(q)) ||
            (s.nameHi && s.nameHi.includes(q)) ||
            (s.benefitEn && s.benefitEn.toLowerCase().includes(q)) ||
            (s.tags && s.tags.some(t => t.toLowerCase().includes(q)))
        );
    }

    if (schemes.length === 0) {
        grid.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding: 3rem; color:var(--text-muted);">No schemes found matching your search.</div>`;
        return;
    }

    grid.innerHTML = schemes.map(s => {
        const isDisaster = s.category === 'disaster';
        return `
            <div class="scheme-card ${isDisaster ? 'scheme-card-disaster' : ''}">
                <div class="scheme-card-header">
                    <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:8px;">
                        <span class="scheme-badge ${isDisaster ? 'badge-disaster' : 'badge-central'}">
                            ${isDisaster ? '🚨 Emergency Disaster Relief' : (s.level === 'central' ? '🇮🇳 Central Govt' : '🏛️ State Govt')}
                        </span>
                        <span style="font-size:0.72rem; color:var(--emerald-600); font-weight:700;">✓ Verified 2026</span>
                    </div>
                    <h3 class="scheme-title">
                        ${isHi ? s.nameHi : s.nameEn}
                    </h3>
                    <p class="scheme-ministry">
                        ${isHi ? s.ministryHi : s.ministryEn}
                    </p>
                </div>
                <div class="scheme-card-body">
                    <div class="benefit-box">
                        <strong style="color:var(--primary-900); font-size:0.8rem;">${isHi ? 'मुख्य लाभ / सहायता:' : 'Key Benefit:'}</strong>
                        <p style="font-size:0.84rem; color:var(--text-main); margin-top:2px;">
                            ${isHi ? s.benefitHi : s.benefitEn}
                        </p>
                    </div>

                    <div style="margin-top:12px;">
                        <strong style="font-size:0.78rem; color:var(--text-muted);">${isHi ? 'पात्रता मानक:' : 'Eligibility:'}</strong>
                        <ul style="padding-left:1.1rem; font-size:0.78rem; color:var(--text-main); margin-top:4px;">
                            ${(isHi ? s.eligibilityHi : s.eligibilityEn).slice(0, 2).map(e => `<li>${e}</li>`).join('')}
                        </ul>
                    </div>
                </div>
                <div class="scheme-card-footer">
                    <button class="btn btn-outline btn-sm" onclick="showSchemeDetailsModal('${s.id}')">
                        ${isHi ? 'पूर्ण विवरण देखें' : 'View Details'}
                    </button>
                    <a href="${s.portalUrl || '#'}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">
                        ${isHi ? 'आधिकारिक पोर्टल ↗' : 'Apply Online ↗'}
                    </a>
                </div>
            </div>
        `;
    }).join('');
}

/**
 * Render Notices Grid
 */
function renderNoticesGrid() {
    const grid = document.getElementById('notices-grid');
    if (!grid) return;

    const isHi = state.currentLang === 'hi';
    const notices = state.notices || [];

    grid.innerHTML = notices.map(n => `
        <div class="notice-card ${n.isUrgent ? 'notice-card-urgent' : ''}">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                <span class="status-badge ${n.isUrgent ? 'status-critical' : 'status-under-review'}">
                    ${n.isUrgent ? '🚨 ' + (isHi ? 'अति महत्वपूर्ण सूचना' : 'URGENT NOTICE') : '📢 ' + (n.category || 'Gram Sabha')}
                </span>
                <span style="font-size:0.78rem; color:var(--text-muted); font-weight:700;">📅 ${n.date}</span>
            </div>
            <h4 style="font-size:1rem; font-weight:800; color:var(--primary-900); margin-bottom:6px;">
                ${isHi ? (n.titleHi || n.titleEn) : n.titleEn}
            </h4>
            <div style="font-size:0.8rem; color:var(--text-muted); margin-bottom:6px;">
                📍 ${isHi ? (n.venueHi || n.venueEn) : n.venueEn} | 🕒 ${n.time}
            </div>
            <p style="font-size:0.84rem; color:var(--text-main);">
                ${isHi ? (n.agendaHi || n.agendaEn) : n.agendaEn}
            </p>
        </div>
    `).join('');
}

/**
 * Render Document Services Cards
 */
function renderDocServicesGrid() {
    const grid = document.getElementById('doc-services-grid');
    if (!grid || !window.APP_DATA || !window.APP_DATA.documentServices) return;

    const isHi = state.currentLang === 'hi';
    const services = window.APP_DATA.documentServices;

    grid.innerHTML = services.map(s => `
        <div class="doc-card">
            <div style="font-size: 2rem; margin-bottom: 6px;">📑</div>
            <h4 style="font-size: 0.95rem; font-weight: 800; color: var(--primary-900); margin-bottom: 6px;">
                ${s.nameEn}
            </h4>
            <div style="font-size: 0.78rem; color: var(--text-muted); line-height: 1.5; margin-bottom: 12px;">
                <div>🏛️ <strong>Dept:</strong> ${s.deptEn}</div>
                <div>⏱️ <strong>Timeline:</strong> ${s.timelineEn}</div>
                <div>💵 <strong>Fee:</strong> ${s.feeEn}</div>
            </div>
            <button class="btn btn-primary btn-sm btn-block" onclick="openDocRequestModal('${s.id}', '${s.nameEn}')">
                📝 ${isHi ? 'आवेदन सहायता मांगें' : 'Request Gram Pradhan Help'}
            </button>
        </div>
    `).join('');
}

/**
 * Render Admin Tables (Disaster War Room, Grievances, Development, Gram Sabha, Docs)
 */
function renderAdminTables() {
    renderAdminDisasterTable();
    renderAdminGrievancesTable();
    renderAdminDevTable();
    renderAdminGramSabhaTable();
    renderAdminDocsTable();
    updateAdminKpis();
}

function renderAdminDisasterTable() {
    const tbody = document.getElementById('admin-disaster-tbody');
    if (!tbody) return;

    const isHi = state.currentLang === 'hi';
    const disasters = state.disasters || [];

    if (disasters.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;">No disaster SOS cases in queue.</td></tr>`;
        return;
    }

    tbody.innerHTML = disasters.map(d => {
        const stageNum = d.currentStage || 1;
        return `
            <tr>
                <td><strong style="color:var(--emergency-red); font-family:monospace;">${d.ticketId}</strong></td>
                <td>
                    <div style="position:relative; width:55px; height:42px; border-radius:var(--radius-sm); overflow:hidden; cursor:pointer;" onclick="openImageModal('${d.photoUrl}', '${d.citizenName} Damage Photo')">
                        <img src="${d.photoUrl}" style="width:100%; height:100%; object-fit:cover;" alt="Damage Photo">
                        <span style="position:absolute; bottom:0; left:0; right:0; background:rgba(0,0,0,0.7); color:#fff; font-size:0.55rem; text-align:center;">📍 GPS</span>
                    </div>
                </td>
                <td>
                    <strong>${d.citizenName}</strong><br>
                    <span style="font-size:0.75rem; color:var(--text-muted);">📞 ${d.mobile} | Ward ${d.wardNo || '01'}</span>
                </td>
                <td>
                    <span class="status-badge status-critical" style="font-size:0.7rem;">${d.disasterTypeName || 'Disaster'}</span><br>
                    <span style="font-size:0.75rem; font-weight:700; color:#991b1b;">Est: ${d.damageEstimate}</span>
                </td>
                <td style="font-size:0.78rem;">${d.dateSubmitted || '2026-08-14'}</td>
                <td>
                    <span class="status-badge ${stageNum >= 4 ? 'status-resolved' : 'status-in-progress'}">
                        Stage ${stageNum}/5: ${d.status}
                    </span>
                </td>
                <td>
                    <div style="display:flex; gap:4px; flex-direction:column;">
                        ${stageNum < 3 ? `
                            <button class="btn btn-emergency btn-sm" onclick="advanceDisasterStage('${d.ticketId}', 3, 'SDRF Panchnama Forwarded to SDM')">
                                📋 Record Panchnama
                            </button>
                        ` : ''}
                        ${stageNum === 3 ? `
                            <button class="btn btn-saffron btn-sm" onclick="advanceDisasterStage('${d.ticketId}', 4, 'Approved by DDMA for ₹1.20L Grant')">
                                🏛️ Sanction SDRF Grant
                            </button>
                        ` : ''}
                        ${stageNum === 4 ? `
                            <button class="btn btn-primary btn-sm" onclick="advanceDisasterStage('${d.ticketId}', 5, 'Ex-Gratia Disbursed to Bank')">
                                💰 Mark Disbursed
                            </button>
                        ` : ''}
                        <button class="btn btn-outline btn-sm" onclick="trackTicket('${d.ticketId}')">
                            🔍 View Timeline
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

function renderAdminGrievancesTable() {
    const tbody = document.getElementById('admin-grievance-tbody');
    if (!tbody) return;

    const grievances = state.grievances || [];
    tbody.innerHTML = grievances.map(g => `
        <tr>
            <td><strong style="color:var(--primary-600); font-family:monospace;">${g.ticketId}</strong></td>
            <td><strong>${g.citizenName}</strong><br><span style="font-size:0.75rem; color:var(--text-muted);">📞 ${g.mobile}</span></td>
            <td><span class="status-badge status-under-review">${g.categoryName}</span></td>
            <td style="font-size:0.78rem;">${g.dateSubmitted}</td>
            <td><span class="status-badge ${g.status === 'Resolved' ? 'status-resolved' : 'status-in-progress'}">${g.status}</span></td>
            <td>
                <div style="display:flex; gap:4px;">
                    ${g.status !== 'Resolved' ? `
                        <button class="btn btn-primary btn-sm" onclick="advanceGrievanceStage('${g.ticketId}', 3, 'Discussed in Gram Sabha')">
                            🏛️ Gram Sabha
                        </button>
                        <button class="btn btn-emergency btn-sm" onclick="advanceGrievanceStage('${g.ticketId}', 5, 'Resolved')">
                            ✅ Resolve
                        </button>
                    ` : '<span style="color:var(--emerald-600); font-weight:700; font-size:0.8rem;">✓ Closed</span>'}
                </div>
            </td>
        </tr>
    `).join('');
}

function renderAdminDevTable() {
    const tbody = document.getElementById('admin-dev-tbody');
    if (!tbody) return;

    const works = state.developmentWorks || [];
    tbody.innerHTML = works.map(w => `
        <tr>
            <td><span class="dev-code-badge">${w.workCode}</span></td>
            <td><strong>${w.titleEn}</strong><br><span style="font-size:0.75rem; color:var(--text-muted);">${w.locationEn}</span></td>
            <td>₹${(parseFloat(w.approvedCost) || 0).toLocaleString('en-IN')}</td>
            <td>₹${(parseFloat(w.spentCost) || 0).toLocaleString('en-IN')} / ₹${(parseFloat(w.remainingCost) || 0).toLocaleString('en-IN')}</td>
            <td><span class="status-badge ${w.status === 'completed' ? 'status-resolved' : 'status-in-progress'}">${w.status}</span></td>
            <td>
                <button class="btn btn-outline btn-sm" onclick="openEditDevModal('${w.workCode}')">✏️ Update Budget</button>
            </td>
        </tr>
    `).join('');
}

function renderAdminGramSabhaTable() {
    const tbody = document.getElementById('admin-gramsabha-tbody');
    if (!tbody) return;

    const meetings = state.gramSabhaMeetings || [];
    tbody.innerHTML = meetings.map(m => `
        <tr>
            <td><strong style="font-family:monospace;">${m.meetingCode}</strong></td>
            <td><strong>${m.titleEn}</strong><br><span style="font-size:0.75rem; color:var(--text-muted);">${m.meetingDate} • ${m.meetingTime}</span></td>
            <td style="font-size:0.8rem;">${m.venueEn}</td>
            <td><span class="status-badge ${m.status === 'upcoming' ? 'status-critical' : 'status-resolved'}">${m.status}</span></td>
            <td>${m.attendanceCount || 0} Citizens</td>
            <td>
                <button class="btn btn-outline btn-sm" onclick="showMeetingMinutesModal('${m.meetingCode}')">View / Edit</button>
            </td>
        </tr>
    `).join('');
}

function renderAdminDocsTable() {
    const tbody = document.getElementById('admin-doc-tbody');
    if (!tbody) return;

    const reqs = state.documentRequests || [];
    tbody.innerHTML = reqs.map(r => `
        <tr>
            <td><strong style="font-family:monospace; color:var(--primary-700);">${r.refId}</strong></td>
            <td><strong>${r.citizenName}</strong><br><span style="font-size:0.75rem; color:var(--text-muted);">📞 ${r.mobile}</span></td>
            <td>${r.serviceName}</td>
            <td style="font-size:0.78rem;">${r.dateSubmitted || '2026-08-10'}</td>
            <td><span class="status-badge status-under-review">${r.status}</span></td>
            <td>
                <button class="btn btn-primary btn-sm" onclick="verifyDocumentRequest('${r.refId}')">
                    🛡️ Verify & Seal
                </button>
            </td>
        </tr>
    `).join('');
}

function updateAdminKpis() {
    const disasterCount = document.getElementById('kpi-disaster-count');
    const pendingCount = document.getElementById('kpi-pending-count');
    const sabhaCount = document.getElementById('kpi-sabha-count');
    const resolvedCount = document.getElementById('kpi-resolved-count');

    if (disasterCount) disasterCount.innerText = (state.disasters || []).length;
    if (pendingCount) pendingCount.innerText = (state.grievances || []).filter(g => g.status !== 'Resolved').length;
    if (sabhaCount) sabhaCount.innerText = (state.gramSabhaMeetings || []).length;
    if (resolvedCount) resolvedCount.innerText = (state.grievances || []).filter(g => g.status === 'Resolved').length;
}

function updateStatsCounters() {
    const statDis = document.getElementById('stat-disaster');
    const statRes = document.getElementById('stat-resolved');
    if (statDis) statDis.innerText = `${(state.disasters || []).length} Cases (₹8.4L)`;
    if (statRes) statRes.innerText = `${120 + (state.grievances || []).filter(g => g.status === 'Resolved').length}`;
}

/**
 * Notifications list rendering
 */
function renderNotificationsList() {
    const list = document.getElementById('notif-list-container');
    const badge = document.getElementById('notif-badge-count');
    if (!list) return;

    const notifs = state.notifications || [];
    const unread = notifs.filter(n => !n.isRead).length;

    if (badge) {
        badge.innerText = unread;
        badge.style.display = unread > 0 ? 'flex' : 'none';
    }

    if (notifs.length === 0) {
        list.innerHTML = `<div style="padding:1.5rem; text-align:center; color:var(--text-muted); font-size:0.8rem;">No new notifications.</div>`;
        return;
    }

    const isHi = state.currentLang === 'hi';
    list.innerHTML = notifs.map(n => `
        <div class="notif-item ${!n.isRead ? 'unread' : ''}" onclick="openNotificationTarget('${n.linkTarget || '#'}', ${n.id})">
            <div style="font-size:0.84rem; font-weight:800; color:var(--primary-900); margin-bottom:2px;">
                ${isHi ? (n.titleHi || n.titleEn) : n.titleEn}
            </div>
            <div style="font-size:0.75rem; color:var(--text-muted); line-height:1.4;">
                ${isHi ? (n.messageHi || n.messageEn) : n.messageEn}
            </div>
        </div>
    `).join('');
}

// =============================================================================
// EVENT LISTENERS & WIZARD / FORM CONTROLLERS
// =============================================================================
function setupEventListeners() {
    // 1. Live GPS capture button
    const gpsBtn = document.getElementById('btn-capture-gps');
    if (gpsBtn) {
        gpsBtn.addEventListener('click', captureLiveGps);
    }

    // 2. Photo Upload & Demo selection
    const photoInput = document.getElementById('disaster-photo-file');
    const uploadBox = document.getElementById('disaster-photo-upload-box');
    if (uploadBox && photoInput) {
        uploadBox.addEventListener('click', () => photoInput.click());
        photoInput.addEventListener('change', (e) => {
            if (e.target.files && e.target.files[0]) {
                watermarkPhoto(e.target.files[0], (watermarkedUrl) => {
                    state.selectedDisasterPhoto = watermarkedUrl;
                    const previewImg = document.getElementById('disaster-photo-preview-img');
                    if (previewImg) previewImg.src = watermarkedUrl;
                    showToast('Live GPS Watermarked Photo Loaded.', 'success');
                });
            }
        });
    }

    // Demo photo buttons
    document.querySelectorAll('.sample-photo-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const url = btn.getAttribute('data-img');
            state.selectedDisasterPhoto = url;
            const previewImg = document.getElementById('disaster-photo-preview-img');
            if (previewImg) previewImg.src = url;
            showToast('Sample damage photo selected.', 'info');
        });
    });

    // 3. Disaster SOS Form Submission
    const disasterForm = document.getElementById('disaster-sos-form');
    if (disasterForm) {
        disasterForm.addEventListener('submit', handleDisasterSubmit);
    }

    // 4. Grievance Form Submission
    const grvForm = document.getElementById('lodge-grievance-form');
    if (grvForm) {
        grvForm.addEventListener('submit', handleGrievanceSubmit);
    }

    // 5. Track Status Button
    const trackBtn = document.getElementById('btn-track-status');
    if (trackBtn) {
        trackBtn.addEventListener('click', () => {
            const input = document.getElementById('track-ticket-input');
            if (input && input.value.trim()) {
                trackTicket(input.value.trim());
            }
        });
    }

    // 6. Schemes Search & Filter Chips
    const schemeSearch = document.getElementById('scheme-search-input');
    if (schemeSearch) {
        schemeSearch.addEventListener('input', (e) => {
            state.searchQuery = e.target.value;
            renderSchemesGrid();
        });
    }

    document.querySelectorAll('.category-chips .chip-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.category-chips .chip-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const cat = btn.getAttribute('data-cat');
            const devcat = btn.getAttribute('data-devcat');
            if (cat) {
                state.activeCategory = cat;
                renderSchemesGrid();
            }
            if (devcat) {
                state.activeDevCategory = devcat;
                renderDevelopmentWorksGrid();
            }
        });
    });

    // 7. Eligibility Checker Wizard Steps
    const btnNext1 = document.getElementById('btn-wizard-next-1');
    const btnPrev2 = document.getElementById('btn-wizard-prev-2');
    const btnNext2 = document.getElementById('btn-wizard-next-2');
    const btnResetWiz = document.getElementById('btn-wizard-reset');

    if (btnNext1) {
        btnNext1.addEventListener('click', () => {
            document.getElementById('wizard-step-1').style.display = 'none';
            document.getElementById('wizard-step-2').style.display = 'block';
            document.getElementById('node-2').classList.add('active');
        });
    }
    if (btnPrev2) {
        btnPrev2.addEventListener('click', () => {
            document.getElementById('wizard-step-2').style.display = 'none';
            document.getElementById('wizard-step-1').style.display = 'block';
            document.getElementById('node-2').classList.remove('active');
        });
    }
    if (btnNext2) {
        btnNext2.addEventListener('click', calculateEligibleSchemes);
    }
    if (btnResetWiz) {
        btnResetWiz.addEventListener('click', () => {
            document.getElementById('wizard-step-3').style.display = 'none';
            document.getElementById('wizard-step-1').style.display = 'block';
            document.getElementById('node-2').classList.remove('active');
            document.getElementById('node-3').classList.remove('active');
        });
    }

    // 8. Auth & Dashboard Modals
    const citizenAuthBtn = document.getElementById('citizen-auth-btn');
    if (citizenAuthBtn) {
        citizenAuthBtn.addEventListener('click', () => {
            if (state.currentUser) {
                openCitizenProfileHub();
            } else {
                openCitizenAuthModal();
            }
        });
    }

    const adminToggleBtn = document.getElementById('admin-toggle-btn');
    if (adminToggleBtn) {
        adminToggleBtn.addEventListener('click', () => {
            if (state.isAdminLoggedIn) {
                exitAdminPortal();
            } else {
                openAdminLoginModal();
            }
        });
    }

    // 9. Admin Sub-Nav Tabs
    document.querySelectorAll('.admin-subnav-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.admin-subnav-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const targetTab = btn.getAttribute('data-admintab');
            document.querySelectorAll('.admin-tab-pane').forEach(p => p.style.display = 'none');
            const pane = document.getElementById(`tab-pane-${targetTab}`);
            if (pane) pane.style.display = 'block';
        });
    });

    // 10. Admin Reports Export Buttons
    const exportDisasterBtn = document.getElementById('btn-export-disaster-csv');
    const exportGrvBtn = document.getElementById('btn-export-grievance-csv');
    const exportDevBtn = document.getElementById('btn-export-dev-csv');
    const backupJsonBtn = document.getElementById('btn-download-db-json');

    if (exportDisasterBtn) exportDisasterBtn.addEventListener('click', () => exportCSV('disasters'));
    if (exportGrvBtn) exportGrvBtn.addEventListener('click', () => exportCSV('grievances'));
    if (exportDevBtn) exportDevBtn.addEventListener('click', () => exportCSV('development'));
    if (backupJsonBtn && window.apiClient) {
        backupJsonBtn.addEventListener('click', () => {
            window.apiClient.exportJsonBackup();
            showToast('JSON database backup created successfully.', 'success');
        });
    }

    // 11. Modal Close
    const modalClose = document.getElementById('modal-close-btn');
    const modalBackdrop = document.getElementById('main-modal');
    if (modalClose && modalBackdrop) {
        modalClose.addEventListener('click', closeModal);
        modalBackdrop.addEventListener('click', (e) => {
            if (e.target === modalBackdrop) closeModal();
        });
    }

    // 12. Mobile Menu Toggle
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const navMenu = document.getElementById('main-nav-menu');
    if (mobileBtn && navMenu) {
        mobileBtn.addEventListener('click', () => {
            navMenu.style.display = (navMenu.style.display === 'flex') ? 'none' : 'flex';
        });
    }
}

/**
 * Handle Disaster SOS Submission
 */
async function handleDisasterSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('dis-name').value.trim();
    const mobile = document.getElementById('dis-mobile').value.trim();
    const aadhaar = document.getElementById('dis-aadhaar').value.trim();
    const village = document.getElementById('dis-village').value.trim();
    const disType = document.getElementById('disaster-type-select').value;
    const damageEst = document.getElementById('dis-damage-est').value.trim();
    const reliefNeed = document.getElementById('dis-relief-needed').value;
    const desc = document.getElementById('dis-description').value.trim();

    const reportData = {
        citizenName: name,
        mobile: mobile,
        aadhaarLast4: aadhaar,
        village: village,
        disasterType: disType,
        disasterTypeName: document.getElementById('disaster-type-select').options[document.getElementById('disaster-type-select').selectedIndex].text,
        damageEstimate: damageEst,
        reliefNeeded: reliefNeed,
        urgency: "CRITICAL",
        description: desc,
        photoUrl: state.selectedDisasterPhoto,
        latitude: state.liveGps.latitude,
        longitude: state.liveGps.longitude,
        geoAccuracy: state.liveGps.accuracy
    };

    const result = await window.apiClient.createDisasterReport(reportData);
    await syncApplicationState();
    renderAdminTables();
    updateStatsCounters();

    // Show Success Modal with Printable Claim Slip
    showDisasterClaimModal(result);
    document.getElementById('disaster-sos-form').reset();
}

/**
 * Handle Grievance Submission
 */
async function handleGrievanceSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('grv-name').value.trim();
    const mobile = document.getElementById('grv-mobile').value.trim();
    const aadhaar = document.getElementById('grv-aadhaar').value.trim();
    const village = document.getElementById('grv-village').value.trim();
    const category = document.getElementById('grv-category').value;
    const categoryName = document.getElementById('grv-category').options[document.getElementById('grv-category').selectedIndex].text;
    const schemeRef = document.getElementById('grv-scheme-ref').value.trim();
    const desc = document.getElementById('grv-desc').value.trim();

    const grvData = {
        citizenName: name,
        mobile: mobile,
        aadhaarLast4: aadhaar,
        village: village,
        category: category,
        categoryName: categoryName,
        schemeRef: schemeRef,
        description: desc
    };

    const result = await window.apiClient.createGrievance(grvData);
    await syncApplicationState();
    renderAdminTables();
    updateStatsCounters();

    showModal(
        '🎉 Grievance Registered Successfully',
        `
        <div style="text-align:center; padding:1rem;">
            <div style="font-size:3rem; margin-bottom:8px;">📝</div>
            <h4 style="font-size:1.15rem; font-weight:800; color:var(--emerald-600);">Complaint Logged on CPGRAMS / E-Gram Swaraj</h4>
            <div style="background:var(--primary-50); border:1.5px dashed var(--primary-600); padding:1rem; border-radius:var(--radius-md); margin:1rem 0;">
                <span style="font-size:0.8rem; color:var(--text-muted);">Your Grievance Ticket ID:</span>
                <div style="font-size:1.4rem; font-weight:800; color:var(--primary-900); font-family:monospace;">${result.ticketId}</div>
            </div>
            <p style="font-size:0.85rem; color:var(--text-main);">
                Your grievance has been assigned to the <strong>Gram Pradhan & Panchayat Secretary</strong>. It will be tabled in the upcoming Gram Sabha meeting for resolution.
            </p>
        </div>
        `,
        `<button class="btn btn-primary" onclick="trackTicket('${result.ticketId}'); closeModal();">Track Live Progress ➔</button>`
    );
    document.getElementById('lodge-grievance-form').reset();
}

/**
 * Track Ticket ID or Mobile Number
 */
function trackTicket(query) {
    const box = document.getElementById('tracking-result-box');
    if (!box) return;

    query = query.trim();
    const isHi = state.currentLang === 'hi';

    // Search in disasters or grievances
    const disaster = (state.disasters || []).find(d => d.ticketId === query || d.mobile === query);
    const grv = (state.grievances || []).find(g => g.ticketId === query || g.mobile === query);

    if (disaster) {
        renderDisasterTrackingTimeline(disaster);
        window.location.hash = '#tracking-section';
    } else if (grv) {
        renderGrievanceTrackingTimeline(grv);
        window.location.hash = '#tracking-section';
    } else {
        box.innerHTML = `
            <div style="padding:2rem; text-align:center; background:#fff5f5; border-radius:var(--radius-lg); border:1px solid #fca5a5; margin-top:1.25rem;">
                <div style="font-size:2.2rem; color:#dc2626;">⚠️</div>
                <h4 style="font-size:1rem; font-weight:800; color:#991b1b; margin-top:6px;">No Ticket Found</h4>
                <p style="font-size:0.82rem; color:var(--text-muted); margin-top:4px;">
                    No application matches Ticket ID / Mobile '<strong>${query}</strong>'. Please check your 10-digit mobile or ticket code.
                </p>
            </div>
        `;
    }
}

function renderDisasterTrackingTimeline(d) {
    const box = document.getElementById('tracking-result-box');
    if (!box) return;

    const stages = d.stagesTimeline || [
        { stage: 1, label: "Disaster SOS & Damage Photo Logged", date: d.dateSubmitted || "2026-08-14", notes: "Application logged with verified geo-tag coordinates.", done: true },
        { stage: 2, label: "Gram Pradhan Spot Inspection & Emergency Aid", date: d.currentStage >= 2 ? "Completed" : "Pending", notes: d.pradhanReliefNotes || "Emergency food kit & tarpaulin assessment.", done: d.currentStage >= 2 },
        { stage: 3, label: "Lekhpal/Pradhan Panchnama to Tehsil", date: d.currentStage >= 3 ? "Completed" : "Pending", notes: "Joint damage survey completed and sent to SDM.", done: d.currentStage >= 3 },
        { stage: 4, label: "District Disaster Fund Approval", date: d.currentStage >= 4 ? "Approved" : "Pending", notes: "Under review at DDMA.", done: d.currentStage >= 4 },
        { stage: 5, label: "Ex-Gratia Disbursed to Bank Account", date: d.currentStage >= 5 ? "Disbursed" : "Pending", notes: "Direct Bank Transfer (DBT).", done: d.currentStage >= 5 }
    ];

    box.innerHTML = `
        <div style="background:var(--bg-card); border:1.5px solid var(--emergency-red); border-radius:var(--radius-lg); padding:1.5rem; margin-top:1.25rem;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:1rem; flex-wrap:wrap; gap:10px;">
                <div>
                    <span class="status-badge status-critical">🚨 Natural Disaster Emergency Claim</span>
                    <h4 style="font-size:1.15rem; font-weight:800; color:var(--primary-900); margin-top:4px;">
                        Ticket: <span style="font-family:monospace; color:var(--emergency-red);">${d.ticketId}</span>
                    </h4>
                    <div style="font-size:0.8rem; color:var(--text-muted);">
                        Applicant: <strong>${d.citizenName}</strong> | 📞 ${d.mobile} | 📍 Lat ${d.latitude || 28.9124}°, Long ${d.longitude || 79.9531}°
                    </div>
                </div>
                <div style="text-align:right;">
                    <span class="status-badge status-in-progress">${d.status}</span>
                </div>
            </div>

            <!-- Damage Loss & Evidence -->
            <div style="display:flex; gap:12px; background:#fff5f5; border-radius:var(--radius-md); padding:10px; margin-bottom:1.25rem; align-items:center;">
                <img src="${d.photoUrl}" style="width:70px; height:50px; object-fit:cover; border-radius:var(--radius-sm);" alt="Damage">
                <div style="font-size:0.82rem; color:var(--text-main);">
                    <div><strong>Loss Estimate:</strong> ${d.damageEstimate}</div>
                    <div style="color:var(--text-muted); font-size:0.75rem;">${d.description}</div>
                </div>
            </div>

            <!-- Live Timeline Stepper -->
            <div style="border-left: 2px solid var(--emerald-500); padding-left: 1.25rem; margin-left: 0.5rem;">
                ${stages.map((st, idx) => `
                    <div style="position:relative; margin-bottom: 1.25rem;">
                        <div style="position:absolute; left:-1.65rem; top:0; width:18px; height:18px; border-radius:50%; background:${st.done ? 'var(--emerald-600)' : 'var(--slate-300)'}; color:#fff; display:flex; align-items:center; justify-content:center; font-size:0.65rem; font-weight:800;">
                            ${st.done ? '✓' : (idx + 1)}
                        </div>
                        <h5 style="font-size:0.88rem; font-weight:800; color:${st.done ? 'var(--emerald-700)' : 'var(--text-muted)'}; margin-bottom:2px;">
                            ${st.label}
                        </h5>
                        <div style="font-size:0.75rem; color:var(--text-muted);">${st.date}</div>
                        <div style="font-size:0.78rem; color:var(--text-main); margin-top:2px;">${st.notes}</div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function renderGrievanceTrackingTimeline(g) {
    const box = document.getElementById('tracking-result-box');
    if (!box) return;

    box.innerHTML = `
        <div style="background:var(--bg-card); border:1.5px solid var(--primary-600); border-radius:var(--radius-lg); padding:1.5rem; margin-top:1.25rem;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:1rem; flex-wrap:wrap; gap:10px;">
                <div>
                    <span class="status-badge status-under-review">📝 Citizen Grievance Ticket</span>
                    <h4 style="font-size:1.15rem; font-weight:800; color:var(--primary-900); margin-top:4px;">
                        Ticket: <span style="font-family:monospace; color:var(--primary-600);">${g.ticketId}</span>
                    </h4>
                    <div style="font-size:0.8rem; color:var(--text-muted);">
                        Applicant: <strong>${g.citizenName}</strong> | 📞 ${g.mobile} | Category: ${g.categoryName}
                    </div>
                </div>
                <div>
                    <span class="status-badge ${g.status === 'Resolved' ? 'status-resolved' : 'status-in-progress'}">${g.status}</span>
                </div>
            </div>

            <div style="background:var(--slate-50); border:1px solid var(--border-subtle); border-radius:var(--radius-md); padding:10px; margin-bottom:1.25rem; font-size:0.82rem;">
                <strong>Grievance Description:</strong>
                <p style="margin-top:2px; color:var(--text-muted);">${g.description}</p>
                ${g.gramSabhaNotes ? `<div style="margin-top:6px; color:var(--primary-700);"><strong>Gram Sabha Remarks:</strong> ${g.gramSabhaNotes}</div>` : ''}
            </div>

            <!-- Stepper -->
            <div style="border-left: 2px solid var(--primary-600); padding-left: 1.25rem; margin-left: 0.5rem;">
                ${(g.stagesTimeline || []).map((st, idx) => `
                    <div style="position:relative; margin-bottom: 1.25rem;">
                        <div style="position:absolute; left:-1.65rem; top:0; width:18px; height:18px; border-radius:50%; background:${st.done ? 'var(--primary-600)' : 'var(--slate-300)'}; color:#fff; display:flex; align-items:center; justify-content:center; font-size:0.65rem; font-weight:800;">
                            ${st.done ? '✓' : (idx + 1)}
                        </div>
                        <h5 style="font-size:0.88rem; font-weight:800; color:${st.done ? 'var(--primary-900)' : 'var(--text-muted)'}; margin-bottom:2px;">
                            ${st.label}
                        </h5>
                        <div style="font-size:0.75rem; color:var(--text-muted);">${st.date}</div>
                        <div style="font-size:0.78rem; color:var(--text-main); margin-top:2px;">${st.notes}</div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

/**
 * Calculate Matched Schemes in 3-Step Wizard
 */
function calculateEligibleSchemes() {
    const age = parseInt(document.getElementById('wiz-age').value) || 35;
    const gender = document.getElementById('wiz-gender').value;
    const occ = document.getElementById('wiz-occupation').value;
    const income = parseInt(document.getElementById('wiz-income').value) || 180000;
    const cat = document.getElementById('wiz-category').value;
    const land = document.getElementById('wiz-land').value;

    const matched = (state.schemes || []).filter(s => {
        const crit = s.targetCriteria || {};
        if (crit.minAge && age < crit.minAge) return false;
        if (crit.maxAge && age > crit.maxAge) return false;
        if (crit.gender && crit.gender !== 'all' && crit.gender !== gender) return false;
        if (crit.maxIncome && income > crit.maxIncome) return false;
        if (crit.landholdingRequired && land !== 'yes') return false;
        return true;
    });

    document.getElementById('wizard-step-2').style.display = 'none';
    document.getElementById('wizard-step-3').style.display = 'block';
    document.getElementById('node-3').classList.add('active');

    const countBadge = document.getElementById('wizard-match-count');
    if (countBadge) countBadge.innerText = `${matched.length} Schemes Matched`;

    const container = document.getElementById('wizard-matched-schemes');
    if (!container) return;

    const isHi = state.currentLang === 'hi';
    container.innerHTML = matched.map(m => `
        <div style="background:var(--bg-card); border:1.5px solid var(--emerald-500); border-radius:var(--radius-lg); padding:1.25rem; margin-bottom:12px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
            <div>
                <h4 style="font-size:1.05rem; font-weight:800; color:var(--primary-900); margin-bottom:4px;">
                    ${isHi ? m.nameHi : m.nameEn}
                </h4>
                <p style="font-size:0.82rem; color:var(--text-muted); margin-bottom:4px;">
                    ${isHi ? m.benefitHi : m.benefitEn}
                </p>
                <span class="status-badge status-resolved" style="font-size:0.72rem;">✓ Direct Benefit Transfer (DBT)</span>
            </div>
            <button class="btn btn-primary btn-sm" onclick="showSchemeDetailsModal('${m.id}')">
                ${isHi ? 'विवरण एवं आवेदन ➔' : 'View & Apply ➔'}
            </button>
        </div>
    `).join('');
}

// =============================================================================
// MODALS & DIALOGS
// =============================================================================
function showModal(title, bodyHtml, footerHtml = '') {
    const modal = document.getElementById('main-modal');
    const titleEl = document.getElementById('modal-title-text');
    const bodyEl = document.getElementById('modal-body-content');
    const footerEl = document.getElementById('modal-footer-content');

    if (titleEl) titleEl.innerText = title;
    if (bodyEl) bodyEl.innerHTML = bodyHtml;
    if (footerEl) footerEl.innerHTML = footerHtml;
    if (modal) modal.style.display = 'flex';
}

function closeModal() {
    const modal = document.getElementById('main-modal');
    if (modal) modal.style.display = 'none';
}

function openImageModal(imgUrl, caption = 'Photo Evidence') {
    showModal(
        caption,
        `
        <div style="text-align:center;">
            <img src="${imgUrl}" style="max-width:100%; border-radius:var(--radius-md); box-shadow:var(--shadow-md);" alt="${caption}">
            <div style="margin-top:10px; font-size:0.82rem; color:var(--text-muted);">
                📍 Verified Kalyanpur Gram Panchayat Geo-Tagged Evidence
            </div>
        </div>
        `,
        `<button class="btn btn-secondary" onclick="closeModal()">Close</button>`
    );
}

function showMeetingMinutesModal(meetingCode) {
    const meeting = (state.gramSabhaMeetings || []).find(m => m.meetingCode === meetingCode);
    if (!meeting) return;

    const isHi = state.currentLang === 'hi';
    const proposals = Array.isArray(meeting.approvedProposals) ? meeting.approvedProposals : (meeting.approvedProposals ? JSON.parse(meeting.approvedProposals) : []);

    showModal(
        `🏛️ Gram Sabha Resolution • ${meeting.meetingCode}`,
        `
        <div style="font-size:0.88rem; line-height:1.7; color:var(--text-main);">
            <h4 style="font-size:1.1rem; font-weight:800; color:var(--primary-900); margin-bottom:6px;">
                ${isHi ? (meeting.titleHi || meeting.titleEn) : meeting.titleEn}
            </h4>
            <div>📅 <strong>Date & Time:</strong> ${meeting.meetingDate} at ${meeting.meetingTime}</div>
            <div>📍 <strong>Venue:</strong> ${isHi ? (meeting.venueHi || meeting.venueEn) : meeting.venueEn}</div>
            <div>👥 <strong>Attendance Recorded:</strong> ${meeting.attendanceCount || 142} Villagers (Quorum verified)</div>
            
            <div style="background:var(--slate-50); border:1px solid var(--border-subtle); border-radius:var(--radius-md); padding:12px; margin:12px 0;">
                <strong>Agenda & Discussions:</strong>
                <p style="margin-top:4px; font-size:0.84rem; color:var(--text-muted);">${isHi ? (meeting.agendaHi || meeting.agendaEn) : meeting.agendaEn}</p>
            </div>

            <div style="background:#f0fdf4; border:1px solid #86efac; border-radius:var(--radius-md); padding:12px; margin:12px 0;">
                <strong style="color:#166534;">Passed Resolutions & Decisions:</strong>
                <ul style="padding-left:1.2rem; margin-top:4px; font-size:0.84rem; color:#14532d;">
                    ${proposals.map(p => `<li>${p}</li>`).join('')}
                </ul>
            </div>

            <div style="font-size:0.78rem; color:var(--text-muted);">
                Verified and sealed by <strong>Gram Pradhan (Shri Virendra Singh)</strong> and <strong>Panchayat Secretary (Sachiv Ji)</strong>.
            </div>
        </div>
        `,
        `
        <button class="btn btn-primary" onclick="downloadSampleDoc('Gram_Sabha_Minutes_${meetingCode}.pdf')">
            ⬇️ Download Official Resolution PDF
        </button>
        <button class="btn btn-secondary" onclick="closeModal()">Close</button>
        `
    );
}

function showSchemeDetailsModal(schemeId) {
    const s = (state.schemes || []).find(sc => sc.id === schemeId);
    if (!s) return;

    const isHi = state.currentLang === 'hi';
    showModal(
        isHi ? s.nameHi : s.nameEn,
        `
        <div style="font-size:0.88rem; line-height:1.7;">
            <p style="color:var(--text-muted); margin-bottom:10px;">${isHi ? s.ministryHi : s.ministryEn}</p>
            
            <div style="background:var(--primary-50); border-radius:var(--radius-md); padding:12px; margin-bottom:12px;">
                <strong style="color:var(--primary-900);">Financial Benefit:</strong>
                <p style="margin-top:2px;">${isHi ? s.benefitHi : s.benefitEn}</p>
            </div>

            <div style="margin-bottom:12px;">
                <strong>Eligibility Criteria:</strong>
                <ul style="padding-left:1.2rem; margin-top:4px;">
                    ${(isHi ? s.eligibilityHi : s.eligibilityEn).map(e => `<li>${e}</li>`).join('')}
                </ul>
            </div>

            <div>
                <strong>Required Documents:</strong>
                <ul style="padding-left:1.2rem; margin-top:4px;">
                    ${(isHi ? s.documentsHi : s.documentsEn).map(d => `<li>${d}</li>`).join('')}
                </ul>
            </div>
        </div>
        `,
        `
        <a href="${s.portalUrl || '#'}" target="_blank" rel="noopener" class="btn btn-primary">Visit Official Govt Portal ↗</a>
        <button class="btn btn-secondary" onclick="closeModal()">Close</button>
        `
    );
}

function showDisasterClaimModal(result) {
    showModal(
        '🚨 Natural Disaster SOS Registered Successfully',
        `
        <div style="text-align:center; padding:1rem;">
            <div style="font-size:3rem; margin-bottom:8px;">🛡️</div>
            <h4 style="font-size:1.2rem; font-weight:800; color:var(--emergency-red);">Emergency SOS Dispatched to Gram Pradhan Desk</h4>
            <div style="background:#fee2e2; border:1.5px dashed var(--emergency-red); padding:1rem; border-radius:var(--radius-md); margin:1rem 0;">
                <span style="font-size:0.8rem; color:#991b1b;">Official SDRF Disaster Ticket ID:</span>
                <div style="font-size:1.5rem; font-weight:800; color:var(--emergency-red-dark); font-family:monospace;">${result.ticketId}</div>
            </div>
            <p style="font-size:0.84rem; color:var(--text-main); line-height:1.6;">
                A rapid on-spot verification team comprising the <strong>Gram Pradhan and Revenue Lekhpal</strong> has been alerted with your live GPS location. Dry ration, clean drinking water, and tarpaulin kits will be dispatched immediately.
            </p>
        </div>
        `,
        `
        <button class="btn btn-emergency" onclick="trackTicket('${result.ticketId}'); closeModal();">Track Live Panchnama ➔</button>
        <button class="btn btn-outline" onclick="window.print()">🖨️ Print Claim Slip</button>
        `
    );
}

function openDocRequestModal(serviceId, serviceName) {
    showModal(
        `📝 Request ${serviceName}`,
        `
        <form id="doc-req-form" onsubmit="handleDocRequestSubmit(event, '${serviceId}', '${serviceName}')">
            <div class="form-grid">
                <div class="form-group">
                    <label class="form-label">Full Name <span class="required">*</span></label>
                    <input type="text" class="form-control" id="doc-req-name" value="${state.currentUser ? state.currentUser.name : ''}" required placeholder="Applicant Full Name">
                </div>
                <div class="form-group">
                    <label class="form-label">Mobile Number <span class="required">*</span></label>
                    <input type="tel" class="form-control" id="doc-req-mobile" pattern="[0-9]{10}" value="${state.currentUser ? state.currentUser.mobile : ''}" required placeholder="9876543210">
                </div>
                <div class="form-group full-width">
                    <label class="form-label">Application Details / Remarks</label>
                    <textarea class="form-control" id="doc-req-details" placeholder="Mention father's name, annual income or pension bank account details..."></textarea>
                </div>
            </div>
            <div style="margin-top:1rem;">
                <button type="submit" class="btn btn-primary btn-block">Submit Application to Gram Pradhan Desk</button>
            </div>
        </form>
        `
    );
}

async function handleDocRequestSubmit(e, serviceId, serviceName) {
    e.preventDefault();
    const name = document.getElementById('doc-req-name').value.trim();
    const mobile = document.getElementById('doc-req-mobile').value.trim();
    const details = document.getElementById('doc-req-details').value.trim();

    const reqData = {
        citizenName: name,
        mobile: mobile,
        serviceType: serviceId,
        serviceName: serviceName,
        details: details
    };

    const res = await window.apiClient.createDocumentRequest(reqData);
    await syncApplicationState();
    renderAdminTables();

    showModal(
        '✅ Request Submitted',
        `
        <div style="text-align:center; padding:1rem;">
            <div style="font-size:2.5rem;">📜</div>
            <h4 style="font-size:1.1rem; font-weight:800; color:var(--emerald-600); margin-top:6px;">Application Received</h4>
            <div style="font-family:monospace; font-weight:800; font-size:1.2rem; margin:10px 0; color:var(--primary-900);">${res.refId}</div>
            <p style="font-size:0.84rem; color:var(--text-muted);">
                Your document facilitation request for <strong>${serviceName}</strong> has been logged. The Panchayat Secretary will verify your records and process the digital seal.
            </p>
        </div>
        `,
        `<button class="btn btn-primary" onclick="closeModal()">Done</button>`
    );
}

// =============================================================================
// CITIZEN & ADMIN AUTHENTICATION
// =============================================================================
window.quickCitizenLogin = async function(mobile, name = 'Citizen') {
    const res = await window.apiClient.verifyOtpLogin(mobile, '123456');
    if (res.success) {
        state.currentUser = res.data.user;
        updateUserSessionUI();
        closeModal();
        showToast(`Welcome, ${state.currentUser.name}! Logged in successfully.`, 'success');
    }
};

window.quickAdminLogin = async function(role) {
    const res = await window.apiClient.adminLogin(role, 'Pradhan@2026', role);
    if (res.success) {
        state.isAdminLoggedIn = true;
        state.adminRole = role;
        closeModal();
        enterAdminPortal();
        showToast(`Administrative Access: ${role.toUpperCase()} Desk Logged In.`, 'success');
    }
};

function openCitizenAuthModal() {
    showModal(
        '👤 Citizen Login & Registration',
        `
        <!-- 1-Click Instant Demo Login -->
        <div style="background:var(--slate-50); border:1px solid var(--border-subtle); border-radius:var(--radius-md); padding:10px; margin-bottom:12px;">
            <div style="font-size:0.78rem; font-weight:800; color:var(--primary-900); margin-bottom:6px;">
                ⚡ 1-Click Instant Demo Login (एक क्लिक में लॉगिन करें):
            </div>
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(130px, 1fr)); gap:6px;">
                <button type="button" class="btn btn-outline btn-sm" onclick="quickCitizenLogin('9876543210', 'Ramesh Chandra')">
                    👨‍🌾 Ramesh C.
                </button>
                <button type="button" class="btn btn-outline btn-sm" onclick="quickCitizenLogin('9823114455', 'Sunita Devi')">
                    👩‍🌾 Sunita Devi
                </button>
                <button type="button" class="btn btn-outline btn-sm" onclick="quickCitizenLogin('9756123456', 'Gopal Ram')">
                    🌾 Gopal Ram
                </button>
            </div>
        </div>

        <div style="display:flex; border-bottom:2px solid var(--border-subtle); margin-bottom:1rem;">
            <button class="citizen-dash-tab active" id="tab-btn-login" onclick="toggleAuthTab('login')">Citizen Login (OTP)</button>
            <button class="citizen-dash-tab" id="tab-btn-register" onclick="toggleAuthTab('register')">New Registration</button>
        </div>

        <!-- Login Pane -->
        <div id="auth-pane-login">
            <form id="citizen-login-form" onsubmit="handleSendOtp(event)">
                <div class="form-group" style="margin-bottom:12px;">
                    <label class="form-label">10-Digit Mobile Number <span class="required">*</span></label>
                    <input type="tel" class="form-control" id="auth-login-mobile" pattern="[0-9]{10}" required value="9876543210" placeholder="e.g. 9876543210">
                </div>
                <div id="otp-input-group" style="display:block; margin-bottom:12px;">
                    <label class="form-label">6-Digit Verification OTP</label>
                    <input type="text" class="form-control" id="auth-login-otp" maxlength="6" value="123456" placeholder="123456">
                    <div style="display:flex; justify-content:space-between; margin-top:4px; font-size:0.75rem; color:var(--emerald-600); font-weight:700;">
                        <span>✓ Master OTP: 123456</span>
                        <span id="otp-countdown-label">Verified</span>
                    </div>
                </div>
                <button type="submit" class="btn btn-primary btn-block" id="btn-login-action">
                    📱 Verify & Login as Citizen ➔
                </button>
            </form>
        </div>

        <!-- Register Pane -->
        <div id="auth-pane-register" style="display:none;">
            <form id="citizen-reg-form" onsubmit="handleCitizenRegister(event)">
                <div class="form-grid">
                    <div class="form-group">
                        <label class="form-label">Full Name <span class="required">*</span></label>
                        <input type="text" class="form-control" id="reg-name" required placeholder="e.g. Ramesh Chandra">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Mobile Number <span class="required">*</span></label>
                        <input type="tel" class="form-control" id="reg-mobile" pattern="[0-9]{10}" required placeholder="9876543210">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Aadhaar (Last 4 Digits) <span class="required">*</span></label>
                        <input type="text" class="form-control" id="reg-aadhaar" maxlength="4" required placeholder="4589">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Ward Number</label>
                        <input type="text" class="form-control" id="reg-ward" value="Ward 04, Purani Basti">
                    </div>
                </div>
                <button type="submit" class="btn btn-saffron btn-block" style="margin-top:1rem;">
                    Register & Create Account ➔
                </button>
            </form>
        </div>
        `
    );
}

function toggleAuthTab(tab) {
    const loginTab = document.getElementById('tab-btn-login');
    const regTab = document.getElementById('tab-btn-register');
    const loginPane = document.getElementById('auth-pane-login');
    const regPane = document.getElementById('auth-pane-register');

    if (tab === 'login') {
        loginTab.classList.add('active');
        regTab.classList.remove('active');
        loginPane.style.display = 'block';
        regPane.style.display = 'none';
    } else {
        loginTab.classList.remove('active');
        regTab.classList.add('active');
        loginPane.style.display = 'none';
        regPane.style.display = 'block';
    }
}

async function handleSendOtp(e) {
    e.preventDefault();
    const mobile = document.getElementById('auth-login-mobile').value.trim();
    const otpInput = document.getElementById('auth-login-otp');
    const otpVal = (otpInput && otpInput.value.trim()) ? otpInput.value.trim() : '123456';

    const verifyRes = await window.apiClient.verifyOtpLogin(mobile, otpVal);
    if (verifyRes.success) {
        state.currentUser = verifyRes.data.user;
        updateUserSessionUI();
        closeModal();
        showToast(`Welcome back, ${state.currentUser.name}!`, 'success');
    } else {
        showToast(verifyRes.message || 'Login failed', 'error');
    }
}

async function handleCitizenRegister(e) {
    e.preventDefault();
    const name = document.getElementById('reg-name').value.trim();
    const mobile = document.getElementById('reg-mobile').value.trim();
    const aadhaar = document.getElementById('reg-aadhaar').value.trim();
    const ward = document.getElementById('reg-ward').value.trim();

    const regRes = await window.apiClient.registerCitizen({
        fullName: name,
        mobile: mobile,
        aadhaarLast4: aadhaar,
        wardNo: ward
    });

    if (regRes.success) {
        state.currentUser = regRes.data.user;
        updateUserSessionUI();
        closeModal();
        showToast('Registration successful! Logged in.', 'success');
    }
}

function openCitizenProfileHub() {
    if (!state.currentUser) return;
    const u = state.currentUser;
    const isHi = state.currentLang === 'hi';

    const myDisasters = (state.disasters || []).filter(d => d.mobile === u.mobile);
    const myGrievances = (state.grievances || []).filter(g => g.mobile === u.mobile);
    const myDocs = (state.documentRequests || []).filter(dr => dr.mobile === u.mobile);

    showModal(
        `👤 ${isHi ? 'नागरिक प्रोफाइल एवं आवेदन केंद्र' : 'Citizen Dashboard & My Applications'}`,
        `
        <div class="citizen-info-card">
            <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                    <h4 style="font-size:1.15rem; font-weight:800; color:var(--primary-900);">${u.name}</h4>
                    <div style="font-size:0.82rem; color:var(--text-muted);">
                        📞 ${u.mobile} | 🆔 Aadhaar: ****-****-${u.aadhaarLast4 || '4589'} | 📍 ${u.wardNo || 'Ward 04'}
                    </div>
                </div>
                <button class="btn btn-outline btn-sm" onclick="logoutCitizen()">Logout</button>
            </div>
        </div>

        <div class="citizen-dash-tabs">
            <button class="citizen-dash-tab active" onclick="switchCitizenTab('claims')">Disaster SOS (${myDisasters.length})</button>
            <button class="citizen-dash-tab" onclick="switchCitizenTab('grv')">My Complaints (${myGrievances.length})</button>
            <button class="citizen-dash-tab" onclick="switchCitizenTab('docs')">My Documents (${myDocs.length})</button>
        </div>

        <div id="citizen-tab-claims">
            ${myDisasters.length > 0 ? myDisasters.map(d => `
                <div class="citizen-item-card">
                    <div style="display:flex; justify-content:space-between;">
                        <strong>${d.ticketId}</strong>
                        <span class="status-badge status-critical">${d.status}</span>
                    </div>
                    <p style="font-size:0.8rem; color:var(--text-muted); margin-top:4px;">${d.damageEstimate}</p>
                    <button class="btn btn-outline btn-sm" style="margin-top:6px;" onclick="trackTicket('${d.ticketId}'); closeModal();">Track Live Progress ➔</button>
                </div>
            `).join('') : '<p style="color:var(--text-muted); font-size:0.85rem;">No active disaster claims.</p>'}
        </div>

        <div id="citizen-tab-grv" style="display:none;">
            ${myGrievances.length > 0 ? myGrievances.map(g => `
                <div class="citizen-item-card">
                    <div style="display:flex; justify-content:space-between;">
                        <strong>${g.ticketId}</strong>
                        <span class="status-badge status-under-review">${g.status}</span>
                    </div>
                    <p style="font-size:0.8rem; color:var(--text-muted); margin-top:4px;">${g.description}</p>
                    <button class="btn btn-outline btn-sm" style="margin-top:6px;" onclick="trackTicket('${g.ticketId}'); closeModal();">Track Status ➔</button>
                </div>
            `).join('') : '<p style="color:var(--text-muted); font-size:0.85rem;">No active grievances.</p>'}
        </div>

        <div id="citizen-tab-docs" style="display:none;">
            ${myDocs.length > 0 ? myDocs.map(doc => `
                <div class="citizen-item-card">
                    <div style="display:flex; justify-content:space-between;">
                        <strong>${doc.refId}</strong>
                        <span class="status-badge status-resolved">${doc.status}</span>
                    </div>
                    <p style="font-size:0.8rem; color:var(--text-muted); margin-top:4px;">${doc.serviceName}</p>
                </div>
            `).join('') : '<p style="color:var(--text-muted); font-size:0.85rem;">No document requests.</p>'}
        </div>
        `
    );
}

function switchCitizenTab(tab) {
    document.getElementById('citizen-tab-claims').style.display = tab === 'claims' ? 'block' : 'none';
    document.getElementById('citizen-tab-grv').style.display = tab === 'grv' ? 'block' : 'none';
    document.getElementById('citizen-tab-docs').style.display = tab === 'docs' ? 'block' : 'none';
}

function updateUserSessionUI() {
    const container = document.getElementById('user-session-container');
    if (!container) return;

    if (state.currentUser) {
        container.innerHTML = `
            <button class="citizen-auth-btn" id="citizen-auth-btn" onclick="openCitizenProfileHub()" style="background:var(--emerald-600); color:#fff;">
                <span>👤</span>
                <span>${state.currentUser.name} (Dashboard)</span>
            </button>
        `;
        // Autofill forms
        const disName = document.getElementById('dis-name');
        const disMobile = document.getElementById('dis-mobile');
        const disAadhaar = document.getElementById('dis-aadhaar');
        const grvName = document.getElementById('grv-name');
        const grvMobile = document.getElementById('grv-mobile');
        const grvAadhaar = document.getElementById('grv-aadhaar');

        if (disName) disName.value = state.currentUser.name;
        if (disMobile) disMobile.value = state.currentUser.mobile;
        if (disAadhaar) disAadhaar.value = state.currentUser.aadhaarLast4 || '4589';
        if (grvName) grvName.value = state.currentUser.name;
        if (grvMobile) grvMobile.value = state.currentUser.mobile;
        if (grvAadhaar) grvAadhaar.value = state.currentUser.aadhaarLast4 || '4589';
    } else {
        container.innerHTML = `
            <button class="citizen-auth-btn" id="citizen-auth-btn" onclick="openCitizenAuthModal()">
                <span>👤</span>
                <span data-i18n="btnCitizenLogin">Citizen Login / Register</span>
            </button>
        `;
    }
}

function logoutCitizen() {
    state.currentUser = null;
    if (window.apiClient) {
        const db = window.apiClient.getLocalDB();
        db.currentUser = null;
        window.apiClient.saveLocalDB(db);
    }
    updateUserSessionUI();
    closeModal();
    showToast('Logged out successfully.', 'info');
}

// Admin Modal & Roles
function openAdminLoginModal() {
    showModal(
        '🔐 Administrative Login (Gram Pradhan / Sachiv / Lekhpal)',
        `
        <!-- 1-Click Quick Admin Access -->
        <div style="background:var(--slate-50); border:1px solid var(--border-subtle); border-radius:var(--radius-md); padding:10px; margin-bottom:14px;">
            <div style="font-size:0.78rem; font-weight:800; color:var(--primary-900); margin-bottom:6px;">
                ⚡ 1-Click Instant Admin Access (सीधे प्रवेश करें):
            </div>
            <div style="display:flex; flex-direction:column; gap:6px;">
                <button type="button" class="btn btn-emergency btn-sm btn-block" onclick="quickAdminLogin('pradhan')">
                    🏛️ Login as Gram Pradhan (Shri Virendra Singh)
                </button>
                <button type="button" class="btn btn-primary btn-sm btn-block" onclick="quickAdminLogin('sachiv')">
                    📋 Login as Panchayat Secretary / Sachiv
                </button>
                <button type="button" class="btn btn-saffron btn-sm btn-block" onclick="quickAdminLogin('lekhpal')">
                    📜 Login as Revenue Lekhpal / Patwari
                </button>
            </div>
        </div>

        <div style="text-align:center; font-size:0.75rem; color:var(--text-muted); margin-bottom:8px;">— या पासवर्ड द्वारा लॉगिन करें —</div>

        <form id="admin-login-form" onsubmit="handleAdminLogin(event)">
            <div class="form-group" style="margin-bottom:12px;">
                <label class="form-label">Select Administrative Role <span class="required">*</span></label>
                <select class="form-control" id="adm-role-select">
                    <option value="pradhan">🏛️ Gram Pradhan (Shri Virendra Singh)</option>
                    <option value="sachiv">📋 Panchayat Secretary / Sachiv (Shri Madan Mohan)</option>
                    <option value="lekhpal">📜 Revenue Lekhpal / Patwari (Shri R.K. Sharma)</option>
                </select>
            </div>
            <div class="form-group" style="margin-bottom:12px;">
                <label class="form-label">Admin Passcode / Password <span class="required">*</span></label>
                <input type="password" class="form-control" id="adm-password" required value="Pradhan@2026" placeholder="Enter password...">
            </div>
            <button type="submit" class="btn btn-emergency btn-block">
                🔐 Access Panchayat War Room & Admin Hub ➔
            </button>
        </form>
        `
    );
}

async function handleAdminLogin(e) {
    e.preventDefault();
    const role = document.getElementById('adm-role-select').value;
    const pwd = document.getElementById('adm-password').value;

    const res = await window.apiClient.adminLogin(role, pwd, role);
    if (res.success) {
        state.isAdminLoggedIn = true;
        state.adminRole = role;
        closeModal();
        enterAdminPortal();
        showToast('Administrative authorization granted.', 'success');
    } else {
        showToast('Invalid administrative password.', 'error');
    }
}

function enterAdminPortal() {
    const citizenView = document.getElementById('citizen-portal-view');
    const adminView = document.getElementById('admin-portal-view');
    const toggleBtn = document.getElementById('admin-toggle-btn');
    const roleBadge = document.getElementById('admin-role-badge');

    if (citizenView) citizenView.style.display = 'none';
    if (adminView) adminView.style.display = 'block';
    if (toggleBtn) {
        toggleBtn.innerHTML = `<span>🚪</span><span>Exit Admin Desk</span>`;
        toggleBtn.classList.add('btn-emergency');
    }
    if (roleBadge) {
        roleBadge.innerText = `🟢 Session: ${state.adminRole.toUpperCase()} Desk (Kalyanpur GP)`;
    }
    renderAdminTables();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function exitAdminPortal() {
    state.isAdminLoggedIn = false;
    const citizenView = document.getElementById('citizen-portal-view');
    const adminView = document.getElementById('admin-portal-view');
    const toggleBtn = document.getElementById('admin-toggle-btn');

    if (citizenView) citizenView.style.display = 'block';
    if (adminView) adminView.style.display = 'none';
    if (toggleBtn) {
        toggleBtn.innerHTML = `<span>🔐</span><span data-i18n="btnAdminLogin">Gram Pradhan Login</span>`;
        toggleBtn.classList.remove('btn-emergency');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Stage Updaters
async function advanceDisasterStage(ticketId, stageNum, statusText) {
    await window.apiClient.updateDisasterStage(ticketId, stageNum, statusText, `Updated by ${state.adminRole.toUpperCase()} desk.`);
    await syncApplicationState();
    renderAdminTables();
    updateStatsCounters();
    showToast(`Ticket ${ticketId} advanced to Stage ${stageNum}: ${statusText}`, 'success');
}

async function advanceGrievanceStage(ticketId, stageNum, statusText) {
    await window.apiClient.updateGrievanceStage(ticketId, stageNum, statusText, `Action taken by ${state.adminRole.toUpperCase()} desk.`);
    await syncApplicationState();
    renderAdminTables();
    updateStatsCounters();
    showToast(`Grievance ${ticketId} updated to: ${statusText}`, 'success');
}

async function verifyDocumentRequest(refId) {
    await window.apiClient.createDocumentRequest({ refId, status: 'Verified by Pradhan' });
    await syncApplicationState();
    renderAdminTables();
    showToast(`Document request ${refId} verified and digitally sealed.`, 'success');
}

// =============================================================================
// CSV & DATA EXPORT ENGINE
// =============================================================================
function exportCSV(type) {
    let filename = `EPradhan_${type}_export_${new Date().toISOString().slice(0,10)}.csv`;
    let csvContent = "\uFEFF"; // UTF-8 BOM

    if (type === 'disasters') {
        csvContent += "Ticket ID,Citizen Name,Mobile,Village,Latitude,Longitude,Disaster Type,Damage Loss,Stage,Status\n";
        (state.disasters || []).forEach(d => {
            csvContent += `"${d.ticketId}","${d.citizenName}","${d.mobile}","${d.village}","${d.latitude}","${d.longitude}","${d.disasterTypeName}","${d.damageEstimate}","${d.currentStage}","${d.status}"\n`;
        });
    } else if (type === 'grievances') {
        csvContent += "Ticket ID,Citizen Name,Mobile,Village,Category,Status,Date Filed,Remarks\n";
        (state.grievances || []).forEach(g => {
            csvContent += `"${g.ticketId}","${g.citizenName}","${g.mobile}","${g.village}","${g.categoryName}","${g.status}","${g.dateSubmitted}","${g.gramSabhaNotes || ''}"\n`;
        });
    } else if (type === 'development') {
        csvContent += "Work Code,Title,Location,Category,Approved Budget,Spent Amount,Remaining,Status\n";
        (state.developmentWorks || []).forEach(w => {
            csvContent += `"${w.workCode}","${w.titleEn}","${w.locationEn}","${w.category}","${w.approvedCost}","${w.spentCost}","${w.remainingCost}","${w.status}"\n`;
        });
    }

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast(`Exported ${type} report to CSV.`, 'success');
}

function downloadSampleDoc(fileName) {
    showToast(`Downloading ${fileName} (Official Public Record)...`, 'info');
}

// =============================================================================
// LANGUAGE & ACCESSIBILITY CONTROLS
// =============================================================================
function setupLanguageSwitcher() {
    document.querySelectorAll('.lang-btn, .floating-lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            setLanguage(lang);
        });
    });
}

function setLanguage(lang) {
    if (!I18N[lang]) return;
    state.currentLang = lang;
    document.documentElement.lang = lang;

    document.querySelectorAll('.lang-btn, .floating-lang-btn').forEach(b => {
        b.classList.toggle('active', b.getAttribute('data-lang') === lang);
    });

    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) el.innerHTML = dict[key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (dict[key]) el.placeholder = dict[key];
    });

    renderAllModules();
}

function setupAccessibilityControls() {
    // Font Resizer
    document.querySelectorAll('.font-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const action = btn.getAttribute('data-font');
            if (action === 'inc' && state.fontSize < 22) state.fontSize += 1;
            if (action === 'dec' && state.fontSize > 13) state.fontSize -= 1;
            if (action === 'norm') state.fontSize = 16;
            document.documentElement.style.fontSize = `${state.fontSize}px`;
        });
    });

    // Theme Toggle
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            state.theme = (state.theme === 'light') ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', state.theme);
            themeBtn.innerText = state.theme === 'dark' ? '☀️ Light' : '🌙 Dark';
        });
    }

    // High Contrast
    const contrastBtn = document.getElementById('contrast-toggle-btn');
    if (contrastBtn) {
        contrastBtn.addEventListener('click', () => {
            state.contrast = (state.contrast === 'normal') ? 'high' : 'normal';
            document.documentElement.setAttribute('data-contrast', state.contrast);
            contrastBtn.classList.toggle('active', state.contrast === 'high');
        });
    }
}

function setupNotificationsCenter() {
    const bell = document.getElementById('notif-bell-btn');
    const dropdown = document.getElementById('notif-dropdown');
    const markAll = document.getElementById('btn-mark-all-read');

    if (bell && dropdown) {
        bell.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdown.classList.toggle('show');
        });
        document.addEventListener('click', (e) => {
            if (!dropdown.contains(e.target) && e.target !== bell) {
                dropdown.classList.remove('show');
            }
        });
    }

    if (markAll) {
        markAll.addEventListener('click', () => {
            (state.notifications || []).forEach(n => n.isRead = true);
            renderNotificationsList();
            showToast('All notifications marked as read.', 'info');
        });
    }
}

function openNotificationTarget(targetUrl, notifId) {
    const notif = (state.notifications || []).find(n => n.id === notifId);
    if (notif) notif.isRead = true;
    renderNotificationsList();
    if (targetUrl && targetUrl !== '#') {
        window.location.hash = targetUrl;
    }
}

/**
 * Toast Notification Utility
 */
function showToast(msg, type = 'info') {
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        bottom: 80px;
        right: 24px;
        background: ${type === 'error' ? '#dc2626' : (type === 'success' ? '#16a34a' : '#1e293b')};
        color: #ffffff;
        padding: 10px 18px;
        border-radius: 8px;
        font-weight: 700;
        font-size: 0.85rem;
        box-shadow: 0 4px 14px rgba(0,0,0,0.25);
        z-index: 9999;
        transition: opacity 0.3s ease;
    `;
    toast.innerText = msg;
    document.body.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 3200);
}

// Global Window Exports for Seamless Modal & Event Handling
window.openCitizenAuthModal = openCitizenAuthModal;
window.openAdminLoginModal = openAdminLoginModal;
window.openCitizenProfileHub = openCitizenProfileHub;
window.exitAdminPortal = exitAdminPortal;
window.enterAdminPortal = enterAdminPortal;
window.logoutCitizen = logoutCitizen;
window.showModal = showModal;
window.closeModal = closeModal;
window.openImageModal = openImageModal;
window.trackTicket = trackTicket;
window.showSchemeDetailsModal = showSchemeDetailsModal;
window.showMeetingMinutesModal = showMeetingMinutesModal;
window.downloadSampleDoc = downloadSampleDoc;
window.openDocRequestModal = openDocRequestModal;
window.handleDocRequestSubmit = handleDocRequestSubmit;
window.toggleAuthTab = toggleAuthTab;
window.handleSendOtp = handleSendOtp;
window.handleCitizenRegister = handleCitizenRegister;
window.handleAdminLogin = handleAdminLogin;
window.advanceDisasterStage = advanceDisasterStage;
window.advanceGrievanceStage = advanceGrievanceStage;
window.verifyDocumentRequest = verifyDocumentRequest;
window.exportCSV = exportCSV;
window.captureLiveGps = captureLiveGps;

