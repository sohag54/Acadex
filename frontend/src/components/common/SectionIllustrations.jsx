import React from 'react';

/* =====================================================================
   1. PLATFORM ADVANTAGES ILLUSTRATIONS (6)
   ===================================================================== */

/** A. All-in-One Academic Platform */
export const AdvantageAllInOneVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="adv-aio-bg" x1="8" y1="12" x2="56" y2="52" gradientUnits="userSpaceOnUse">
        <stop stopColor="#4338CA" />
        <stop offset="1" stopColor="#312E81" />
      </linearGradient>
    </defs>
    {/* Interconnected Layered Modules */}
    <rect x="8" y="24" width="22" height="18" rx="5" fill="#EEF2FF" stroke="#C7D2FE" strokeWidth="1.5" />
    <rect x="12" y="28" width="14" height="2.5" rx="1" fill="#6366F1" />
    <rect x="12" y="34" width="10" height="2" rx="1" fill="#94A3B8" />

    <rect x="34" y="24" width="22" height="18" rx="5" fill="#EEF2FF" stroke="#C7D2FE" strokeWidth="1.5" />
    <rect x="38" y="28" width="14" height="2.5" rx="1" fill="#8B5CF6" />
    <rect x="38" y="34" width="10" height="2" rx="1" fill="#94A3B8" />

    {/* Central Core Platform Module */}
    <rect x="18" y="10" width="28" height="22" rx="6" fill="url(#adv-aio-bg)" />
    <rect x="23" y="16" width="18" height="3" rx="1.5" fill="#A5B4FC" />
    <circle cx="25" cy="24" r="2" fill="#22D3EE" />
    <circle cx="32" cy="24" r="2" fill="#F43F5E" />
    <circle cx="39" cy="24" r="2" fill="#10B981" />

    {/* Connecting Bridge Lines & Data Packets */}
    <path d="M19 33L19 46C19 48.2 20.8 50 23 50H41C43.2 50 45 48.2 45 46V33" stroke="#6366F1" strokeWidth="1.5" strokeDasharray="3 3" />
    <circle cx="32" cy="50" r="4" fill="#6366F1" />
    <circle cx="32" cy="50" r="2" fill="#FFFFFF" />
  </svg>
);

/** B. AI-Powered Exam Preparation */
export const AdvantageAiExamVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="adv-ai-sparkle" x1="28" y1="6" x2="58" y2="36" gradientUnits="userSpaceOnUse">
        <stop stopColor="#6366F1" />
        <stop offset="1" stopColor="#4338CA" />
      </linearGradient>
    </defs>
    {/* Exam Question Paper */}
    <path d="M12 10H40L50 20V54H12V10Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
    <path d="M40 10V20H50" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />

    <line x1="18" y1="20" x2="32" y2="20" stroke="#4F46E5" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="18" y1="27" x2="44" y2="27" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
    <line x1="18" y1="33" x2="42" y2="33" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />

    {/* Question Option Pills */}
    <rect x="18" y="39" width="22" height="5" rx="2.5" fill="#EEF2FF" />
    <circle cx="21" cy="41.5" r="1.5" fill="#4F46E5" />
    <rect x="18" y="46" width="22" height="5" rx="2.5" fill="#ECFDF5" />
    <circle cx="21" cy="48.5" r="1.5" fill="#10B981" />

    {/* Radiant AI Neural Node */}
    <circle cx="46" cy="18" r="10" fill="url(#adv-ai-sparkle)" />
    <path d="M46 12L47.5 16.5L52 18L47.5 19.5L46 24L44.5 19.5L40 18L44.5 16.5L46 12Z" fill="#FFFFFF" />
  </svg>
);

/** C. Smart Syllabus Tracking */
export const AdvantageSyllabusVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Outer Circular Progress Meter */}
    <circle cx="32" cy="32" r="23" stroke="#EEF2FF" strokeWidth="4.5" />
    <circle
      cx="32"
      cy="32"
      r="23"
      stroke="#4F46E5"
      strokeWidth="4.5"
      strokeLinecap="round"
      strokeDasharray="144.5"
      strokeDashoffset="36.1"
      transform="rotate(-90 32 32)"
    />

    {/* Inner Checklist Card */}
    <rect x="20" y="18" width="24" height="28" rx="5" fill="#FFFFFF" stroke="#C7D2FE" strokeWidth="1.2" />
    
    <circle cx="26" cy="25" r="2" fill="#10B981" />
    <path d="M25 25L25.8 25.8L27.2 24.2" stroke="#FFFFFF" strokeWidth="0.8" strokeLinecap="round" />
    <line x1="30" y1="25" x2="39" y2="25" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" />

    <circle cx="26" cy="32" r="2" fill="#10B981" />
    <path d="M25 32L25.8 32.8L27.2 31.2" stroke="#FFFFFF" strokeWidth="0.8" strokeLinecap="round" />
    <line x1="30" y1="32" x2="39" y2="32" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" />

    <circle cx="26" cy="39" r="2" fill="#E2E8F0" />
    <line x1="30" y1="39" x2="37" y2="39" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

