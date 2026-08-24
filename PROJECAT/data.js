/**
 * E-PRADHAN SEVA Data Store
 * Comprehensive dataset for Central & State Government Welfare Schemes,
 * Natural Disaster Relief & Damage Reporting, Grievances, Gram Sabha Notices,
 * Development Works, and Village Demographics.
 */

const APP_DATA = {
    // 1. Government Schemes Database (Verified Official Sources)
    schemes: [
        {
            id: "sdrf-disaster-relief",
            nameEn: "SDRF / NDRF Natural Disaster Compensation & Ex-Gratia Relief",
            nameHi: "एसडीआरएफ / एनडीआरएफ प्राकृतिक आपदा क्षति मुआवजा एवं सहायता",
            ministryEn: "Ministry of Home Affairs & State Disaster Management Authority (SDMA)",
            ministryHi: "गृह मंत्रालय एवं राज्य आपदा प्रबंधन प्राधिकरण",
            category: "disaster",
            level: "central",
            tags: ["Disaster Relief", "Ex-Gratia", "Emergency Grant", "Damage Compensation"],
            tagsHi: ["आपदा राहत", "अनुग्रह राशि", "आपातकालीन सहायता", "क्षति मुआवजा"],
            benefitEn: "Immediate ex-gratia compensation: ₹1,20,000 for fully damaged pucca/kutcha house, ₹8,500 - ₹22,500/hectare for rain/flood crop loss, ₹37,500 per lost cattle, and ₹4,000 emergency kit grant.",
            benefitHi: "मकान पूर्ण क्षतिग्रस्त होने पर ₹1.20 लाख, फसल क्षति पर ₹8,500 - ₹22,500 प्रति हेक्टेयर, दुधारू पशु हानि पर ₹37,500 एवं ₹4,000 त्वरित राशन/वस्त्र सहायता।",
            eligibilityEn: [
                "Victims of natural disasters (Floods, Landslides, Cloudburst, Heavy Rains, Hailstorm, Earthquake, Fire).",
                "Damage verified through photo inspection and Gram Pradhan / Lekhpal panchnama.",
                "Rural households residing in disaster-declared panchayat areas."
            ],
            eligibilityHi: [
                "प्राकृतिक आपदा (बाढ़, भूस्खलन, अतिवृष्टि, ओलावृष्टि, भूकंप, आकाशीय बिजली) से प्रभावित ग्रामीण।",
                "फोटो प्रमाण एवं ग्राम प्रधान / लेखपाल पंचनामा द्वारा क्षति सत्यापित हो।",
                "आपदा प्रभावित क्षेत्र का निवासी परिवार।"
            ],
            documentsEn: ["Photo of Disaster Damage / Affected Area", "Aadhaar Card", "Bank Account Passbook", "Gram Pradhan Damage Recommendation Slip"],
            documentsHi: ["आपदा क्षति/घटना स्थल की फोटो", "आधार कार्ड", "बैंक पासबुक", "ग्राम प्रधान क्षति अनुशंसा पत्र"],
            targetCriteria: {
                minAge: 18,
                maxAge: 120,
                occupations: ["all", "farmer", "laborer", "homemaker", "unemployed"],
                categories: ["all", "general", "obc", "sc", "st"],
                maxIncome: 1000000,
                landholdingRequired: false
            },
            status: "Active - Emergency Priority",
            portalUrl: "https://ndmindia.mha.gov.in",
            lastVerified: "2026-08-01"
        },
        {
            id: "pmfby-crop-disaster",
            nameEn: "PM Fasal Bima Yojana (Disaster & Weather Crop Loss Compensation)",
            nameHi: "प्रधानमंत्री फसल बीमा योजना (आपदा एवं प्रतिकूल मौसम फसल क्षति)",
            ministryEn: "Ministry of Agriculture & Farmers Welfare",
            ministryHi: "कृषि एवं किसान कल्याण मंत्रालय",
            category: "agriculture",
            level: "central",
            tags: ["Crop Damage", "Hailstorm", "Inundation", "Farmer Insurance"],
            tagsHi: ["फसल क्षति", "ओलावृष्टि", "जलभराव", "किसान बीमा"],
            benefitEn: "100% financial compensation for localized calamities (hailstorm, landslide, cloudburst, inundation) assessed within 72 hours of damage photo reporting.",
            benefitHi: "ओलावृष्टि, भूस्खलन, जलभराव या अतिवृष्टि से फसल नष्ट होने पर 72 घंटे में फोटो रिपोर्टिंग उपरांत 100% तक बीमा दावा भुगतान।",
            eligibilityEn: [
                "All farmers including sharecroppers and tenant farmers growing notified crops.",
                "Report crop loss with damage photo within 72 hours of the calamity."
            ],
            eligibilityHi: [
                "अधिसूचित फसल उगाने वाले सभी भू-स्वामी एवं बटाईदार किसान।",
                "आपदा आने के 72 घंटे के भीतर क्षति फोटो सहित रिपोर्ट दर्ज की गई हो।"
            ],
            documentsEn: ["Damage Photo of Flooded/Destroyed Field", "Khasra/Khatauni Land Record", "Aadhaar Card", "Bank Passbook"],
            documentsHi: ["जलमग्न/क्षतिग्रस्त खेत की फोटो", "खसरा/खतौनी नकल", "आधार कार्ड", "बैंक पासबुक"],
            targetCriteria: {
                minAge: 18,
                maxAge: 100,
                occupations: ["farmer", "laborer", "all"],
                categories: ["all", "general", "obc", "sc", "st"],
                maxIncome: 1000000,
                landholdingRequired: true
            },
            status: "Active",
            portalUrl: "https://pmfby.gov.in",
            lastVerified: "2026-08-05"
        },
        {
            id: "pm-kisan",
            nameEn: "PM Kisan Samman Nidhi Yojana",
            nameHi: "पीएम किसान सम्मान निधि योजना",
            ministryEn: "Ministry of Agriculture & Farmers Welfare",
            ministryHi: "कृषि एवं किसान कल्याण मंत्रालय",
            category: "agriculture",
            level: "central",
            tags: ["Farmer", "Direct Benefit", "Income Support"],
            tagsHi: ["किसान", "प्रत्यक्ष लाभ", "आय सहायता"],
            benefitEn: "₹6,000 per year in three equal 4-monthly installments of ₹2,000 directly into bank accounts via DBT.",
            benefitHi: "प्रति वर्ष ₹6,000 की वित्तीय सहायता, ₹2,000 की तीन समान किस्तों में सीधे बैंक खाते में।",
            eligibilityEn: [
                "Small and marginal landholder farmer families.",
                "Must hold cultivable landholding in their name.",
                "Institutional landholders and high-income tax payers are excluded."
            ],
            eligibilityHi: [
                "छोटे और सीमांत किसान परिवार।",
                "किसान के नाम पर कृषि योग्य भूमि दर्ज होनी चाहिए।",
                "आयकर दाता एवं संवैधानिक पदधारक पात्र नहीं हैं।"
            ],
            documentsEn: ["Aadhaar Card", "Land Ownership Records (Khatauni/Khasra)", "Bank Passbook with linked Aadhaar", "Mobile Number"],
            documentsHi: ["आधार कार्ड", "भूमि स्वामित्व अभिलेख (खतौनी/खसरा)", "आधार लिंक बैंक पासबुक", "मोबाइल नंबर"],
            targetCriteria: {
                minAge: 18,
                maxAge: 100,
                occupations: ["farmer", "laborer", "all"],
                categories: ["all", "general", "obc", "sc", "st"],
                maxIncome: 500000,
                landholdingRequired: true
            },
            status: "Active",
            portalUrl: "https://pmkisan.gov.in",
            lastVerified: "2026-08-01"
        },
        {
            id: "pmay-gramin",
            nameEn: "Pradhan Mantri Awas Yojana (Gramin)",
            nameHi: "प्रधानमंत्री आवास योजना (ग्रामीण)",
            ministryEn: "Ministry of Rural Development",
            ministryHi: "ग्रामीण विकास मंत्रालय",
            category: "housing",
            level: "central",
            tags: ["Housing", "Rural", "BPL Assistance"],
            tagsHi: ["आवास", "ग्रामीण", "बीपीएल सहायता"],
            benefitEn: "Financial assistance of ₹1.20 Lakh in plain areas and ₹1.30 Lakh in hilly/difficult areas for pucca house construction + 90 days MGNREGA wages.",
            benefitHi: "मैदानी क्षेत्रों में ₹1.20 लाख और पहाड़ी/दुर्गम क्षेत्रों में ₹1.30 लाख पक्के मकान निर्माण हेतु + 90 दिन मनरेगा मजदूरी।",
            eligibilityEn: [
                "Houseless families or families living in zero/one/two-room kutcha houses or disaster-collapsed homes.",
                "Identified in SECC 2011 list or Awas+ survey.",
                "No family member should own a pucca house in India."
            ],
            eligibilityHi: [
                "बेघर परिवार या कच्चे मकानों में रहने वाले परिवार अथवा आपदा में क्षतिग्रस्त घर।",
                "एसईसीसी 2011 या आवास+ सर्वेक्षण में सूचीबद्ध।",
                "परिवार के किसी भी सदस्य के पास भारत में पक्का मकान नहीं होना चाहिए।"
            ],
            documentsEn: ["Aadhaar Card", "Ration Card (BPL/Antyodaya)", "Bank Account Details", "Land/Plot NOC or Ownership Slip", "MGNREGA Job Card"],
            documentsHi: ["आधार कार्ड", "राशन कार्ड (बीपीएल/अंत्योदय)", "बैंक खाता विवरण", "भूमि/प्लॉट स्वामित्व दस्तावेज", "मनरेगा जॉब कार्ड"],
            targetCriteria: {
                minAge: 18,
                maxAge: 100,
                occupations: ["all", "farmer", "laborer", "unemployed"],
                categories: ["all", "general", "obc", "sc", "st"],
                maxIncome: 200000,
                landholdingRequired: false
            },
            status: "Active",
            portalUrl: "https://pmayg.nic.in",
            lastVerified: "2026-07-28"
        },
        {
            id: "nsap-old-age-pension",
            nameEn: "Indira Gandhi National Old Age Pension Scheme (IGNOAPS)",
            nameHi: "इंदिरा गांधी राष्ट्रीय वृद्धावस्था पेंशन योजना",
            ministryEn: "Ministry of Rural Development / Social Welfare",
            ministryHi: "ग्रामीण विकास एवं समाज कल्याण मंत्रालय",
            category: "social-security",
            level: "central",
            tags: ["Senior Citizen", "Pension", "Monthly Support"],
            tagsHi: ["वरिष्ठ नागरिक", "पेंशन", "मासिक सहायता"],
            benefitEn: "Monthly pension of ₹1,000 to ₹1,500 directly credited into the beneficiary's DBT bank account.",
            benefitHi: "₹1,000 से ₹1,500 प्रति माह की पेंशन सीधे बैंक खाते में।",
            eligibilityEn: [
                "Citizen must be aged 60 years or above.",
                "Must belong to a household below poverty line (BPL).",
                "Should not be receiving any other government pension."
            ],
            eligibilityHi: [
                "नागरिक की आयु 60 वर्ष या उससे अधिक होनी चाहिए।",
                "आवेदक गरीबी रेखा से नीचे (BPL) परिवार से होना चाहिए।",
                "अन्य किसी सरकारी पेंशन का लाभार्थी न हो।"
            ],
            documentsEn: ["Aadhaar Card", "Age Proof (Voter ID/Birth Certificate)", "BPL Card / Income Certificate", "Bank Passbook with IFSC", "Passport Photo"],
            documentsHi: ["आधार कार्ड", "आयु प्रमाण पत्र (वोटर आईडी/जन्म प्रमाण पत्र)", "बीपीएल कार्ड / आय प्रमाण पत्र", "बैंक पासबुक", "पासपोर्ट साइज फोटो"],
            targetCriteria: {
                minAge: 60,
                maxAge: 120,
                occupations: ["all", "retired", "laborer", "unemployed", "farmer"],
                categories: ["all", "general", "obc", "sc", "st"],
                maxIncome: 120000,
                landholdingRequired: false
            },
            status: "Active",
            portalUrl: "https://nsap.nic.in",
            lastVerified: "2026-08-01"
        },
        {
            id: "ayushman-bharat",
            nameEn: "Ayushman Bharat - PM Jan Arogya Yojana (PM-JAY)",
            nameHi: "आयुष्मान भारत - प्रधानमंत्री जन आरोग्य योजना",
            ministryEn: "National Health Authority, Ministry of Health",
            ministryHi: "राष्ट्रीय स्वास्थ्य प्राधिकरण, स्वास्थ्य मंत्रालय",
            category: "health",
            level: "central",
            tags: ["Health Insurance", "Cashless Treatment", "Hospitalization"],
            tagsHi: ["स्वास्थ्य बीमा", "कैशलेस उपचार", "अस्पताल सुविधा"],
            benefitEn: "Free cashless healthcare coverage up to ₹5,00,000 per family per year for secondary and tertiary hospital care across empaneled hospitals.",
            benefitHi: "सूचीबद्ध अस्पतालों में प्रति परिवार प्रति वर्ष ₹5,00,000 तक का मुफ्त एवं कैशलेस इलाज।",
            eligibilityEn: [
                "Deprived rural households and identified occupational categories in SECC.",
                "Families with active Antyodaya Anna Yojana (AAY) or priority ration cards.",
                "Senior citizens aged 70+ (Universal Coverage)."
            ],
            eligibilityHi: [
                "एसईसीसी डेटाबेस में चिन्हित ग्रामीण एवं वंचित परिवार।",
                "अंत्योदय (AAY) या प्राथमिकता राशन कार्ड धारक।",
                "70 वर्ष या अधिक आयु के सभी वरिष्ठ नागरिक।"
            ],
            documentsEn: ["Aadhaar Card", "Ration Card", "Active Mobile Number"],
            documentsHi: ["आधार कार्ड", "राशन कार्ड", "सक्रिय मोबाइल नंबर"],
            targetCriteria: {
                minAge: 0,
                maxAge: 100,
                occupations: ["all", "farmer", "laborer", "student", "self-employed", "unemployed"],
                categories: ["all", "general", "obc", "sc", "st"],
                maxIncome: 300000,
                landholdingRequired: false
            },
            status: "Active",
            portalUrl: "https://pmjay.gov.in",
            lastVerified: "2026-08-10"
        },
        {
            id: "widow-pension-scheme",
            nameEn: "Destitute Widow Pension Scheme",
            nameHi: "निराश्रित विधवा महिला पेंशन योजना",
            ministryEn: "State & Central Social Welfare Department",
            ministryHi: "महिला कल्याण एवं समाज कल्याण विभाग",
            category: "social-security",
            level: "state",
            tags: ["Women Welfare", "Widow Assistance", "Social Security"],
            tagsHi: ["महिला कल्याण", "विधवा सहायता", "सामाजिक सुरक्षा"],
            benefitEn: "Monthly financial aid of ₹1,000 to ₹1,400 to support livelihood and children's basic education.",
            benefitHi: "आजीविका और बच्चों की शिक्षा सहायता हेतु ₹1,000 से ₹1,400 प्रति माह की आर्थिक सहायता।",
            eligibilityEn: [
                "Widowed women aged 18 years and above.",
                "Family annual income within prescribed state limit.",
                "Not remarried and not receiving other government pension."
            ],
            eligibilityHi: [
                "18 वर्ष या उससे अधिक आयु की विधवा महिलाएं।",
                "पारिवारिक वार्षिक आय निर्धारित सीमा के भीतर।",
                "पुनर्विवाह न किया हो एवं अन्य किसी पेंशन की लाभार्थी न हो।"
            ],
            documentsEn: ["Aadhaar Card", "Husband's Death Certificate", "Income Certificate", "Bank Account Passbook", "Residence Certificate"],
            documentsHi: ["आधार कार्ड", "पति का मृत्यु प्रमाण पत्र", "आय प्रमाण पत्र", "बैंक पासबुक", "निवास प्रमाण पत्र"],
            targetCriteria: {
                minAge: 18,
                maxAge: 100,
                gender: "female",
                occupations: ["all", "laborer", "homemaker", "unemployed"],
                categories: ["all", "general", "obc", "sc", "st"],
                maxIncome: 200000,
                landholdingRequired: false
            },
            status: "Active",
            portalUrl: "https://sspyp.up.gov.in",
            lastVerified: "2026-07-20"
        },
        {
            id: "pm-ujjwala-yojana",
            nameEn: "Pradhan Mantri Ujjwala Yojana 2.0",
            nameHi: "प्रधानमंत्री उज्ज्वला योजना 2.0",
            ministryEn: "Ministry of Petroleum and Natural Gas",
            ministryHi: "पेट्रोलियम एवं प्राकृतिक गैस मंत्रालय",
            category: "women",
            level: "central",
            tags: ["Clean Fuel", "LPG Connection", "Women Empowerment"],
            tagsHi: ["स्वच्छ ईंधन", "एलपीजी कनेक्शन", "महिला सशक्तिकरण"],
            benefitEn: "Free LPG gas connection with first refill and stove provided completely free of cost to adult women from poor households.",
            benefitHi: "गरीब परिवारों की वयस्क महिलाओं को पहली बार मुफ्त एलपीजी गैस सिलेंडर, रेगुलेटर एवं चूल्हा।",
            eligibilityEn: [
                "Adult woman (aged 18+) from BPL / SC / ST / PM Awas / Antyodaya household.",
                "No existing LPG connection in the same household."
            ],
            eligibilityHi: [
                "गरीब / अनुसूचित जाति / जनजाति / पीएम आवास लाभार्थी परिवार की 18+ आयु की महिला।",
                "परिवार में पहले से कोई एलपीजी कनेक्शन नहीं होना चाहिए।"
            ],
            documentsEn: ["Aadhaar Card", "Ration Card / BPL Document", "Bank Passbook", "Passport Photo"],
            documentsHi: ["आधार कार्ड", "राशन कार्ड / बीपीएल दस्तावेज", "बैंक पासबुक", "पासपोर्ट फोटो"],
            targetCriteria: {
                minAge: 18,
                maxAge: 100,
                gender: "female",
                occupations: ["all", "homemaker", "laborer", "farmer"],
                categories: ["all", "general", "obc", "sc", "st"],
                maxIncome: 180000,
                landholdingRequired: false
            },
            status: "Active",
            portalUrl: "https://www.pmuy.gov.in",
            lastVerified: "2026-08-01"
        },
        {
            id: "mgnrega",
            nameEn: "Mahatma Gandhi NREGA Employment Guarantee",
            nameHi: "महात्मा गांधी राष्ट्रीय ग्रामीण रोजगार गारंटी (मनरेगा)",
            ministryEn: "Ministry of Rural Development",
            ministryHi: "ग्रामीण विकास मंत्रालय",
            category: "agriculture",
            level: "central",
            tags: ["100 Days Wage Employment", "Rural Livelihood", "Guaranteed Work"],
            tagsHi: ["100 दिन रोजगार", "ग्रामीण आजीविका", "रोजगार गारंटी"],
            benefitEn: "Legal guarantee of 100 days of wage employment per financial year to adult members willing to do unskilled manual work with direct bank wage transfer.",
            benefitHi: "प्रत्येक ग्रामीण परिवार को वित्तीय वर्ष में 100 दिनों के अकुशल रोजगार की कानूनी गारंटी और प्रत्यक्ष बैंक भुगतान।",
            eligibilityEn: [
                "Must be a rural resident aged 18 years or above.",
                "Willing to do manual unskilled work.",
                "Must apply for a Job Card at the local Gram Panchayat."
            ],
            eligibilityHi: [
                "ग्रामीण क्षेत्र का 18 वर्ष या उससे अधिक आयु का निवासी।",
                "अकुशल शारीरिक कार्य करने के इच्छुक।",
                "ग्राम पंचायत में जॉब कार्ड हेतु पंजीकृत।"
            ],
            documentsEn: ["Aadhaar Card", "Ration Card", "Bank Account Passbook", "Passport Photo"],
            documentsHi: ["आधार कार्ड", "राशन कार्ड", "बैंक खाता पासबुक", "पासपोर्ट फोटो"],
            targetCriteria: {
                minAge: 18,
                maxAge: 70,
                occupations: ["all", "laborer", "farmer", "unemployed"],
                categories: ["all", "general", "obc", "sc", "st"],
                maxIncome: 250000,
                landholdingRequired: false
            },
            status: "Active",
            portalUrl: "https://nrega.nic.in",
            lastVerified: "2026-08-12"
        }
    ],

    // 2. Natural Disaster Incident Categories
    disasterTypes: [
        { id: "flood_inundation", labelEn: "Severe Flood / Waterlogging in House & Village", labelHi: "भीषण बाढ़ / मकान व गांव में जलभराव", icon: "🌊" },
        { id: "landslide_debris", labelEn: "Landslide / Hill Debris / Road Blockage", labelHi: "भूस्खलन / मलबा गिरना / सड़क मार्ग अवरुद्ध", icon: "⛰️" },
        { id: "cloudburst_rain", labelEn: "Cloudburst / Heavy Inundation Damage", labelHi: "बादल फटना / अतिवृष्टि से भारी तबाही", icon: "⛈️" },
        { id: "hailstorm_crop", labelEn: "Hailstorm & Massive Crop / Farm Destruction", labelHi: "ओलावृष्टि / फसलों एवं खेतों का भारी नुकसान", icon: "🌾" },
        { id: "house_collapse", labelEn: "House Collapse / Roof & Wall Damage", labelHi: "मकान की दीवार या छत गिरना / ढांचा क्षति", icon: "🏚️" },
        { id: "cattle_loss", labelEn: "Livestock / Cattle Casualties due to Disaster", labelHi: "आपदा में दुधारू पशुहानि / पशुधन क्षति", icon: "🐄" },
        { id: "lightning_fire", labelEn: "Lightning Strike / Fire Incident in Village", labelHi: "आकाशीय बिजली / आगजनी की घटना", icon: "⚡" },
        { id: "other_calamity", labelEn: "Other Calamities / Immediate Rescue Need", labelHi: "अन्य प्राकृतिक आपदा / तत्काल राहत आवश्यकता", icon: "🚨" }
    ],

    // 3. Sample Natural Disaster SOS Applications
    sampleDisasters: [
        {
            ticketId: "NDR-2026-UK-99120",
            citizenName: "Bhairav Dutt Sharma",
            mobile: "9837112233",
            aadhaarLast4: "5671",
            village: "Kalyanpur Gram Panchayat (Ward 5, Riverbank Tola)",
            wardNo: "Ward 05",
            latitude: 28.9124500,
            longitude: 79.9531200,
            geoAccuracy: "3.2 meters",
            geoStampTime: "2026-08-14 06:30:00",
            landmark: "Near Old Shivalaya Canal",
            disasterType: "flood_inundation",
            disasterTypeName: "Severe Flood / Waterlogging in House & Village",
            damageEstimate: "₹1,80,000 (Boundary wall broken, 4 quintal wheat drenched)",
            reliefNeeded: "Emergency Food Kits & Tarpaulin",
            urgency: "CRITICAL",
            photoUrl: "https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=800&q=80",
            photoBefore: "https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=800&q=80",
            photoAfter: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=800&q=80",
            photoCaption: "Flood water entered residential room; outer wall collapsed.",
            description: "Flash flood water from canal breached embankment and entered house up to 4 feet. Food grains destroyed and cattle shelter roof washed away. Urgent food packets, clean water and compensation survey needed.",
            dateSubmitted: "2026-08-14",
            currentStage: 3,
            status: "SDRF Panchnama Forwarded to SDM",
            stagesTimeline: [
                { stage: 1, label: "Disaster SOS & Damage Photo Logged", date: "2026-08-14 06:30 AM", notes: "Citizen uploaded live damage photos with GPS stamp.", done: true },
                { stage: 2, label: "Gram Pradhan Spot Inspection & Emergency Aid", date: "2026-08-14 09:15 AM", notes: "Gram Pradhan reached spot; distributed dry ration, tarpaulin and clean water.", done: true },
                { stage: 3, label: "Lekhpal/Pradhan Panchnama to Tehsil", date: "2026-08-15 11:00 AM", notes: "Joint damage survey completed. Forwarded to SDM for SDRF grant.", done: true },
                { stage: 4, label: "District Disaster Fund Approval", date: "Pending", notes: "Under review at DDMA.", done: false },
                { stage: 5, label: "Ex-Gratia Disbursed to Bank Account", date: "Pending", notes: "Awaiting DBT transfer of ₹1,20,000.", done: false }
            ],
            pradhanReliefNotes: "Inspected at 8:30 AM. Immediate 20kg food kit, 2 tarpaulins delivered from Panchayat emergency fund. Lekhpal surveyed for ₹1.20L SDRF grant."
        },
        {
            ticketId: "NDR-2026-UK-88210",
            citizenName: "Mahesh Singh Negi",
            mobile: "9412987654",
            aadhaarLast4: "3419",
            village: "Kalyanpur Gram Panchayat (Upper Ridge, Ward 2)",
            wardNo: "Ward 02",
            latitude: 28.9168000,
            longitude: 79.9572000,
            geoAccuracy: "4.1 meters",
            geoStampTime: "2026-08-13 16:00:00",
            landmark: "East Terrace Fields",
            disasterType: "hailstorm_crop",
            disasterTypeName: "Hailstorm & Massive Crop Destruction",
            damageEstimate: "₹95,000 (3 Hectare Paddy & Vegetable crop 90% lost)",
            reliefNeeded: "PM Fasal Bima Crop Loss Survey",
            urgency: "HIGH",
            photoUrl: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
            photoBefore: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
            photoAfter: null,
            photoCaption: "Hailstorm shattered standing paddy crop in Ward 2 fields.",
            description: "Severe hailstorm and cloudburst in Upper Ridge damaged 3 acres of ready paddy crop. Stems flattened in water. Requesting PM Fasal Bima inspection and state disaster compensation.",
            dateSubmitted: "2026-08-13",
            currentStage: 4,
            status: "Approved for Crop Compensation",
            stagesTimeline: [
                { stage: 1, label: "Disaster SOS & Damage Photo Logged", date: "2026-08-13 04:00 PM", notes: "Application filed with geo-tagged crop field pictures.", done: true },
                { stage: 2, label: "Gram Pradhan Inspection", date: "2026-08-13 06:30 PM", notes: "Pradhan verified total crop loss across 12 farmers.", done: true },
                { stage: 3, label: "Agriculture Dept Joint Assessment", date: "2026-08-14 02:00 PM", notes: "Agriculture Officer certified >75% crop destruction under PMFBY.", done: true },
                { stage: 4, label: "Insurance Claim Sanctioned", date: "2026-08-15 01:30 PM", notes: "Claim of ₹68,000 cleared by insurance nodal officer.", done: true },
                { stage: 5, label: "Ex-Gratia Disbursed to Bank Account", date: "Pending", notes: "Bank credit expected within 48 hours.", done: false }
            ],
            pradhanReliefNotes: "Included in cluster hailstorm relief package. Forwarded to District Agriculture Officer."
        }
    ],

    // 4. Grievance Categories
    grievanceCategories: [
        { id: "disaster_compensation", labelEn: "Natural Disaster Relief / Compensation Not Received", labelHi: "प्राकृतिक आपदा राहत / मुआवजा न मिलना या रुकावट" },
        { id: "scheme_delay", labelEn: "Sanctioned Scheme Benefit Not Received / Delayed", labelHi: "स्वीकृत योजना लाभ प्राप्त न होना / विलंब" },
        { id: "pension_issue", labelEn: "Old Age / Widow / Disability Pension Stopped or Delayed", labelHi: "वृद्धावस्था / विधवा / दिव्यांग पेंशन में रुकावट या देरी" },
        { id: "pds_ration", labelEn: "PDS / Ration Card & Grain Distribution Irregularity", labelHi: "राशन कार्ड / खाद्यान्न वितरण में समस्या या अनियमितता" },
        { id: "housing_installment", labelEn: "PM Awas Yojana Installment Delay or Geo-tagging Issue", labelHi: "पीएम आवास योजना किस्त में देरी / जियो-टैगिंग समस्या" },
        { id: "infra_water", labelEn: "Village Road, Streetlight, or Jal Jeevan Drinking Water", labelHi: "ग्रामीण सड़क, स्ट्रीट लाइट अथवा पेयजल आपूर्ति समस्या" },
        { id: "document_delay", labelEn: "Pending Income / Caste / Domicile Certificate at Tehsil", labelHi: "तहसील स्तर पर आय / जाति / निवास प्रमाण पत्र में देरी" },
        { id: "other", labelEn: "Other Panchayat & Civic Grievances", labelHi: "अन्य ग्राम पंचायत एवं जनसमस्याएं" }
    ],

    // 5. Sample Active Grievance Tickets
    sampleGrievances: [
        {
            ticketId: "EPR-2026-UK-84920",
            citizenName: "Ramesh Chandra",
            mobile: "9876543210",
            aadhaarLast4: "4589",
            village: "Kalyanpur Gram Panchayat",
            block: "Vikas Khand 2",
            district: "Udham Singh Nagar",
            category: "pension_issue",
            categoryName: "Old Age Pension Stopped or Delayed",
            schemeRef: "Indira Gandhi National Old Age Pension Scheme",
            description: "Old age pension for Ramesh Chandra (Age 64) has not been credited into Bank of Baroda account for the last 4 months. Verification done with passbook.",
            dateSubmitted: "2026-08-01",
            currentStage: 3,
            status: "Discussed in Gram Sabha",
            stagesTimeline: [
                { stage: 1, label: "Grievance Lodged", date: "2026-08-01 10:30 AM", notes: "Citizen submitted complaint via E-Pradhan Seva portal.", done: true },
                { stage: 2, label: "Under Gram Pradhan Review", date: "2026-08-03 04:15 PM", notes: "Pradhan verified Aadhaar-Bank link status. Added to upcoming Gram Sabha agenda.", done: true },
                { stage: 3, label: "Discussed in Gram Sabha", date: "2026-08-10 11:00 AM", notes: "Gram Sabha resolution passed. Forwarded to Block Social Welfare Office for DBT mandate reset.", done: true },
                { stage: 4, label: "Department Escalation & Rectification", date: "2026-08-12 02:20 PM", notes: "File forwarded to Assistant Social Welfare Officer with Pradhan recommendation seal.", done: false },
                { stage: 5, label: "Benefit Disbursed & Resolved", date: "Pending", notes: "Pending DBT release confirmation.", done: false }
            ],
            gramSabhaNotes: "Verified in Gram Sabha on 10 Aug 2026. Beneficiary bank account branch merged; IFSC update pending. Action taken by Pradhan desk."
        },
        {
            ticketId: "EPR-2026-UK-79114",
            citizenName: "Sunita Devi",
            mobile: "9823114455",
            aadhaarLast4: "8120",
            village: "Kalyanpur Gram Panchayat",
            block: "Vikas Khand 2",
            district: "Udham Singh Nagar",
            category: "housing_installment",
            categoryName: "PM Awas Yojana Installment Delay",
            schemeRef: "Pradhan Mantri Awas Yojana (Gramin)",
            description: "2nd Installment of ₹45,000 for roof slab completion is pending for 45 days after geo-tag inspection.",
            dateSubmitted: "2026-07-20",
            currentStage: 5,
            status: "Resolved",
            stagesTimeline: [
                { stage: 1, label: "Grievance Lodged", date: "2026-07-20 11:00 AM", notes: "Complaint registered online with geo-tagged construction photos.", done: true },
                { stage: 2, label: "Under Gram Pradhan Review", date: "2026-07-22 03:00 PM", notes: "Physical site inspection confirmed by Gram Pradhan.", done: true },
                { stage: 3, label: "Discussed in Gram Sabha", date: "2026-07-25 10:30 AM", notes: "Included in Panchayat development list.", done: true },
                { stage: 4, label: "Department Action Taken", date: "2026-07-28 04:00 PM", notes: "Block Programme Officer re-uploaded geo-tag portal approval.", done: true },
                { stage: 5, label: "Benefit Disbursed & Resolved", date: "2026-08-04 01:15 PM", notes: "₹45,000 FTO generated and successfully credited into beneficiary account.", done: true }
            ],
            gramSabhaNotes: "Case closed. Beneficiary received full second installment on 04 Aug 2026."
        }
    ],

    // 6. Village Development Works & Budget Transparency Records
    developmentWorks: [
        {
            workCode: "DEV-2026-RD-01",
            titleEn: "CC Road & Interlocking Pavement Construction (Ward 3 to Main Market)",
            titleHi: "सीसी रोड एवं इंटरलॉकिंग निर्माण (वार्ड 3 से मुख्य बाजार मार्ग)",
            locationEn: "Ward 03, Purani Basti to Bazaar Road",
            locationHi: "वार्ड 03, पुरानी बस्ती से बाजार मार्ग",
            category: "road",
            descriptionEn: "Construction of 450 meters concrete road with storm-water drainage on both sides to prevent monsoon waterlogging.",
            descriptionHi: "वर्षा के जलभराव से मुक्ति हेतु 450 मीटर पक्की सीसी रोड तथा दोनों ओर पक्की नाली का निर्माण।",
            estimatedCost: 480000,
            approvedCost: 480000,
            spentCost: 320000,
            remainingCost: 160000,
            startDate: "2026-05-10",
            expectedCompletionDate: "2026-08-30",
            status: "ongoing",
            contractorAgency: "M/s Shivalik Infrastructure & GP Nirman Samiti",
            fundingScheme: "15th Finance Commission Untied Grant",
            photoBefore: "https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=800&q=80",
            photoProgress: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80",
            photoAfter: "https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?auto=format&fit=crop&w=800&q=80"
        },
        {
            workCode: "DEV-2026-WT-02",
            titleEn: "Jal Jeevan Mission Solar Tube Well & Clean Drinking Water Pipeline",
            titleHi: "जल जीवन मिशन सोलर ट्यूबवेल एवं स्वच्छ पेयजल पाइपलाइन अधिष्ठापन",
            locationEn: "Ward 06, Harizan Basti & Primary School Area",
            locationHi: "वार्ड 06, हरिजन बस्ती एवं प्राथमिक विद्यालय परिसर",
            category: "water",
            descriptionEn: "Installation of 5HP Solar Powered Submersible Tube Well with 10,000L Overhead Storage Tank providing tap water to 85 households.",
            descriptionHi: "85 ग्रामीण परिवारों को शुद्ध पेयजल आपूर्ति हेतु 5 हॉर्सपावर सोलर ट्यूबवेल एवं 10,000 लीटर ओवरहेड टैंक।",
            estimatedCost: 550000,
            approvedCost: 550000,
            spentCost: 550000,
            remainingCost: 0,
            startDate: "2026-02-15",
            expectedCompletionDate: "2026-06-20",
            status: "completed",
            contractorAgency: "Uttarakhand Jal Sansthan & GP Water Committee",
            fundingScheme: "Jal Jeevan Mission & State Panchayat Fund",
            photoBefore: "https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=800&q=80",
            photoProgress: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80",
            photoAfter: "https://images.unsplash.com/photo-1574482620826-40685ca5ebd2?auto=format&fit=crop&w=800&q=80"
        },
        {
            workCode: "DEV-2026-SL-03",
            titleEn: "Installation of 40 High-Mast LED Solar Street Lights in Village Chowks",
            titleHi: "ग्राम के प्रमुख चौराहों व गलियों में 40 हाई-मास्ट सोलर स्ट्रीट लाइट स्थापना",
            locationEn: "All 7 Wards across Kalyanpur GP",
            locationHi: "कल्याणपुर ग्राम पंचायत के सभी 7 वार्ड",
            category: "solar_light",
            descriptionEn: "Deployment of dusk-to-dawn automatic 24W Solar LED lighting systems to enhance night safety and rural security.",
            descriptionHi: "रात्रि सुरक्षा एवं रोशनी हेतु गांव के मुख्य तिराहों, संपर्क मार्गों व बस्तियों में 40 स्वचालित सोलर स्ट्रीट लाइट।",
            estimatedCost: 240000,
            approvedCost: 240000,
            spentCost: 180000,
            remainingCost: 60000,
            startDate: "2026-07-01",
            expectedCompletionDate: "2026-09-15",
            status: "ongoing",
            contractorAgency: "State Renewable Energy Agency (UREDA)",
            fundingScheme: "Panchayat Own Source Revenue (OSR) & Gram Nidhi",
            photoBefore: "https://images.unsplash.com/photo-1508873696983-2df5293cb32b?auto=format&fit=crop&w=800&q=80",
            photoProgress: "https://images.unsplash.com/photo-1508873696983-2df5293cb32b?auto=format&fit=crop&w=800&q=80",
            photoAfter: null
        },
        {
            workCode: "DEV-2026-PB-04",
            titleEn: "Modern Digital Panchayat Seva Kendra & Community Hall Renovation",
            titleHi: "आधुनिक डिजिटल पंचायत सेवा केंद्र एवं बारात घर नवीनीकरण",
            locationEn: "Panchayat Bhavan Campus, Kalyanpur",
            locationHi: "पंचायत भवन परिसर, कल्याणपुर",
            category: "school_panchayat",
            descriptionEn: "Construction of high-speed Wi-Fi CSC citizen facilitation room, solar inverter backup, and rainwater harvesting unit.",
            descriptionHi: "हाई-स्पीड इंटरनेट युक्त सीएससी सुविधा केंद्र, 3KVA सोलर इनवर्टर तथा वर्षा जल संचयन टैंक निर्माण।",
            estimatedCost: 380000,
            approvedCost: 380000,
            spentCost: 95000,
            remainingCost: 285000,
            startDate: "2026-08-01",
            expectedCompletionDate: "2026-11-30",
            status: "planned",
            contractorAgency: "Kalyanpur Gram Nirman Samiti",
            fundingScheme: "Rashtriya Gram Swaraj Abhiyan (RGSA)",
            photoBefore: null,
            photoProgress: null,
            photoAfter: null
        }
    ],

    // 7. Gram Sabha Meetings Schedule & Minutes
    gramSabhaMeetings: [
        {
            meetingCode: "GS-2026-M-04",
            titleEn: "Monsoon Disaster Preparedness & SDRF Compensation Review Gram Sabha",
            titleHi: "मानसून आपदा प्रबंधन, राहत सहायता एवं विकास योजना खुली बैठक",
            meetingDate: "2026-08-28",
            meetingTime: "10:30 AM",
            venueEn: "Panchayat Bhavan Hall & Open Compound, Kalyanpur",
            venueHi: "पंचायत भवन सभागार एवं प्रांगण, कल्याणपुर",
            agendaEn: "1. Review of flash flood & hailstorm damage applications. 2. Finalization of list for SDRF House Reconstruction Grant. 3. Repair of broken canal embankments. 4. Verification of pending Social Welfare Pensions.",
            agendaHi: "1. बाढ़ एवं ओलावृष्टि क्षति दावों की समीक्षा। 2. एसडीआरएफ आवास पुनर्निर्माण अनुदान सूची का अनुमोदन। 3. क्षतिग्रस्त नहर बंधे की मरम्मत। 4. रुकी हुई वृद्धावस्था/विधवा पेंशन का भौतिक सत्यापन।",
            status: "upcoming",
            attendanceCount: 0,
            approvedProposals: [
                "SDRF Disaster Compensation Priority Clearance",
                "PMAY-G Supplementary List Approval",
                "Cleaning of Village Drainage Channels"
            ]
        },
        {
            meetingCode: "GS-2026-M-03",
            titleEn: "Annual Panchayat Development Plan (GPDP) & Budget Approval Gram Sabha",
            titleHi: "वार्षिक ग्राम पंचायत विकास योजना (GPDP) एवं बजट अनुमोदन ग्राम सभा",
            meetingDate: "2026-07-15",
            meetingTime: "11:00 AM",
            venueEn: "Panchayat Bhavan Hall",
            venueHi: "पंचायत भवन सभागार, कल्याणपुर",
            agendaEn: "Approval of ₹16.50 Lakh annual development budget under 15th Finance Commission, Jal Jeevan Mission and MGNREGA work allocations.",
            agendaHi: "15वें वित्त आयोग, जल जीवन मिशन एवं मनरेगा कार्य योजना के तहत ₹16.50 लाख के विकास कार्यों का सर्वसम्मति से अनुमोदन।",
            status: "completed",
            attendanceCount: 142,
            decisionsSummaryEn: "Approved 4 CC Roads, 40 Solar Lights, and 3 Water Conservation Ponds with unanimous majority.",
            decisionsSummaryHi: "4 सीसी मार्ग, 40 सोलर लाइट एवं 3 अमृत सरोवर निर्माण प्रस्ताव पूर्ण बहुमत से पारित किए गए।",
            approvedProposals: [
                "CC Road Ward 3",
                "Solar Light Installation",
                "Amrit Sarovar Pond Restoration"
            ]
        }
    ],

    // 8. Gram Sabha Announcements & Noticeboard
    notices: [
        {
            id: "notice-disaster-alert",
            titleEn: "🚨 Heavy Rain & Flash Flood Alert: Panchayat Disaster Relief Shelter Active",
            titleHi: "🚨 भारी बारिश व बाढ़ चेतावनी: पंचायत आपातकालीन आपदा राहत केंद्र सक्रिय",
            date: "2026-08-15 to 2026-08-25",
            time: "24x7 Emergency Help",
            venueEn: "Panchayat Bhavan Hall & Primary School, Kalyanpur",
            venueHi: "पंचायत भवन एवं प्राथमिक विद्यालय, कल्याणपुर",
            agendaEn: "In case of waterlogging or wall collapse, upload photo on E-Pradhan Seva portal for immediate food kits, tarpaulins, and SDRF compensation survey.",
            agendaHi: "मकान या फसल क्षति की स्थिति में ई-प्रधान सेवा पर तुरंत फोटो अपलोड कर आवेदन भेजें। आपातकालीन राशन व राहत सामग्री उपलब्ध है।",
            category: "Disaster Alert",
            isUrgent: true
        },
        {
            id: "notice-1",
            titleEn: "Special Gram Sabha Meeting for Welfare Schemes & Disaster Relief Verification",
            titleHi: "कल्याणकारी योजनाओं एवं आपदा क्षति सत्यापन हेतु विशेष ग्राम सभा बैठक",
            date: "2026-08-28",
            time: "10:30 AM",
            venueEn: "Panchayat Bhavan Hall, Kalyanpur",
            venueHi: "पंचायत भवन सभागार, कल्याणपुर",
            agendaEn: "Public review of disaster damage claims, pending pension cases, PM Awas list, and Jal Jeevan repair work.",
            agendaHi: "आपदा क्षति दावों की समीक्षा, लंबित पेंशन मामलों की जांच एवं विकास कार्यों पर खुली चर्चा।",
            category: "Gram Sabha",
            isUrgent: true
        },
        {
            id: "notice-2",
            titleEn: "Free Ayushman Golden Card & Health Checkup Camp",
            titleHi: "मुफ्त आयुष्मान गोल्डन कार्ड एवं स्वास्थ्य जांच शिविर",
            date: "2026-08-30",
            time: "09:30 AM to 04:00 PM",
            venueEn: "Sub-Health Center (PHC), Kalyanpur",
            venueHi: "उप-स्वास्थ्य केंद्र, कल्याणपुर",
            agendaEn: "Bring Aadhaar Card and Ration Card to generate cashless Ayushman card covering up to ₹5 Lakh hospitalization for family members.",
            agendaHi: "आधार कार्ड व राशन कार्ड साथ लाएं और परिवार के सभी सदस्यों का ₹5 लाख तक का निशुल्क स्वास्थ्य कार्ड बनवाएं।",
            category: "Health Camp",
            isUrgent: false
        }
    ],

    // 9. Document Assistance Service Types
    documentServices: [
        { id: "income_cert", nameEn: "Income Certificate (आय प्रमाण पत्र)", deptEn: "Revenue Dept / Tehsil", timelineEn: "7-10 Days", feeEn: "₹15 (Govt Fee)" },
        { id: "caste_cert", nameEn: "Caste Certificate (जाति प्रमाण पत्र)", deptEn: "Revenue Dept / Tehsil", timelineEn: "10-15 Days", feeEn: "₹15 (Govt Fee)" },
        { id: "domicile_cert", nameEn: "Domicile / Residence Certificate (निवास प्रमाण पत्र)", deptEn: "Revenue Dept / Tehsil", timelineEn: "7-10 Days", feeEn: "₹15 (Govt Fee)" },
        { id: "disaster_damage_cert", nameEn: "Disaster Damage Assessment Certificate (आपदा क्षति प्रमाण पत्र)", deptEn: "Gram Panchayat & Tehsil", timelineEn: "24-48 Hours", feeEn: "Free of Cost" },
        { id: "birth_death_cert", nameEn: "Birth / Death Registration & Certificate (जन्म/मृत्यु प्रमाण पत्र)", deptEn: "Gram Panchayat Registrar", timelineEn: "3-5 Days", feeEn: "Free of Cost" },
        { id: "pension_application", nameEn: "New Old Age / Widow Pension Application (नई पेंशन आवेदन)", deptEn: "Social Welfare Dept", timelineEn: "15-20 Days", feeEn: "Free of Cost" }
    ],

    // 10. Sample Document Requests
    documentRequests: [
        {
            refId: "DOC-2026-UK-10924",
            citizenName: "Ramesh Chandra",
            mobile: "9876543210",
            aadhaarLast4: "4589",
            serviceType: "income_cert",
            serviceName: "Income Certificate (आय प्रमाण पत्र)",
            dateSubmitted: "2026-08-10",
            status: "Verified by Pradhan",
            trackingNotes: "Gram Pradhan verification completed. File submitted to Tehsil for digital signature."
        },
        {
            refId: "DOC-2026-UK-10882",
            citizenName: "Sunita Devi",
            mobile: "9823114455",
            aadhaarLast4: "8120",
            serviceType: "pension_application",
            serviceName: "Widow Pension Facilitation",
            dateSubmitted: "2026-08-05",
            status: "Forwarded to Tehsil",
            trackingNotes: "Death certificate and BPL linkage verified by Panchayat Secretary."
        }
    ],

    // 11. Public Panchayat Documents Repository
    panchayatDocuments: [
        {
            titleEn: "Gram Sabha Resolution Minutes (GPDP Annual Plan 2026-27)",
            titleHi: "ग्राम सभा कार्यवाही रजिस्टर प्रतिलिपि (वार्षिक योजना 2026-27)",
            category: "Gram Sabha Resolution",
            fileName: "Gram_Sabha_Resolution_2026_27.pdf",
            fileUrl: "#",
            fileSize: "480 KB",
            publishDate: "2026-07-16"
        },
        {
            titleEn: "Disaster Relief SDRF Damage Claim & Inspection Form",
            titleHi: "प्राकृतिक आपदा राहत क्षति मुआवजा दावा आवेदन पत्र",
            category: "Disaster Forms",
            fileName: "SDRF_Disaster_Claim_Form.pdf",
            fileUrl: "#",
            fileSize: "320 KB",
            publishDate: "2026-08-01"
        },
        {
            titleEn: "PMAY-Gramin Verified Beneficiary Priority List 2026",
            titleHi: "प्रधानमंत्री आवास योजना (ग्रामीण) सत्यापित लाभार्थी सूची 2026",
            category: "Housing List",
            fileName: "PMAYG_Beneficiary_List_Kalyanpur.pdf",
            fileUrl: "#",
            fileSize: "610 KB",
            publishDate: "2026-06-30"
        },
        {
            titleEn: "Gram Panchayat Development Works & Budget Audit Summary",
            titleHi: "ग्राम पंचायत विकास कार्य व्यय एवं वित्तीय ऑडिट सारांश विवरण",
            category: "Budget Audit",
            fileName: "Panchayat_Budget_Audit_2026.pdf",
            fileUrl: "#",
            fileSize: "390 KB",
            publishDate: "2026-07-20"
        }
    ],

    // 12. Registered Citizen Database (Seed Accounts for Authentication)
    registeredUsers: [
        {
            id: "CIT-1001",
            name: "Ramesh Chandra",
            nameHi: "रमेश चंद्र",
            mobile: "9876543210",
            aadhaarLast4: "4589",
            village: "Kalyanpur Gram Panchayat",
            villageHi: "कल्याणपुर ग्राम पंचायत",
            wardNo: "Ward 04, Purani Basti",
            wardNoHi: "वार्ड 04, पुरानी बस्ती",
            gender: "male",
            age: 64,
            occupation: "retired",
            income: "below_1lakh",
            category: "general",
            landholding: "no",
            role: "citizen",
            registeredAt: "2026-06-15"
        },
        {
            id: "CIT-1002",
            name: "Sunita Devi",
            nameHi: "सुनीता देवी",
            mobile: "9823114455",
            aadhaarLast4: "8120",
            village: "Kalyanpur Gram Panchayat",
            villageHi: "कल्याणपुर ग्राम पंचायत",
            wardNo: "Ward 02, Naya Tola",
            wardNoHi: "वार्ड 02, नया टोला",
            gender: "female",
            age: 38,
            occupation: "homemaker",
            income: "below_1lakh",
            category: "obc",
            landholding: "no",
            role: "citizen",
            registeredAt: "2026-07-02"
        },
        {
            id: "CIT-1003",
            name: "Gopal Ram",
            nameHi: "गोपाल राम",
            mobile: "9756123456",
            aadhaarLast4: "6712",
            village: "Kalyanpur Gram Panchayat",
            villageHi: "कल्याणपुर ग्राम पंचायत",
            wardNo: "Ward 07, Krishi Vihar",
            wardNoHi: "वार्ड 07, कृषि विहार",
            gender: "male",
            age: 48,
            occupation: "farmer",
            income: "1lakh_2.5lakh",
            category: "sc",
            landholding: "yes",
            role: "citizen",
            registeredAt: "2026-07-20"
        }
    ],

    // 13. Panchayat Profile & Village Information
    panchayatProfile: {
        nameEn: "Kalyanpur Gram Panchayat",
        nameHi: "कल्याणपुर ग्राम पंचायत",
        blockEn: "Vikas Khand 2",
        districtEn: "Udham Singh Nagar",
        stateEn: "Uttarakhand",
        lgdCode: "058291",
        totalPopulation: "4,850",
        totalHouseholds: "860",
        totalWards: 7,
        representatives: [
            { roleEn: "Gram Pradhan", roleHi: "ग्राम प्रधान", name: "Shri Virendra Singh", contact: "98765-00001", term: "2021 - 2026" },
            { roleEn: "Panchayat Secretary (Sachiv)", roleHi: "पंचायत सचिव", name: "Shri Madan Mohan", contact: "98765-00002", term: "Govt Official" },
            { roleEn: "Revenue Lekhpal / Patwari", roleHi: "राजस्व लेखपाल", name: "Shri R.K. Sharma", contact: "98765-00003", term: "Tehsil Desk" },
            { roleEn: "Up-Pradhan", roleHi: "उप-प्रधान", name: "Smt. Kamala Devi", contact: "98765-00004", term: "2021 - 2026" }
        ],
        officeHoursEn: "Monday to Saturday: 10:00 AM - 05:00 PM (Emergency Desk 24x7)",
        officeHoursHi: "सोमवार से शनिवार: प्रातः 10:00 से सायं 05:00 (आपदा राहत केंद्र 24x7 सक्रिय)"
    },

    // 14. Village Key Metrics Summary
    stats: {
        totalPopulationServed: "4,850",
        totalSchemesTracked: "42",
        disasterReliefCases: "18",
        emergencyFundsDisbursed: "₹8.40 Lakh",
        grievancesResolved: "124",
        resolutionRate: "94.2%",
        pensionBeneficiaries: "340",
        developmentBudgetTotal: "₹16.50 Lakh",
        developmentBudgetSpent: "₹11.45 Lakh"
    }
};

// Export to window for vanilla JS access
if (typeof window !== "undefined") {
    window.APP_DATA = APP_DATA;
}
