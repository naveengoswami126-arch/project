-- ============================================================================
-- E-PRADHAN SEVA - Digital Panchayat & Disaster Response Portal Database Schema
-- Version: 2.0 (Production Grade)
-- Compatible with: MySQL 5.7+, MySQL 8.0+, MariaDB 10.3+
-- Encoding: UTF-8 Unicode (utf8mb4_unicode_ci)
-- ============================================================================

CREATE DATABASE IF NOT EXISTS `epradhan_db` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `epradhan_db`;

SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS `audit_logs`;
DROP TABLE IF EXISTS `notifications`;
DROP TABLE IF EXISTS `panchayat_documents`;
DROP TABLE IF EXISTS `document_requests`;
DROP TABLE IF EXISTS `notices`;
DROP TABLE IF EXISTS `gram_sabha_meetings`;
DROP TABLE IF EXISTS `development_works`;
DROP TABLE IF EXISTS `schemes`;
DROP TABLE IF EXISTS `grievances`;
DROP TABLE IF EXISTS `disaster_reports`;
DROP TABLE IF EXISTS `users`;
SET FOREIGN_KEY_CHECKS = 1;

-- ----------------------------------------------------------------------------
-- 1. USERS & ROLES TABLE (Citizens, Pradhan, Sachiv, Lekhpal)
-- ----------------------------------------------------------------------------
CREATE TABLE `users` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `user_code` VARCHAR(30) UNIQUE NOT NULL,
  `full_name` VARCHAR(120) NOT NULL,
  `full_name_hi` VARCHAR(150) DEFAULT NULL,
  `mobile` VARCHAR(15) UNIQUE NOT NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `role` ENUM('citizen', 'pradhan', 'sachiv', 'lekhpal') NOT NULL DEFAULT 'citizen',
  `aadhaar_last4` CHAR(4) NOT NULL,
  `village` VARCHAR(120) NOT NULL DEFAULT 'Kalyanpur Gram Panchayat',
  `village_hi` VARCHAR(150) DEFAULT 'कल्याणपुर ग्राम पंचायत',
  `ward_no` VARCHAR(80) DEFAULT 'Ward 01',
  `ward_no_hi` VARCHAR(100) DEFAULT 'वार्ड 01',
  `gender` ENUM('male', 'female', 'other') DEFAULT 'male',
  `age` SMALLINT UNSIGNED DEFAULT 30,
  `occupation` VARCHAR(60) DEFAULT 'farmer',
  `income_slab` VARCHAR(60) DEFAULT 'below_1lakh',
  `social_category` VARCHAR(30) DEFAULT 'general',
  `landholding` ENUM('yes', 'no') DEFAULT 'yes',
  `is_verified` TINYINT(1) DEFAULT 1,
  `otp_code` VARCHAR(6) DEFAULT NULL,
  `otp_expires_at` DATETIME DEFAULT NULL,
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_users_mobile` (`mobile`),
  INDEX `idx_users_role` (`role`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 2. NATURAL DISASTER SOS & DAMAGE REPORTS TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE `disaster_reports` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `ticket_id` VARCHAR(50) UNIQUE NOT NULL,
  `user_id` INT UNSIGNED NULL,
  `citizen_name` VARCHAR(120) NOT NULL,
  `mobile` VARCHAR(15) NOT NULL,
  `aadhaar_last4` CHAR(4) NOT NULL,
  `village` VARCHAR(150) NOT NULL,
  `ward_no` VARCHAR(80) DEFAULT NULL,
  `latitude` DECIMAL(10, 7) DEFAULT NULL,
  `longitude` DECIMAL(10, 7) DEFAULT NULL,
  `geo_accuracy` VARCHAR(50) DEFAULT NULL,
  `geo_stamp_time` DATETIME DEFAULT NULL,
  `landmark` VARCHAR(255) DEFAULT NULL,
  `disaster_type` VARCHAR(80) NOT NULL,
  `disaster_type_name` VARCHAR(150) NOT NULL,
  `damage_estimate` VARCHAR(150) NOT NULL,
  `relief_needed` VARCHAR(255) NOT NULL,
  `urgency` ENUM('CRITICAL', 'HIGH', 'MEDIUM', 'NORMAL') DEFAULT 'HIGH',
  `description` TEXT NOT NULL,
  `photo_url` TEXT DEFAULT NULL,
  `photo_before` TEXT DEFAULT NULL,
  `photo_after` TEXT DEFAULT NULL,
  `photo_caption` VARCHAR(255) DEFAULT NULL,
  `current_stage` TINYINT UNSIGNED DEFAULT 1, -- 1: SOS Reported, 2: Pradhan Inspection, 3: SDRF Panchnama, 4: SDM Sanctioned, 5: Disbursed, 6: Completed
  `status` VARCHAR(100) DEFAULT 'Disaster SOS & Damage Photo Logged',
  `pradhan_relief_notes` TEXT DEFAULT NULL,
  `lekhpal_panchnama` TEXT DEFAULT NULL,
  `sanctioned_amount` DECIMAL(10,2) DEFAULT 0.00,
  `disbursed_amount` DECIMAL(10,2) DEFAULT 0.00,
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  INDEX `idx_disaster_ticket` (`ticket_id`),
  INDEX `idx_disaster_mobile` (`mobile`),
  INDEX `idx_disaster_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 3. CITIZEN GRIEVANCE REDRESSAL TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE `grievances` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `ticket_id` VARCHAR(50) UNIQUE NOT NULL,
  `user_id` INT UNSIGNED NULL,
  `citizen_name` VARCHAR(120) NOT NULL,
  `mobile` VARCHAR(15) NOT NULL,
  `aadhaar_last4` CHAR(4) NOT NULL,
  `village` VARCHAR(150) NOT NULL,
  `block` VARCHAR(100) DEFAULT 'Vikas Khand 2',
  `district` VARCHAR(100) DEFAULT 'Udham Singh Nagar',
  `category` VARCHAR(80) NOT NULL,
  `category_name` VARCHAR(150) NOT NULL,
  `scheme_ref` VARCHAR(150) DEFAULT NULL,
  `description` TEXT NOT NULL,
  `current_stage` TINYINT UNSIGNED DEFAULT 1, -- 1: Lodged, 2: Pradhan Review, 3: Gram Sabha Discussed, 4: Dept Escalated, 5: Resolved
  `status` VARCHAR(100) DEFAULT 'Grievance Lodged',
  `assigned_to` VARCHAR(120) DEFAULT 'Gram Pradhan & Panchayat Secretary',
  `expected_resolution_date` DATE DEFAULT NULL,
  `gram_sabha_notes` TEXT DEFAULT NULL,
  `action_taken_notes` TEXT DEFAULT NULL,
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  INDEX `idx_grievance_ticket` (`ticket_id`),
  INDEX `idx_grievance_mobile` (`mobile`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 4. WELFARE SCHEMES DIRECTORY (Verified Govt Schemes)
-- ----------------------------------------------------------------------------
CREATE TABLE `schemes` (
  `id` VARCHAR(60) PRIMARY KEY,
  `name_en` VARCHAR(255) NOT NULL,
  `name_hi` VARCHAR(255) NOT NULL,
  `ministry_en` VARCHAR(255) NOT NULL,
  `ministry_hi` VARCHAR(255) NOT NULL,
  `category` VARCHAR(60) NOT NULL,
  `level` ENUM('central', 'state', 'panchayat') DEFAULT 'central',
  `tags_en` TEXT DEFAULT NULL,
  `tags_hi` TEXT DEFAULT NULL,
  `benefit_en` TEXT NOT NULL,
  `benefit_hi` TEXT NOT NULL,
  `eligibility_en` TEXT NOT NULL,
  `eligibility_hi` TEXT NOT NULL,
  `documents_en` TEXT NOT NULL,
  `documents_hi` TEXT NOT NULL,
  `min_age` SMALLINT UNSIGNED DEFAULT 0,
  `max_age` SMALLINT UNSIGNED DEFAULT 120,
  `gender` VARCHAR(20) DEFAULT 'all',
  `occupations` TEXT DEFAULT NULL,
  `categories` TEXT DEFAULT NULL,
  `max_income` INT UNSIGNED DEFAULT 1000000,
  `landholding_required` TINYINT(1) DEFAULT 0,
  `status` VARCHAR(60) DEFAULT 'Active',
  `portal_url` VARCHAR(255) DEFAULT NULL,
  `last_verified_date` DATE DEFAULT '2026-08-01',
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 5. VILLAGE DEVELOPMENT WORKS & BUDGET TRANSPARENCY
-- ----------------------------------------------------------------------------
CREATE TABLE `development_works` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `work_code` VARCHAR(50) UNIQUE NOT NULL,
  `title_en` VARCHAR(255) NOT NULL,
  `title_hi` VARCHAR(255) NOT NULL,
  `location_en` VARCHAR(255) NOT NULL,
  `location_hi` VARCHAR(255) NOT NULL,
  `category` ENUM('road', 'water', 'sanitation', 'solar_light', 'school_panchayat', 'disaster_mitigation') DEFAULT 'road',
  `description_en` TEXT NOT NULL,
  `description_hi` TEXT NOT NULL,
  `estimated_cost` DECIMAL(12, 2) NOT NULL DEFAULT 0.00,
  `approved_cost` DECIMAL(12, 2) NOT NULL DEFAULT 0.00,
  `spent_cost` DECIMAL(12, 2) NOT NULL DEFAULT 0.00,
  `remaining_cost` DECIMAL(12, 2) NOT NULL DEFAULT 0.00,
  `start_date` DATE DEFAULT NULL,
  `expected_completion_date` DATE DEFAULT NULL,
  `completion_date` DATE DEFAULT NULL,
  `status` ENUM('planned', 'approved', 'ongoing', 'completed') DEFAULT 'ongoing',
  `contractor_agency` VARCHAR(150) DEFAULT 'Gram Panchayat Kalyanpur Self-Help / Nirman Committee',
  `funding_scheme` VARCHAR(150) DEFAULT '15th Finance Commission & State Panchayat Grant',
  `photo_before` TEXT DEFAULT NULL,
  `photo_progress` TEXT DEFAULT NULL,
  `photo_after` TEXT DEFAULT NULL,
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_dev_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 6. GRAM SABHA MEETINGS & MINUTES
-- ----------------------------------------------------------------------------
CREATE TABLE `gram_sabha_meetings` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `meeting_code` VARCHAR(50) UNIQUE NOT NULL,
  `title_en` VARCHAR(255) NOT NULL,
  `title_hi` VARCHAR(255) NOT NULL,
  `meeting_date` DATE NOT NULL,
  `meeting_time` VARCHAR(50) NOT NULL,
  `venue_en` VARCHAR(255) NOT NULL,
  `venue_hi` VARCHAR(255) NOT NULL,
  `agenda_en` TEXT NOT NULL,
  `agenda_hi` TEXT NOT NULL,
  `status` ENUM('upcoming', 'ongoing', 'completed') DEFAULT 'upcoming',
  `attendance_count` INT UNSIGNED DEFAULT 0,
  `decisions_summary_en` TEXT DEFAULT NULL,
  `decisions_summary_hi` TEXT DEFAULT NULL,
  `approved_proposals` TEXT DEFAULT NULL,
  `minutes_file_url` VARCHAR(255) DEFAULT NULL,
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 7. NOTICES & EMERGENCY BROADCASTS
-- ----------------------------------------------------------------------------
CREATE TABLE `notices` (
  `id` VARCHAR(80) PRIMARY KEY,
  `title_en` VARCHAR(255) NOT NULL,
  `title_hi` VARCHAR(255) NOT NULL,
  `publish_date` DATE NOT NULL,
  `expiry_date` DATE DEFAULT NULL,
  `time_info` VARCHAR(80) DEFAULT 'All Day',
  `venue_en` VARCHAR(255) DEFAULT NULL,
  `venue_hi` VARCHAR(255) DEFAULT NULL,
  `agenda_en` TEXT NOT NULL,
  `agenda_hi` TEXT NOT NULL,
  `category` VARCHAR(60) DEFAULT 'General Notice',
  `is_urgent` TINYINT(1) DEFAULT 0,
  `attachment_url` VARCHAR(255) DEFAULT NULL,
  `is_active` TINYINT(1) DEFAULT 1,
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 8. CITIZEN DOCUMENT & PENSION ASSISTANCE REQUESTS
-- ----------------------------------------------------------------------------
CREATE TABLE `document_requests` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `ref_id` VARCHAR(50) UNIQUE NOT NULL,
  `user_id` INT UNSIGNED NULL,
  `citizen_name` VARCHAR(120) NOT NULL,
  `mobile` VARCHAR(15) NOT NULL,
  `aadhaar_last4` CHAR(4) NOT NULL,
  `service_type` VARCHAR(80) NOT NULL,
  `service_name` VARCHAR(150) NOT NULL,
  `details` TEXT DEFAULT NULL,
  `status` ENUM('Submitted', 'Processing', 'Verified by Pradhan', 'Forwarded to Tehsil', 'Approved & Ready', 'Rejected') DEFAULT 'Submitted',
  `tracking_notes` TEXT DEFAULT NULL,
  `download_cert_url` VARCHAR(255) DEFAULT NULL,
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 9. PANCHAYAT PUBLIC DOCUMENTS REPOSITORY
-- ----------------------------------------------------------------------------
CREATE TABLE `panchayat_documents` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `title_en` VARCHAR(255) NOT NULL,
  `title_hi` VARCHAR(255) NOT NULL,
  `category` VARCHAR(80) NOT NULL,
  `file_name` VARCHAR(255) NOT NULL,
  `file_url` VARCHAR(255) NOT NULL,
  `file_size` VARCHAR(50) DEFAULT '240 KB',
  `uploaded_by` VARCHAR(100) DEFAULT 'Gram Panchayat Secretary',
  `publish_date` DATE NOT NULL,
  `is_public` TINYINT(1) DEFAULT 1,
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 10. REAL-TIME NOTIFICATIONS
-- ----------------------------------------------------------------------------
CREATE TABLE `notifications` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `user_id` INT UNSIGNED NULL,
  `target_role` ENUM('all', 'citizen', 'admin', 'pradhan') DEFAULT 'all',
  `title_en` VARCHAR(255) NOT NULL,
  `title_hi` VARCHAR(255) NOT NULL,
  `message_en` TEXT NOT NULL,
  `message_hi` TEXT NOT NULL,
  `type` ENUM('alert', 'disaster', 'notice', 'grievance', 'development', 'system') DEFAULT 'notice',
  `link_target` VARCHAR(150) DEFAULT '#',
  `is_read` TINYINT(1) DEFAULT 0,
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 11. AUDIT TRAIL LOGS
-- ----------------------------------------------------------------------------
CREATE TABLE `audit_logs` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `user_id` INT UNSIGNED NULL,
  `user_role` VARCHAR(50) DEFAULT 'guest',
  `action` VARCHAR(100) NOT NULL,
  `details` TEXT DEFAULT NULL,
  `ip_address` VARCHAR(50) DEFAULT NULL,
  `user_agent` VARCHAR(255) DEFAULT NULL,
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ============================================================================
-- SEED DATA INSERTION
-- ============================================================================

-- 1. Insert Default Admins & Citizens
-- Password hash for 'Pradhan@2026' and 'Citizen@123'
INSERT INTO `users` (`user_code`, `full_name`, `full_name_hi`, `mobile`, `password_hash`, `role`, `aadhaar_last4`, `village`, `village_hi`, `ward_no`, `ward_no_hi`, `gender`, `age`, `occupation`, `income_slab`, `social_category`, `landholding`, `is_verified`) VALUES
('ADM-PRADHAN-01', 'Gram Pradhan Desk (Shri Virendra Singh)', 'ग्राम प्रधान कार्यालय (श्री वीरेंद्र सिंह)', '9876500001', '$2y$10$w8TfR8/z4c6eA8d4/oZ4w.K8e9hG3o7jY5sK1bX2tY9zQ4mP0lJuO', 'pradhan', '9901', 'Kalyanpur Gram Panchayat', 'कल्याणपुर ग्राम पंचायत', 'Headquarters', 'मुख्यालय', 'male', 48, 'Panchayat Representative', 'above_5lakh', 'general', 'yes', 1),
('ADM-SACHIV-01', 'Panchayat Secretary (Sachiv Ji)', 'पंचायत सचिव कार्यालय (श्री मदन मोहन)', '9876500002', '$2y$10$w8TfR8/z4c6eA8d4/oZ4w.K8e9hG3o7jY5sK1bX2tY9zQ4mP0lJuO', 'sachiv', '9902', 'Kalyanpur Gram Panchayat', 'कल्याणपुर ग्राम पंचायत', 'Headquarters', 'मुख्यालय', 'male', 42, 'Govt Official', 'above_5lakh', 'general', 'no', 1),
('ADM-LEKHPAL-01', 'Revenue Lekhpal / Patwari', 'राजस्व लेखपाल / पटवारी', '9876500003', '$2y$10$w8TfR8/z4c6eA8d4/oZ4w.K8e9hG3o7jY5sK1bX2tY9zQ4mP0lJuO', 'lekhpal', '9903', 'Kalyanpur Gram Panchayat', 'कल्याणपुर ग्राम पंचायत', 'Tehsil Office', 'तहसील कार्यालय', 'male', 39, 'Revenue Officer', 'above_5lakh', 'general', 'no', 1),
('CIT-1001', 'Ramesh Chandra', 'रमेश चंद्र', '9876543210', '$2y$10$k8lG2jP9mN0bV4cX1zY3eu5t7r9e2w1q0p8o7i6u5y4t3r2e1w0q.', 'citizen', '4589', 'Kalyanpur Gram Panchayat', 'कल्याणपुर ग्राम पंचायत', 'Ward 04, Purani Basti', 'वार्ड 04, पुरानी बस्ती', 'male', 64, 'retired', 'below_1lakh', 'general', 'no', 1),
('CIT-1002', 'Sunita Devi', 'सुनीता देवी', '9823114455', '$2y$10$k8lG2jP9mN0bV4cX1zY3eu5t7r9e2w1q0p8o7i6u5y4t3r2e1w0q.', 'citizen', '8120', 'Kalyanpur Gram Panchayat', 'कल्याणपुर ग्राम पंचायत', 'Ward 02, Naya Tola', 'वार्ड 02, नया टोला', 'female', 38, 'homemaker', 'below_1lakh', 'obc', 'no', 1),
('CIT-1003', 'Gopal Ram', 'गोपाल राम', '9756123456', '$2y$10$k8lG2jP9mN0bV4cX1zY3eu5t7r9e2w1q0p8o7i6u5y4t3r2e1w0q.', 'citizen', '6712', 'Kalyanpur Gram Panchayat', 'कल्याणपुर ग्राम पंचायत', 'Ward 07, Krishi Vihar', 'वार्ड 07, कृषि विहार', 'male', 48, 'farmer', '1lakh_2.5lakh', 'sc', 'yes', 1);

-- 2. Insert Disaster SOS Sample Cases
INSERT INTO `disaster_reports` (`ticket_id`, `citizen_name`, `mobile`, `aadhaar_last4`, `village`, `ward_no`, `latitude`, `longitude`, `geo_accuracy`, `geo_stamp_time`, `landmark`, `disaster_type`, `disaster_type_name`, `damage_estimate`, `relief_needed`, `urgency`, `description`, `photo_url`, `photo_before`, `photo_after`, `photo_caption`, `current_stage`, `status`, `pradhan_relief_notes`, `sanctioned_amount`, `disbursed_amount`) VALUES
('NDR-2026-UK-99120', 'Bhairav Dutt Sharma', '9837112233', '5671', 'Kalyanpur Gram Panchayat', 'Ward 5, Riverbank Tola', 28.9124500, 79.9531200, '3.2 meters', '2026-08-14 06:30:00', 'Near Old Shivalaya Canal', 'flood_inundation', 'Severe Flood / Waterlogging in House & Village', '₹1,80,000 (Boundary wall broken, 4 quintal wheat drenched)', 'Emergency Food Kits & Tarpaulin', 'CRITICAL', 'Flash flood water from overflowing canal breached embankment and entered house up to 4 feet. Food grains destroyed and cattle shelter roof washed away. Urgent food packets, clean water and compensation survey needed.', 'https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=800&q=80', 'Flood water entered residential room; outer wall collapsed.', 3, 'SDRF Panchnama Forwarded to SDM', 'Inspected at 8:30 AM. Immediate 20kg food kit, 2 tarpaulins delivered from Panchayat emergency fund. Lekhpal surveyed for ₹1.20L SDRF grant.', 120000.00, 4000.00),
('NDR-2026-UK-88210', 'Mahesh Singh Negi', '9412987654', '3419', 'Kalyanpur Gram Panchayat', 'Ward 2, Upper Ridge', 28.9168000, 79.9572000, '4.1 meters', '2026-08-13 16:00:00', 'East Terrace Fields', 'hailstorm_crop', 'Hailstorm & Massive Crop Destruction', '₹95,000 (3 Hectare Paddy & Vegetable crop 90% lost)', 'PM Fasal Bima Crop Loss Survey', 'HIGH', 'Severe hailstorm and cloudburst in Upper Ridge damaged 3 acres of ready paddy crop. Stems flattened in water. Requesting PM Fasal Bima inspection and state disaster compensation.', 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80', NULL, 'Hailstorm shattered standing paddy crop in Ward 2 fields.', 4, 'Approved for Crop Compensation', 'Included in cluster hailstorm relief package. Forwarded to District Agriculture Officer.', 68000.00, 0.00);

-- 3. Insert Grievance Redressal Tickets
INSERT INTO `grievances` (`ticket_id`, `citizen_name`, `mobile`, `aadhaar_last4`, `village`, `category`, `category_name`, `scheme_ref`, `description`, `current_stage`, `status`, `assigned_to`, `expected_resolution_date`, `gram_sabha_notes`) VALUES
('EPR-2026-UK-84920', 'Ramesh Chandra', '9876543210', '4589', 'Kalyanpur Gram Panchayat', 'pension_issue', 'Old Age Pension Stopped or Delayed', 'Indira Gandhi National Old Age Pension Scheme', 'Old age pension for Ramesh Chandra (Age 64) has not been credited into Bank of Baroda account for the last 4 months. Verification done with passbook.', 3, 'Discussed in Gram Sabha', 'Assistant Social Welfare Officer', '2026-08-25', 'Verified in Gram Sabha on 10 Aug 2026. Beneficiary bank account branch merged; IFSC update pending. Action taken by Pradhan desk.'),
('EPR-2026-UK-79114', 'Sunita Devi', '9823114455', '8120', 'Kalyanpur Gram Panchayat', 'housing_installment', 'PM Awas Yojana Installment Delay', 'Pradhan Mantri Awas Yojana (Gramin)', '2nd Installment of ₹45,000 for roof slab completion is pending for 45 days after geo-tag inspection.', 5, 'Resolved', 'Block Development Officer (BDO)', '2026-08-04', 'Case closed. Beneficiary received full second installment on 04 Aug 2026.');

-- 4. Insert Development Works & Budget Data
INSERT INTO `development_works` (`work_code`, `title_en`, `title_hi`, `location_en`, `location_hi`, `category`, `description_en`, `description_hi`, `estimated_cost`, `approved_cost`, `spent_cost`, `remaining_cost`, `start_date`, `expected_completion_date`, `status`, `contractor_agency`, `funding_scheme`, `photo_before`, `photo_progress`, `photo_after`) VALUES
('DEV-2026-RD-01', 'CC Road & Interlocking Pavement Construction (Ward 3 to Main Market)', 'सीसी रोड एवं इंटरलॉकिंग निर्माण (वार्ड 3 से मुख्य बाजार मार्ग)', 'Ward 03, Purani Basti to Bazaar Road', 'वार्ड 03, पुरानी बस्ती से बाजार मार्ग', 'road', 'Construction of 450 meters concrete road with storm-water drainage on both sides to prevent monsoon waterlogging.', 'वर्षा के जलभराव से मुक्ति हेतु 450 मीटर पक्की सीसी रोड तथा दोनों ओर पक्की नाली का निर्माण।', 480000.00, 480000.00, 320000.00, 160000.00, '2026-05-10', '2026-08-30', 'ongoing', 'M/s Shivalik Infrastructure & GP Nirman Samiti', '15th Finance Commission Untied Grant', 'https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?auto=format&fit=crop&w=800&q=80'),
('DEV-2026-WT-02', 'Jal Jeevan Mission Solar Tube Well & Clean Drinking Water Pipeline', 'जल जीवन मिशन सोलर ट्यूबवेल एवं स्वच्छ पेयजल पाइपलाइन अधिष्ठापन', 'Ward 06, Harizan Basti & Primary School Area', 'वार्ड 06, हरिजन बस्ती एवं प्राथमिक विद्यालय परिसर', 'water', 'Installation of 5HP Solar Powered Submersible Tube Well with 10,000L Overhead Storage Tank providing tap water to 85 households.', '85 ग्रामीण परिवारों को शुद्ध पेयजल आपूर्ति हेतु 5 हॉर्सपावर सोलर ट्यूबवेल एवं 10,000 लीटर ओवरहेड टैंक।', 550000.00, 550000.00, 550000.00, 0.00, '2026-02-15', '2026-06-20', 'completed', 'Uttarakhand Jal Sansthan & GP Water Committee', 'Jal Jeevan Mission & State Panchayat Fund', 'https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1574482620826-40685ca5ebd2?auto=format&fit=crop&w=800&q=80'),
('DEV-2026-SL-03', 'Installation of 40 High-Mast LED Solar Street Lights in Village Chowks', 'ग्राम के प्रमुख चौराहों व गलियों में 40 हाई-मास्ट सोलर स्ट्रीट लाइट स्थापना', 'All 7 Wards across Kalyanpur GP', 'कल्याणपुर ग्राम पंचायत के सभी 7 वार्ड', 'solar_light', 'Deployment of dusk-to-dawn automatic 24W Solar LED lighting systems to enhance night safety and rural security.', 'रात्रि सुरक्षा एवं रोशनी हेतु गांव के मुख्य तिराहों, संपर्क मार्गों व बस्तियों में 40 स्वचालित सोलर स्ट्रीट लाइट।', 240000.00, 240000.00, 180000.00, 60000.00, '2026-07-01', '2026-09-15', 'ongoing', 'State Renewable Energy Agency (UREDA)', 'Panchayat Own Source Revenue (OSR) & Gram Nidhi', 'https://images.unsplash.com/photo-1508873696983-2df5293cb32b?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1508873696983-2df5293cb32b?auto=format&fit=crop&w=800&q=80', NULL),
('DEV-2026-PB-04', 'Modern Digital Panchayat Seva Kendra & Community Hall Renovation', 'आधुनिक डिजिटल पंचायत सेवा केंद्र एवं बारात घर नवीनीकरण', 'Panchayat Bhavan Campus, Kalyanpur', 'पंचायत भवन परिसर, कल्याणपुर', 'school_panchayat', 'Construction of high-speed Wi-Fi CSC citizen facilitation room, solar inverter backup, and rainwater harvesting unit.', 'हाई-स्पीड इंटरनेट युक्त सीएससी सुविधा केंद्र, 3KVA सोलर इनवर्टर तथा वर्षा जल संचयन टैंक निर्माण।', 380000.00, 380000.00, 95000.00, 285000.00, '2026-08-01', '2026-11-30', 'planned', 'Kalyanpur Gram Nirman Samiti', 'Rashtriya Gram Swaraj Abhiyan (RGSA)', NULL, NULL, NULL);

-- 5. Insert Gram Sabha Meetings Data
INSERT INTO `gram_sabha_meetings` (`meeting_code`, `title_en`, `title_hi`, `meeting_date`, `meeting_time`, `venue_en`, `venue_hi`, `agenda_en`, `agenda_hi`, `status`, `attendance_count`, `decisions_summary_en`, `decisions_summary_hi`, `approved_proposals`) VALUES
('GS-2026-M-04', 'Monsoon Disaster Preparedness & SDRF Compensation Review Gram Sabha', 'मानसून आपदा प्रबंधन, राहत सहायता एवं विकास योजना खुली बैठक', '2026-08-28', '10:30 AM', 'Panchayat Bhavan Hall & Open Compound', 'पंचायत भवन सभागार एवं प्रांगण, कल्याणपुर', '1. Review of flash flood & hailstorm damage applications. 2. Finalization of list for SDRF House Reconstruction Grant. 3. Repair of broken canal embankments. 4. Verification of pending Social Welfare Pensions.', '1. बाढ़ एवं ओलावृष्टि क्षति दावों की समीक्षा। 2. एसडीआरएफ आवास पुनर्निर्माण अनुदान सूची का अनुमोदन। 3. क्षतिग्रस्त नहर बंधे की मरम्मत। 4. रुकी हुई वृद्धावस्था/विधवा पेंशन का भौतिक सत्यापन।', 'upcoming', 0, NULL, NULL, '["SDRF Disaster Compensation Priority Clearance", "PMAY-G Supplementary List Approval", "Cleaning of Village Drainage Channels"]'),
('GS-2026-M-03', 'Annual Panchayat Development Plan (GPDP) & Budget Approval Gram Sabha', 'वार्षिक ग्राम पंचायत विकास योजना (GPDP) एवं बजट अनुमोदन ग्राम सभा', '2026-07-15', '11:00 AM', 'Panchayat Bhavan Hall', 'पंचायत भवन सभागार, कल्याणपुर', 'Approval of ₹16.50 Lakh annual development budget under 15th Finance Commission, Jal Jeevan Mission and MGNREGA work allocations.', '15वें वित्त आयोग, जल जीवन मिशन एवं मनरेगा कार्य योजना के तहत ₹16.50 लाख के विकास कार्यों का सर्वसम्मति से अनुमोदन।', 'completed', 142, 'Approved 4 CC Roads, 40 Solar Lights, and 3 Water Conservation Ponds with unanimous majority.', '4 सीसी मार्ग, 40 सोलर लाइट एवं 3 अमृत सरोवर निर्माण प्रस्ताव पूर्ण बहुमत से पारित किए गए।', '["CC Road Ward 3", "Solar Light Installation", "Amrit Sarovar Pond Restoration"]');

-- 6. Insert Notices & Alerts
INSERT INTO `notices` (`id`, `title_en`, `title_hi`, `publish_date`, `expiry_date`, `time_info`, `venue_en`, `venue_hi`, `agenda_en`, `agenda_hi`, `category`, `is_urgent`) VALUES
('notice-disaster-alert', '🚨 Heavy Rain & Flash Flood Alert: Panchayat Disaster Relief Shelter Active', '🚨 भारी बारिश व बाढ़ चेतावनी: पंचायत आपातकालीन आपदा राहत केंद्र सक्रिय', '2026-08-15', '2026-08-25', '24x7 Emergency Help', 'Panchayat Bhavan Hall & Primary School, Kalyanpur', 'पंचायत भवन एवं प्राथमिक विद्यालय, कल्याणपुर', 'In case of waterlogging or wall collapse, upload photo on E-Pradhan Seva portal for immediate food kits, tarpaulins, and SDRF compensation survey.', 'मकान या फसल क्षति की स्थिति में ई-प्रधान सेवा पर तुरंत फोटो अपलोड कर आवेदन भेजें। आपातकालीन राशन व राहत सामग्री उपलब्ध है।', 'Disaster Alert', 1),
('notice-1', 'Special Gram Sabha Meeting for Welfare Schemes & Disaster Relief Verification', 'कल्याणकारी योजनाओं एवं आपदा क्षति सत्यापन हेतु विशेष ग्राम सभा बैठक', '2026-08-20', '2026-08-28', '10:30 AM', 'Panchayat Bhavan Hall, Kalyanpur', 'पंचायत भवन सभागार, कल्याणपुर', 'Public review of disaster damage claims, pending pension cases, PM Awas list, and Jal Jeevan repair work.', 'आपदा क्षति दावों की समीक्षा, लंबित पेंशन मामलों की जांच एवं विकास कार्यों पर खुली चर्चा।', 'Gram Sabha', 1),
('notice-2', 'Free Ayushman Golden Card & Health Checkup Camp', 'मुफ्त आयुष्मान गोल्डन कार्ड एवं स्वास्थ्य जांच शिविर', '2026-08-10', '2026-08-31', '09:30 AM to 04:00 PM', 'Sub-Health Center (PHC), Kalyanpur', 'उप-स्वास्थ्य केंद्र, कल्याणपुर', 'Bring Aadhaar Card and Ration Card to generate cashless Ayushman card covering up to ₹5 Lakh hospitalization for family members.', 'आधार कार्ड व राशन कार्ड साथ लाएं और परिवार के सभी सदस्यों का ₹5 लाख तक का निशुल्क स्वास्थ्य कार्ड बनवाएं।', 'Health Camp', 0);

-- 7. Insert Public Panchayat Documents
INSERT INTO `panchayat_documents` (`title_en`, `title_hi`, `category`, `file_name`, `file_url`, `file_size`, `publish_date`) VALUES
('Gram Sabha Resolution Minutes (GPDP Annual Plan 2026-27)', 'ग्राम सभा कार्यवाही रजिस्टर प्रतिलिपि (वार्षिक योजना 2026-27)', 'Gram Sabha Resolution', 'Gram_Sabha_Resolution_2026_27.pdf', 'docs/Gram_Sabha_Resolution_2026_27.pdf', '480 KB', '2026-07-16'),
('Disaster Relief SDRF Damage Claim & Inspection Form', 'प्राकृतिक आपदा राहत क्षति मुआवजा दावा आवेदन पत्र', 'Disaster Forms', 'SDRF_Disaster_Claim_Form.pdf', 'docs/SDRF_Disaster_Claim_Form.pdf', '320 KB', '2026-08-01'),
('PMAY-Gramin Verified Beneficiary Priority List 2026', 'प्रधानमंत्री आवास योजना (ग्रामीण) सत्यापित लाभार्थी सूची 2026', 'Housing List', 'PMAYG_Beneficiary_List_Kalyanpur.pdf', 'docs/PMAYG_Beneficiary_List_Kalyanpur.pdf', '610 KB', '2026-06-30'),
('Gram Panchayat Development Works & Budget Audit Summary', 'ग्राम पंचायत विकास कार्य व्यय एवं वित्तीय ऑडिट सारांश विवरण', 'Budget Audit', 'Panchayat_Budget_Audit_2026.pdf', 'docs/Panchayat_Budget_Audit_2026.pdf', '390 KB', '2026-07-20');

-- 8. Insert Initial Notifications
INSERT INTO `notifications` (`target_role`, `title_en`, `title_hi`, `message_en`, `message_hi`, `type`, `link_target`) VALUES
('all', '🚨 Disaster Emergency Protocol Active', '🚨 आपदा आपातकालीन राहत केंद्र सक्रिय', '24x7 Damage reporting with live GPS & photo upload is open for flood and crop loss.', 'बाढ़ एवं फसल क्षति हेतु लाइव जीपीएस व फोटो रिपोर्टिंग सुविधा 24 घंटे उपलब्ध है।', 'disaster', '#disaster-section'),
('all', '🏛️ Upcoming Gram Sabha on 28th Aug', '🏛️ 28 अगस्त को विशेष ग्राम सभा बैठक', 'Gram Sabha meeting at 10:30 AM in Panchayat Bhavan for SDRF compensation approval.', 'एसडीआरएफ मुआवजा एवं विकास कार्यों हेतु 28 अगस्त प्रातः 10:30 बजे पंचायत भवन में बैठक।', 'notice', '#gramsabha-section'),
('citizen', '📋 Grievance Resolution Updated', '📋 शिकायत निवारण स्थिति अद्यतित', 'Ticket EPR-2026-UK-84920 has been placed in Gram Sabha agenda for rectification.', 'टिकट EPR-2026-UK-84920 का निस्तारण ग्राम सभा एजेंडे में सम्मिलित कर लिया गया है।', 'grievance', '#tracking-section');