/** D. Personalized Study Planning */
export const AdvantageStudyPlanVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Calendar Pad */}
    <rect x="8" y="10" width="48" height="46" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
    <rect x="8" y="10" width="48" height="8" rx="8" fill="#4338CA" />
    <rect x="8" y="14" width="48" height="4" fill="#4338CA" />

    {/* Timeline Hour Blocks */}
    <rect x="14" y="24" width="36" height="8" rx="3" fill="#EEF2FF" stroke="#C7D2FE" strokeWidth="1" />
    <circle cx="19" cy="28" r="2" fill="#4F46E5" />
    <line x1="24" y1="28" x2="42" y2="28" stroke="#4338CA" strokeWidth="1.5" strokeLinecap="round" />

    <rect x="14" y="35" width="36" height="8" rx="3" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="1" />
    <circle cx="19" cy="39" r="2" fill="#10B981" />
    <line x1="24" y1="39" x2="38" y2="39" stroke="#047857" strokeWidth="1.5" strokeLinecap="round" />

    <rect x="14" y="46" width="26" height="6" rx="2" fill="#F1F5F9" />
    <line x1="18" y1="49" x2="34" y2="49" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

/** E. Performance Analytics */
export const AdvantageAnalyticsVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Chart Dashboard Card */}
    <rect x="8" y="10" width="48" height="46" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
    
    {/* Grid Guidelines */}
    <line x1="14" y1="22" x2="50" y2="22" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="2 2" />
    <line x1="14" y1="34" x2="50" y2="34" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="2 2" />
    <line x1="14" y1="46" x2="50" y2="46" stroke="#E2E8F0" strokeWidth="1" />

    {/* Analytical Progress Column Bars */}
    <rect x="16" y="32" width="6" height="14" rx="2" fill="#C7D2FE" />
    <rect x="25" y="26" width="6" height="20" rx="2" fill="#818CF8" />
    <rect x="34" y="20" width="6" height="26" rx="2" fill="#4F46E5" />
    <rect x="43" y="16" width="6" height="30" rx="2" fill="#22D3EE" />

    {/* Trend Line & Floating Apex Spark */}
    <path d="M19 32L28 26L37 20L46 16" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
    <circle cx="46" cy="16" r="3" fill="#F59E0B" />
    <circle cx="46" cy="16" r="1.5" fill="#FFFFFF" />
  </svg>
);

/** F. Organized Learning Resources */
export const AdvantageResourcesVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Digital Library Folders & Books */}
    <rect x="10" y="32" width="44" height="20" rx="4" fill="#312E81" stroke="#4338CA" strokeWidth="1.5" />
    <rect x="14" y="36" width="36" height="3" rx="1.5" fill="#818CF8" />
    <rect x="14" y="42" width="26" height="2.5" rx="1" fill="#C7D2FE" />

    {/* Top Curated Resource Cards */}
    <rect x="14" y="12" width="18" height="16" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
    <rect x="17" y="16" width="12" height="2" rx="1" fill="#4338CA" />
    <rect x="17" y="20" width="8" height="1.5" rx="0.75" fill="#94A3B8" />

    <rect x="34" y="16" width="18" height="16" rx="4" fill="#EEF2FF" stroke="#C7D2FE" strokeWidth="1.2" />
    <circle cx="43" cy="24" r="3.5" fill="#6366F1" />
    <polygon points="42,22.5 45,24 42,25.5" fill="#FFFFFF" />
  </svg>
);


/* =====================================================================
   2. BUILT FOR MULTIPLE DISCIPLINES (6 DEPARTMENTS)
   ===================================================================== */

/** 1. CSE - Computer Science & Engineering */
export const DeptCseVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Monitor Frame */}
    <rect x="10" y="10" width="44" height="34" rx="6" fill="#0F172A" stroke="#334155" strokeWidth="1.5" />
    <rect x="13" y="13" width="38" height="24" rx="3" fill="#1E293B" />
    {/* Monitor Stand */}
    <path d="M26 44H38V48H26V44Z" fill="#334155" />
    <rect x="22" y="48" width="20" height="3" rx="1.5" fill="#475569" />

    {/* Code Lines on Screen */}
    <path d="M18 20L21 23L18 26" stroke="#22D3EE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="25" y1="23" x2="35" y2="23" stroke="#818CF8" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="20" y1="28" x2="42" y2="28" stroke="#E2E8F0" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="20" y1="32" x2="32" y2="32" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" />

    {/* Floating Binary Accent */}
    <circle cx="46" cy="18" r="5" fill="#4338CA" />
    <text x="46" y="20.5" textAnchor="middle" fill="#FFFFFF" fontSize="5" fontWeight="bold" fontFamily="monospace">01</text>
  </svg>
);

/** 2. EEE - Electrical & Electronic Engineering */
export const DeptEeeVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Printed Circuit Board (PCB) Base */}
    <rect x="10" y="10" width="44" height="44" rx="8" fill="#064E3B" stroke="#047857" strokeWidth="1.5" />

    {/* Central Microchip */}
    <rect x="23" y="23" width="18" height="18" rx="3" fill="#0F172A" stroke="#10B981" strokeWidth="1.2" />
    <circle cx="32" cy="32" r="3" fill="#10B981" />

    {/* Chip Pins */}
    <line x1="27" y1="19" x2="27" y2="23" stroke="#F59E0B" strokeWidth="1.5" />
    <line x1="32" y1="19" x2="32" y2="23" stroke="#F59E0B" strokeWidth="1.5" />
    <line x1="37" y1="19" x2="37" y2="23" stroke="#F59E0B" strokeWidth="1.5" />

    <line x1="27" y1="41" x2="27" y2="45" stroke="#F59E0B" strokeWidth="1.5" />
    <line x1="32" y1="41" x2="32" y2="45" stroke="#F59E0B" strokeWidth="1.5" />
    <line x1="37" y1="41" x2="37" y2="45" stroke="#F59E0B" strokeWidth="1.5" />

    {/* Copper Circuit Trace Paths & Wave */}
    <path d="M19 23H15V35H23" stroke="#34D399" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="15" cy="35" r="2" fill="#F59E0B" />

    <path d="M41 29H49V41H45" stroke="#34D399" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="49" cy="41" r="2" fill="#F59E0B" />
  </svg>
);

/** 3. CCE - Computer & Communication Engineering */
export const DeptCceVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Network Mesh Nodes & Computing Core */}
    <circle cx="32" cy="18" r="6" fill="#4338CA" stroke="#818CF8" strokeWidth="1.5" />
    <rect x="29" y="15" width="6" height="6" rx="1" fill="#FFFFFF" />

    <circle cx="18" cy="42" r="6" fill="#0E7490" stroke="#38BDF8" strokeWidth="1.5" />
    <circle cx="18" cy="42" r="2.5" fill="#FFFFFF" />

    <circle cx="46" cy="42" r="6" fill="#7C3AED" stroke="#C084FC" strokeWidth="1.5" />
    <circle cx="46" cy="42" r="2.5" fill="#FFFFFF" />

    {/* Data Transmission Arteries */}
    <line x1="32" y1="24" x2="18" y2="36" stroke="#6366F1" strokeWidth="2" strokeDasharray="3 3" />
    <line x1="32" y1="24" x2="46" y2="36" stroke="#8B5CF6" strokeWidth="2" strokeDasharray="3 3" />
    <line x1="24" y1="42" x2="40" y2="42" stroke="#22D3EE" strokeWidth="2" />

    {/* Central Data Packet */}
    <circle cx="32" cy="36" r="3" fill="#10B981" />
  </svg>
);

/** 4. ETE - Electronics & Telecommunication Engineering */
export const DeptEteVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Antenna Base Tower */}
    <path d="M26 54L31 22H33L38 54H26Z" fill="#334155" />
    <line x1="28" y1="44" x2="36" y2="44" stroke="#64748B" strokeWidth="1.5" />
    <line x1="30" y1="34" x2="34" y2="34" stroke="#64748B" strokeWidth="1.5" />

    {/* Antenna Transmitter Mast Top */}
    <line x1="32" y1="22" x2="32" y2="12" stroke="#4F46E5" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="32" cy="12" r="3.5" fill="#F43F5E" />

    {/* Radiating RF Waves */}
    <path d="M24 16C21.5 19 21.5 25 24 28" stroke="#818CF8" strokeWidth="2" strokeLinecap="round" />
    <path d="M18 11C13 17 13 27 18 33" stroke="#C7D2FE" strokeWidth="1.5" strokeLinecap="round" />

    <path d="M40 16C42.5 19 42.5 25 40 28" stroke="#818CF8" strokeWidth="2" strokeLinecap="round" />
    <path d="M46 11C51 17 51 27 46 33" stroke="#C7D2FE" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

/** 5. BBA - Business Administration */
export const DeptBbaVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Executive Presentation Tablet */}
    <rect x="10" y="10" width="44" height="44" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
    <rect x="10" y="10" width="44" height="7" rx="8" fill="#047857" />
    <rect x="10" y="14" width="44" height="3" fill="#047857" />

    {/* Business Growth Bar Chart */}
    <rect x="16" y="36" width="6" height="12" rx="2" fill="#A7F3D0" />
    <rect x="25" y="28" width="6" height="20" rx="2" fill="#34D399" />
    <rect x="34" y="22" width="6" height="26" rx="2" fill="#059669" />

    {/* Pie Metric in Top Right */}
    <circle cx="44" cy="26" r="6" fill="#F1F5F9" stroke="#E2E8F0" strokeWidth="1" />
    <path d="M44 26L50 26A6 6 0 0 0 44 20V26Z" fill="#10B981" />
  </svg>
);

/** 6. QSIS - Quranic Sciences & Islamic Studies */
export const DeptQsisVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Archival Manuscript / Traditional Academic Rehal Stand */}
    <path
      d="M32 18C26 14 16 14 10 16V49C16 47 26 47 32 51C38 47 48 47 54 49V16C48 14 38 14 32 18Z"
      fill="#FDF2F8"
      stroke="#BE185D"
      strokeWidth="1.5"
    />
    <path d="M32 18V51" stroke="#BE185D" strokeWidth="1.5" />

    {/* Manuscript Calligraphic Text Lines */}
    <line x1="16" y1="24" x2="26" y2="24" stroke="#DB2777" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="16" y1="30" x2="24" y2="30" stroke="#F472B6" strokeWidth="1.2" strokeLinecap="round" />
    <line x1="16" y1="36" x2="26" y2="36" stroke="#F472B6" strokeWidth="1.2" strokeLinecap="round" />

    <line x1="38" y1="24" x2="48" y2="24" stroke="#DB2777" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="40" y1="30" x2="48" y2="30" stroke="#F472B6" strokeWidth="1.2" strokeLinecap="round" />
    <line x1="38" y1="36" x2="48" y2="36" stroke="#F472B6" strokeWidth="1.2" strokeLinecap="round" />

    {/* Institutional Academic Emblem Seal */}
    <circle cx="32" cy="11" r="5" fill="#F59E0B" />
    <polygon points="32,8 33,10 35,11 33,12 32,14 31,12 29,11 31,10" fill="#FFFFFF" />
  </svg>
);


/* =====================================================================
   3. FUTURE HORIZON (5 CAPABILITIES)
   ===================================================================== */

/** A. Gamification System */
export const FutureGamificationVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Tiered Achievement Shield & Streak Flame */}
    <circle cx="32" cy="32" r="22" fill="#FFFBEB" stroke="#FDE68A" strokeWidth="1.5" strokeDasharray="3 3" />
    
    {/* Gold Trophy */}
    <path d="M26 18H38V26C38 29.314 35.314 32 32 32C28.686 32 26 29.314 26 26V18Z" fill="#F59E0B" />
    <path d="M26 21H22C21 21 20 22 20 23C20 25 22 27 26 27" stroke="#D97706" strokeWidth="1.2" />
    <path d="M38 21H42C43 21 44 22 44 23C44 25 42 27 38 27" stroke="#D97706" strokeWidth="1.2" />
    <rect x="30" y="32" width="4" height="6" fill="#D97706" />
    <rect x="27" y="38" width="10" height="4" rx="2" fill="#B45309" />

    {/* Streak Flame Badge */}
    <circle cx="45" cy="45" r="9" fill="#EA580C" />
    <path d="M45 40C45 40 48 43 48 45.5C48 47.1 46.7 48.5 45 48.5C43.3 48.5 42 47.1 42 45.5C42 43.5 44 41.5 45 40Z" fill="#FDE047" />
  </svg>
);

/** B. Smart Notification Center */
export const FutureNotificationVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Notification Card Board */}
    <rect x="10" y="10" width="44" height="44" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
    
    {/* Active Notification Pill 1 */}
    <rect x="15" y="16" width="34" height="10" rx="3" fill="#EEF2FF" stroke="#C7D2FE" strokeWidth="1" />
    <circle cx="20" cy="21" r="2.5" fill="#4F46E5" />
    <line x1="26" y1="21" x2="43" y2="21" stroke="#4338CA" strokeWidth="1.5" strokeLinecap="round" />

    {/* Active Notification Pill 2 (Exam Reminder) */}
    <rect x="15" y="29" width="34" height="10" rx="3" fill="#FFF1F2" stroke="#FECDD3" strokeWidth="1" />
    <circle cx="20" cy="34" r="2.5" fill="#F43F5E" />
    <line x1="26" y1="34" x2="40" y2="34" stroke="#BE123C" strokeWidth="1.5" strokeLinecap="round" />

    {/* Ringing Bell Icon Orb */}
    <circle cx="46" cy="46" r="9" fill="#4F46E5" />
    <path d="M46 41V42M43 45C43 43.5 44 43 46 43C48 43 49 43.5 49 45V48H43V45ZM45 49C45 49.5 45.5 50 46 50C46.5 50 47 49.5 47 49" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

/** C. Study Streak Calendar */
export const FutureStreakCalendarVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Calendar Matrix with GitHub-style Activity Squares */}
    <rect x="8" y="10" width="48" height="44" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
    <rect x="8" y="10" width="48" height="6" rx="8" fill="#10B981" />
    <rect x="8" y="13" width="48" height="3" fill="#10B981" />

    {/* 4x4 Streak Grid */}
    <rect x="14" y="20" width="6" height="6" rx="1.5" fill="#D1FAE5" />
    <rect x="23" y="20" width="6" height="6" rx="1.5" fill="#10B981" />
    <rect x="32" y="20" width="6" height="6" rx="1.5" fill="#10B981" />
    <rect x="41" y="20" width="6" height="6" rx="1.5" fill="#047857" />

    <rect x="14" y="29" width="6" height="6" rx="1.5" fill="#10B981" />
    <rect x="23" y="29" width="6" height="6" rx="1.5" fill="#047857" />
    <rect x="32" y="29" width="6" height="6" rx="1.5" fill="#059669" />
    <rect x="41" y="29" width="6" height="6" rx="1.5" fill="#10B981" />

    <rect x="14" y="38" width="6" height="6" rx="1.5" fill="#059669" />
    <rect x="23" y="38" width="6" height="6" rx="1.5" fill="#10B981" />
    <rect x="32" y="38" width="6" height="6" rx="1.5" fill="#047857" />
    <rect x="41" y="38" width="6" height="6" rx="1.5" fill="#34D399" />
  </svg>
);

/** D. Personalized Learning Recommendations */
export const FutureAiRecommendVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Central Recommendation Node */}
    <circle cx="32" cy="20" r="8" fill="#7C3AED" stroke="#C084FC" strokeWidth="1.5" />
    <path d="M32 16L33 18.5L35.5 19.5L33 20.5L32 23L31 20.5L28.5 19.5L31 18.5L32 16Z" fill="#FFFFFF" />

    {/* Dynamic Branching Connectors */}
    <path d="M26 25L17 36" stroke="#A78BFA" strokeWidth="1.5" strokeDasharray="2 2" />
    <path d="M38 25L47 36" stroke="#A78BFA" strokeWidth="1.5" strokeDasharray="2 2" />

    {/* Branch Topic Recommendation Cards */}
    <rect x="8" y="36" width="20" height="16" rx="4" fill="#FFFFFF" stroke="#8B5CF6" strokeWidth="1.2" />
    <rect x="12" y="40" width="12" height="2" rx="1" fill="#7C3AED" />
    <rect x="12" y="45" width="8" height="2" rx="1" fill="#C4B5FD" />

    <rect x="36" y="36" width="20" height="16" rx="4" fill="#FFFFFF" stroke="#8B5CF6" strokeWidth="1.2" />
    <rect x="40" y="40" width="12" height="2" rx="1" fill="#7C3AED" />
    <rect x="40" y="45" width="8" height="2" rx="1" fill="#C4B5FD" />
  </svg>
);

/** E. Academic Community */
export const FutureCommunityVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Network of Peer Student Avatars */}
    <circle cx="22" cy="26" r="6" fill="#3B82F6" />
    <circle cx="22" cy="24" r="2.5" fill="#FFFFFF" />
    <path d="M18 30C18 28.5 19.5 27.5 22 27.5C24.5 27.5 26 28.5 26 30" stroke="#FFFFFF" strokeWidth="1" />

    <circle cx="42" cy="26" r="6" fill="#8B5CF6" />
    <circle cx="42" cy="24" r="2.5" fill="#FFFFFF" />
    <path d="M38 30C38 28.5 39.5 27.5 42 27.5C44.5 27.5 46 28.5 46 30" stroke="#FFFFFF" strokeWidth="1" />

    <circle cx="32" cy="44" r="7" fill="#10B981" />
    <circle cx="32" cy="41.5" r="3" fill="#FFFFFF" />
    <path d="M27.5 48.5C27.5 46.5 29.5 45.5 32 45.5C34.5 45.5 36.5 46.5 36.5 48.5" stroke="#FFFFFF" strokeWidth="1" />

    {/* Connection Web */}
    <line x1="27" y1="29" x2="37" y2="29" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="2 2" />
    <line x1="24" y1="32" x2="30" y2="39" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="2 2" />
    <line x1="40" y1="32" x2="34" y2="39" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="2 2" />
  </svg>
);


/* =====================================================================
   4. FACULTY & DEPARTMENT ADMINISTRATION (7 FEATURES)
   ===================================================================== */

/** A. Faculty Management */
export const AdminFacultyVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Faculty Identity Card */}
    <rect x="10" y="10" width="44" height="44" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
    
    {/* Teacher Avatar with Cap */}
    <circle cx="32" cy="23" r="7" fill="#4338CA" />
    <path d="M26 28C26 25.5 28.5 24 32 24C35.5 24 38 25.5 38 28" stroke="#FFFFFF" strokeWidth="1.2" />
    <polygon points="32,13 38,16 32,19 26,16" fill="#F59E0B" />

    {/* Department Role Badge */}
    <rect x="20" y="34" width="24" height="5" rx="2.5" fill="#EEF2FF" />
    <line x1="24" y1="36.5" x2="40" y2="36.5" stroke="#4F46E5" strokeWidth="1.5" strokeLinecap="round" />

    {/* Access Permissions Tag */}
    <rect x="22" y="42" width="20" height="5" rx="2.5" fill="#ECFDF5" />
    <circle cx="26" cy="44.5" r="1.5" fill="#10B981" />
    <line x1="29" y1="44.5" x2="38" y2="44.5" stroke="#047857" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

/** B. Department Management */
export const AdminDepartmentVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Academic Organizational Hierarchy */}
    <rect x="22" y="10" width="20" height="12" rx="3" fill="#4338CA" />
    <rect x="25" y="14" width="14" height="2" rx="1" fill="#FFFFFF" />

    {/* Connector Lines */}
    <line x1="32" y1="22" x2="32" y2="32" stroke="#6366F1" strokeWidth="1.5" />
    <line x1="18" y1="32" x2="46" y2="32" stroke="#6366F1" strokeWidth="1.5" />
    <line x1="18" y1="32" x2="18" y2="38" stroke="#6366F1" strokeWidth="1.5" />
    <line x1="46" y1="32" x2="46" y2="38" stroke="#6366F1" strokeWidth="1.5" />

    {/* Sub-departments (CSE & EEE) */}
    <rect x="9" y="38" width="18" height="14" rx="3" fill="#EEF2FF" stroke="#C7D2FE" strokeWidth="1.2" />
    <rect x="13" y="42" width="10" height="2" rx="1" fill="#4338CA" />

    <rect x="37" y="38" width="18" height="14" rx="3" fill="#EEF2FF" stroke="#C7D2FE" strokeWidth="1.2" />
    <rect x="41" y="42" width="10" height="2" rx="1" fill="#4338CA" />
  </svg>
);

/** C. Course Management */
export const AdminCourseVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Course Catalog Card */}
    <rect x="10" y="12" width="44" height="40" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
    
    {/* Header Course Code Tag */}
    <rect x="15" y="18" width="18" height="6" rx="2" fill="#4338CA" />
    <text x="24" y="22.5" textAnchor="middle" fill="#FFFFFF" fontSize="4.5" fontWeight="bold" fontFamily="monospace">CSE-301</text>

    {/* Credit Badge */}
    <rect x="36" y="18" width="13" height="6" rx="2" fill="#FEF3C7" stroke="#FDE68A" strokeWidth="0.8" />
    <text x="42.5" y="22.5" textAnchor="middle" fill="#92400E" fontSize="4.5" fontWeight="bold">3.0 Cr</text>

    {/* Course Detail Lines */}
    <line x1="15" y1="30" x2="49" y2="30" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" />
    <line x1="15" y1="36" x2="43" y2="36" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" />
    
    {/* Semester Pin Tag */}
    <rect x="15" y="42" width="22" height="4" rx="2" fill="#F1F5F9" />
    <line x1="18" y1="44" x2="32" y2="44" stroke="#64748B" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

/** D. Syllabus Management */
export const AdminSyllabusVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Modular Units Structure */}
    <rect x="10" y="10" width="44" height="44" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />

    {/* Module 1: Midterm Scope */}
    <rect x="15" y="16" width="34" height="14" rx="4" fill="#EEF2FF" stroke="#C7D2FE" strokeWidth="1" />
    <rect x="18" y="20" width="14" height="2.5" rx="1" fill="#4338CA" />
    <rect x="36" y="19" width="10" height="4" rx="2" fill="#4F46E5" />
    <text x="41" y="22" textAnchor="middle" fill="#FFFFFF" fontSize="3" fontWeight="bold">MID</text>
    <line x1="18" y1="25" x2="32" y2="25" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />

    {/* Module 2: Final Scope */}
    <rect x="15" y="34" width="34" height="14" rx="4" fill="#FAF5FF" stroke="#E9D5FF" strokeWidth="1" />
    <rect x="18" y="38" width="14" height="2.5" rx="1" fill="#7C3AED" />
    <rect x="36" y="37" width="10" height="4" rx="2" fill="#7C3AED" />
    <text x="41" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="3" fontWeight="bold">FINAL</text>
    <line x1="18" y1="43" x2="32" y2="43" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

/** E. Student Overview */
export const AdminStudentVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Student Register Grid */}
    <rect x="10" y="10" width="44" height="44" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />

    {/* Total Student Metric Pill */}
    <rect x="15" y="15" width="34" height="8" rx="3" fill="#4338CA" />
    <text x="32" y="20.5" textAnchor="middle" fill="#FFFFFF" fontSize="5" fontWeight="bold">Active Students: 1,240</text>

    {/* Student Table Row 1 */}
    <rect x="15" y="27" width="34" height="6" rx="2" fill="#F8FAFC" />
    <circle cx="18.5" cy="30" r="1.5" fill="#10B981" />
    <line x1="23" y1="30" x2="35" y2="30" stroke="#475569" strokeWidth="1.2" strokeLinecap="round" />
    <rect x="41" y="28.5" width="6" height="3" rx="1" fill="#D1FAE5" />

    {/* Student Table Row 2 */}
    <rect x="15" y="36" width="34" height="6" rx="2" fill="#F8FAFC" />
    <circle cx="18.5" cy="39" r="1.5" fill="#6366F1" />
    <line x1="23" y1="39" x2="33" y2="39" stroke="#475569" strokeWidth="1.2" strokeLinecap="round" />
    <rect x="41" y="37.5" width="6" height="3" rx="1" fill="#E0E7FF" />

    {/* Student Table Row 3 */}
    <rect x="15" y="45" width="34" height="6" rx="2" fill="#F8FAFC" />
    <circle cx="18.5" cy="48" r="1.5" fill="#F59E0B" />
    <line x1="23" y1="48" x2="36" y2="48" stroke="#475569" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

/** F. AI Content Review (Draft -> Approved / Rejected) */
export const AdminAiReviewVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Pending Question Approval Card */}
    <rect x="8" y="10" width="48" height="44" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
    
    {/* Question Header Skeleton */}
    <rect x="13" y="16" width="22" height="3" rx="1.5" fill="#4338CA" />
    <rect x="13" y="22" width="34" height="2" rx="1" fill="#CBD5E1" />

    {/* Workflow Badges State */}
    <rect x="13" y="28" width="10" height="5" rx="2" fill="#64748B" />
    <text x="18" y="31.5" textAnchor="middle" fill="#FFFFFF" fontSize="3" fontWeight="bold">DRAFT</text>
    
    <path d="M26 30.5L30 30.5" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />

    <rect x="33" y="28" width="12" height="5" rx="2" fill="#10B981" />
    <text x="39" y="31.5" textAnchor="middle" fill="#FFFFFF" fontSize="3" fontWeight="bold">APPROVED</text>

    {/* Faculty Signature Seal */}
    <circle cx="43" cy="44" r="7" fill="#FEF2F2" stroke="#EF4444" strokeWidth="1" />
    <path d="M40 44L46 44" stroke="#EF4444" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

/** G. Administrative Dashboard */
export const AdminDashboardVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Main Administrative Control Station */}
    <rect x="8" y="10" width="48" height="44" rx="8" fill="#0F172A" stroke="#334155" strokeWidth="1.5" />
    <circle cx="14" cy="16" r="2" fill="#EF4444" />
    <circle cx="19" cy="16" r="2" fill="#F59E0B" />
    <circle cx="24" cy="16" r="2" fill="#10B981" />

    {/* Admin KPI Stat Blocks */}
    <rect x="13" y="22" width="16" height="12" rx="3" fill="#1E293B" />
    <rect x="16" y="25" width="7" height="2" rx="1" fill="#818CF8" />
    <rect x="16" y="29" width="10" height="2.5" rx="1" fill="#22D3EE" />

    <rect x="33" y="22" width="18" height="12" rx="3" fill="#1E293B" />
    <rect x="36" y="25" width="7" height="2" rx="1" fill="#A78BFA" />
    <rect x="36" y="29" width="12" height="2.5" rx="1" fill="#10B981" />

    {/* System Activity Meter */}
    <rect x="13" y="38" width="38" height="10" rx="3" fill="#1E293B" />
    <path d="M16 43L22 40L28 44L36 39L46 42" stroke="#22D3EE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);


/* =====================================================================
   5. STUDENT EXPERIENCES (6 EXPERIENCES)
   ===================================================================== */

/** A. Personalized Learning */
export const ExpPersonalizedVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Student Roadmap Track */}
    <rect x="8" y="10" width="48" height="44" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
    
    {/* Milestone 1 (Done) */}
    <circle cx="20" cy="22" r="4.5" fill="#10B981" />
    <path d="M18.5 22L19.5 23L21.5 21" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="round" />
    <line x1="28" y1="22" x2="48" y2="22" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round" />

    {/* Roadmap Connector */}
    <line x1="20" y1="26.5" x2="20" y2="35.5" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="2 2" />

    {/* Milestone 2 (Active Focus) */}
    <circle cx="20" cy="40" r="5" fill="#4338CA" stroke="#818CF8" strokeWidth="1.5" />
    <circle cx="20" cy="40" r="2" fill="#22D3EE" />
    <line x1="28" y1="40" x2="44" y2="40" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/** B. Smarter Exam Preparation */
export const ExpExamPrepVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Timed Exam Paper & Stopwatch */}
    <path d="M12 10H38L48 20V54H12V10Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
    <path d="M38 10V20H48" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />

    <line x1="18" y1="22" x2="30" y2="22" stroke="#4F46E5" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="18" y1="28" x2="42" y2="28" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" />
    <line x1="18" y1="34" x2="38" y2="34" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" />

    {/* Countdown Timer Badge */}
    <circle cx="44" cy="42" r="10" fill="#1E1B4B" stroke="#F43F5E" strokeWidth="1.5" />
    <path d="M44 37V42L47 44" stroke="#F43F5E" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

/** C. AI Learning Companion */
export const ExpAiCompanionVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Student Chat Prompt */}
    <rect x="22" y="12" width="32" height="14" rx="4" fill="#EEF2FF" stroke="#C7D2FE" strokeWidth="1" />
    <rect x="26" y="17" width="18" height="2" rx="1" fill="#4338CA" />
    <rect x="26" y="21" width="12" height="1.5" rx="0.75" fill="#818CF8" />

    {/* AI Response Bubble */}
    <rect x="10" y="30" width="34" height="22" rx="5" fill="#4338CA" />
    <circle cx="16" cy="37" r="2" fill="#22D3EE" />
    <line x1="21" y1="37" x2="38" y2="37" stroke="#A5B4FC" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="16" y1="43" x2="36" y2="43" stroke="#E0E7FF" strokeWidth="1.2" strokeLinecap="round" />
    <line x1="16" y1="47" x2="28" y2="47" stroke="#E0E7FF" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

/** D. Academic Progress */
export const ExpAcademicProgressVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Semester Completion Arc & Metric Badge */}
    <circle cx="32" cy="32" r="22" stroke="#F1F5F9" strokeWidth="4.5" />
    <circle
      cx="32"
      cy="32"
      r="22"
      stroke="#10B981"
      strokeWidth="4.5"
      strokeLinecap="round"
      strokeDasharray="138.2"
      strokeDashoffset="27.6"
      transform="rotate(-90 32 32)"
    />

    <text x="32" y="34" textAnchor="middle" fill="#0F172A" fontSize="9" fontWeight="extrabold" fontFamily="sans-serif">80%</text>
    <text x="32" y="42" textAnchor="middle" fill="#64748B" fontSize="4.5" fontWeight="bold">COMPLETE</text>
  </svg>
);

/** E. Learning Resources */
export const ExpResourcesVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Digital Stack with PDF Bookmark */}
    <rect x="10" y="32" width="44" height="20" rx="4" fill="#1E293B" stroke="#334155" strokeWidth="1.5" />
    <rect x="14" y="36" width="36" height="3" rx="1.5" fill="#38BDF8" />
    
    <rect x="16" y="12" width="32" height="16" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
    <rect x="20" y="16" width="8" height="4" rx="1" fill="#E11D48" />
    <text x="24" y="19" textAnchor="middle" fill="#FFFFFF" fontSize="3" fontWeight="bold">PDF</text>
    <line x1="20" y1="23" x2="42" y2="23" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

/** F. Achievement & Growth */
export const ExpAchievementVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Medal with Laurel Ribbon */}
    <circle cx="32" cy="24" r="12" fill="#F59E0B" stroke="#D97706" strokeWidth="1.5" />
    <polygon points="32,16 34.5,21 40,22 36,26 37,31.5 32,29 27,31.5 28,26 24,22 29.5,21" fill="#FFFFFF" />

    {/* Hanging Victory Ribbons */}
    <path d="M26 34L20 52L27 48L32 52L30 36" fill="#4338CA" />
    <path d="M38 34L44 52L37 48L32 52L34 36" fill="#312E81" />
  </svg>
);
