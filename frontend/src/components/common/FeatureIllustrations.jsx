import React from 'react';

/**
 * 1. Student Dashboard Visual
 * Mini SaaS dashboard window with top control dots, header metric, and live analytical bars.
 */
export const DashboardVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="db-bg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
        <stop stopColor="#4338CA" />
        <stop offset="1" stopColor="#312E81" />
      </linearGradient>
      <linearGradient id="db-bar-cyan" x1="0" y1="0" x2="0" y2="20" gradientUnits="userSpaceOnUse">
        <stop stopColor="#22D3EE" />
        <stop offset="1" stopColor="#06B6D4" />
      </linearGradient>
      <linearGradient id="db-bar-violet" x1="0" y1="0" x2="0" y2="24" gradientUnits="userSpaceOnUse">
        <stop stopColor="#A78BFA" />
        <stop offset="1" stopColor="#7C3AED" />
      </linearGradient>
    </defs>
    {/* Base Dashboard Window */}
    <rect x="4" y="8" width="56" height="48" rx="12" fill="url(#db-bg)" />
    <rect x="4.5" y="8.5" width="55" height="47" rx="11.5" stroke="#6366F1" strokeOpacity="0.4" />
    
    {/* Window Controls */}
    <circle cx="12" cy="16" r="2" fill="#F43F5E" />
    <circle cx="18" cy="16" r="2" fill="#FBBF24" />
    <circle cx="24" cy="16" r="2" fill="#10B981" />
    <line x1="32" y1="16" x2="52" y2="16" stroke="#818CF8" strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" />

    {/* Metric Card Inner */}
    <rect x="10" y="24" width="22" height="13" rx="4" fill="#1E1B4B" fillOpacity="0.7" />
    <rect x="13" y="27" width="10" height="2.5" rx="1" fill="#818CF8" />
    <rect x="13" y="32" width="16" height="3" rx="1" fill="#22D3EE" />

    {/* Live Metric Pulse Dot */}
    <circle cx="49" cy="27" r="3" fill="#10B981" fillOpacity="0.3" />
    <circle cx="49" cy="27" r="1.5" fill="#10B981" />

    {/* Mini Chart Bars */}
    <rect x="36" y="34" width="4" height="16" rx="2" fill="url(#db-bar-cyan)" />
    <rect x="43" y="28" width="4" height="22" rx="2" fill="url(#db-bar-violet)" />
    <rect x="50" y="38" width="4" height="12" rx="2" fill="#818CF8" />

    {/* Bottom Progress Line */}
    <rect x="10" y="44" width="22" height="4" rx="2" fill="#312E81" />
    <rect x="10" y="44" width="16" height="4" rx="2" fill="#6366F1" />
  </svg>
);

/**
 * 2. Authentication Visual
 * Premium security shield with dual gradient plating, keyhole, and glowing verification orb.
 */
export const AuthVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="auth-shield" x1="12" y1="6" x2="52" y2="58" gradientUnits="userSpaceOnUse">
        <stop stopColor="#6366F1" />
        <stop offset="1" stopColor="#4338CA" />
      </linearGradient>
      <linearGradient id="auth-plate" x1="16" y1="10" x2="48" y2="50" gradientUnits="userSpaceOnUse">
        <stop stopColor="#4F46E5" />
        <stop offset="1" stopColor="#312E81" />
      </linearGradient>
    </defs>
    {/* Ambient Glow */}
    <circle cx="32" cy="32" r="22" fill="#818CF8" fillOpacity="0.12" />

    {/* Outer Shield */}
    <path
      d="M32 6L49 13.5V29.5C49 41.5 41.8 52.3 32 56C22.2 52.3 15 41.5 15 29.5V13.5L32 6Z"
      fill="url(#auth-shield)"
    />
    {/* Inner Shield Plate */}
    <path
      d="M32 10.5L45 16.5V29C45 39 39.5 48 32 51.5C24.5 48 19 39 19 29V16.5L32 10.5Z"
      fill="url(#auth-plate)"
      stroke="#A5B4FC"
      strokeOpacity="0.3"
      strokeWidth="1.5"
    />

    {/* Modern Lock Padlock Mechanism */}
    <path
      d="M26 27V23C26 19.686 28.686 17 32 17C35.314 17 38 19.686 38 23V27"
      stroke="#E0E7FF"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <rect x="23" y="27" width="18" height="14" rx="4" fill="#EEF2FF" />
    <circle cx="32" cy="33" r="2" fill="#4338CA" />
    <path d="M32 35V38" stroke="#4338CA" strokeWidth="2" strokeLinecap="round" />

    {/* Verification Badge Check */}
    <circle cx="45" cy="44" r="7" fill="#10B981" />
    <path d="M42 44L44.2 46.2L48 42" stroke="#FFFFFF" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * 3. My Semester Visual
 * Academic calendar & semester planning matrix with active days and binder rings.
 */
export const SemesterVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="sem-bg" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FFFFFF" />
        <stop offset="1" stopColor="#EEF2FF" />
      </linearGradient>
    </defs>
    {/* Calendar Pad */}
    <rect x="8" y="12" width="48" height="44" rx="10" fill="url(#sem-bg)" stroke="#C7D2FE" strokeWidth="1.5" />
    <path d="M8 22H56" stroke="#E0E7FF" strokeWidth="1.5" />

    {/* Header Top Header Bar */}
    <rect x="8" y="12" width="48" height="10" rx="10" fill="#4F46E5" />
    <rect x="8" y="18" width="48" height="4" fill="#4F46E5" />

    {/* Binder Rings */}
    <rect x="18" y="7" width="4" height="9" rx="2" fill="#C7D2FE" stroke="#4338CA" strokeWidth="1.5" />
    <rect x="42" y="7" width="4" height="9" rx="2" fill="#C7D2FE" stroke="#4338CA" strokeWidth="1.5" />

    {/* Semester Tag in Header */}
    <rect x="23" y="14" width="18" height="5" rx="2.5" fill="#312E81" />
    <circle cx="26" cy="16.5" r="1" fill="#38BDF8" />
    <line x1="29" y1="16.5" x2="38" y2="16.5" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />

    {/* Grid Day Dots & Blocks */}
    <circle cx="17" cy="29" r="2.5" fill="#CBD5E1" />
    <circle cx="27" cy="29" r="2.5" fill="#CBD5E1" />
    <circle cx="37" cy="29" r="2.5" fill="#CBD5E1" />
    <circle cx="47" cy="29" r="2.5" fill="#CBD5E1" />

    <circle cx="17" cy="38" r="2.5" fill="#CBD5E1" />
    <rect x="23" y="34.5" width="8" height="7" rx="3" fill="#6366F1" />
    <circle cx="37" cy="38" r="2.5" fill="#06B6D4" />
    <circle cx="47" cy="38" r="2.5" fill="#CBD5E1" />

    <circle cx="17" cy="47" r="2.5" fill="#CBD5E1" />
    <circle cx="27" cy="47" r="2.5" fill="#CBD5E1" />
    <circle cx="37" cy="47" r="2.5" fill="#CBD5E1" />
    <rect x="43" y="43.5" width="8" height="7" rx="3" fill="#10B981" />
  </svg>
);

/**
 * 4. Course Detail Page Visual
 * Open academic textbook with layered chapter modules, bookmark ribbon, and code brackets.
 */
export const CourseDetailVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="cd-spine" x1="8" y1="12" x2="56" y2="52" gradientUnits="userSpaceOnUse">
        <stop stopColor="#4338CA" />
        <stop offset="1" stopColor="#312E81" />
      </linearGradient>
    </defs>
    {/* Book Pages Base */}
    <path
      d="M32 18C26 14 16 14 10 16V49C16 47 26 47 32 51C38 47 48 47 54 49V16C48 14 38 14 32 18Z"
      fill="url(#cd-spine)"
    />
    <path
      d="M32 18V51"
      stroke="#818CF8"
      strokeWidth="2"
      strokeLinecap="round"
    />

    {/* Left Page Module Lines */}
    <line x1="16" y1="23" x2="26" y2="23" stroke="#A5B4FC" strokeWidth="2" strokeLinecap="round" />
    <line x1="16" y1="29" x2="24" y2="29" stroke="#E0E7FF" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.7" />
    <line x1="16" y1="35" x2="26" y2="35" stroke="#E0E7FF" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.7" />
    <line x1="16" y1="41" x2="22" y2="41" stroke="#E0E7FF" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.7" />

    {/* Right Page Module Box / Tag */}
    <rect x="36" y="21" width="13" height="8" rx="2" fill="#22D3EE" fillOpacity="0.25" stroke="#22D3EE" strokeWidth="1" />
    <line x1="39" y1="25" x2="46" y2="25" stroke="#22D3EE" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="36" y1="34" x2="46" y2="34" stroke="#E0E7FF" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.7" />
    <line x1="36" y1="40" x2="44" y2="40" stroke="#E0E7FF" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.7" />

    {/* Bookmark Ribbon */}
    <path
      d="M30 11H34V26L32 24L30 26V11Z"
      fill="#F43F5E"
    />
  </svg>
);

/**
 * 5. Syllabus Tracking Visual
 * Dual concentric progress meters (Mid 72% & Final 45%) with central percentage badge.
 */
export const SyllabusVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Outer Track & Progress (Mid: 72%) */}
    <circle cx="32" cy="32" r="23" stroke="#EEF2FF" strokeWidth="4.5" />
    <circle
      cx="32"
      cy="32"
      r="23"
      stroke="#4F46E5"
      strokeWidth="4.5"
      strokeLinecap="round"
      strokeDasharray="144.5"
      strokeDashoffset="40.4"
      transform="rotate(-90 32 32)"
    />

    {/* Inner Track & Progress (Final: 45%) */}
    <circle cx="32" cy="32" r="16" stroke="#F3E8FF" strokeWidth="3.5" />
    <circle
      cx="32"
      cy="32"
      r="16"
      stroke="#9333EA"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeDasharray="100.5"
      strokeDashoffset="55.2"
      transform="rotate(-90 32 32)"
    />

    {/* Center Core Badge */}
    <circle cx="32" cy="32" r="10" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
    <path d="M28.5 32L31 34.5L36 29.5" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

    {/* Floating Indicator Dots */}
    <circle cx="49" cy="18" r="3" fill="#6366F1" />
    <circle cx="49" cy="18" r="1.5" fill="#FFFFFF" />
  </svg>
);

/**
 * 6. Practice Quiz Visual
 * Interactive question card with selected correct option and XP badge.
 */
export const PracticeQuizVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="quiz-card" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FFFFFF" />
        <stop offset="1" stopColor="#F8FAFC" />
      </linearGradient>
    </defs>
    {/* Quiz Card Base */}
    <rect x="8" y="10" width="48" height="46" rx="10" fill="url(#quiz-card)" stroke="#E2E8F0" strokeWidth="1.5" />

    {/* Question Header Skeleton */}
    <rect x="14" y="17" width="26" height="3" rx="1.5" fill="#4338CA" />
    <rect x="14" y="23" width="36" height="2" rx="1" fill="#94A3B8" />

    {/* Option 1: Unchecked */}
    <rect x="14" y="29" width="36" height="8" rx="4" fill="#F1F5F9" />
    <circle cx="19" cy="33" r="2.5" stroke="#94A3B8" strokeWidth="1.5" />
    <line x1="25" y1="33" x2="42" y2="33" stroke="#64748B" strokeWidth="1.5" strokeLinecap="round" />

    {/* Option 2: Correct Checked */}
    <rect x="14" y="41" width="36" height="9" rx="4" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.2" />
    <circle cx="19" cy="45.5" r="3" fill="#10B981" />
    <path d="M17.5 45.5L18.7 46.7L20.8 44.5" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
    <line x1="25" y1="45.5" x2="45" y2="45.5" stroke="#065F46" strokeWidth="1.5" strokeLinecap="round" />

    {/* Floating Instant XP Badge */}
    <rect x="42" y="6" width="16" height="10" rx="5" fill="#F59E0B" />
    <path d="M49 8.5L47.5 11H50.5L49 13.5" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * 7. Mock Test Engine Visual
 * Examination question paper with countdown timer badge and question palette nodes.
 */
export const MockTestVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Exam Paper Sheet */}
    <path d="M12 10H42L52 20V54H12V10Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
    {/* Folded Corner */}
    <path d="M42 10V20H52" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.5" />

    {/* Exam Lines */}
    <line x1="18" y1="20" x2="34" y2="20" stroke="#4F46E5" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="18" y1="27" x2="46" y2="27" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" />
    <line x1="18" y1="33" x2="44" y2="33" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" />
    <line x1="18" y1="39" x2="38" y2="39" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" />

    {/* Question Palette Bubbles at bottom */}
    <circle cx="21" cy="47" r="3" fill="#10B981" />
    <circle cx="29" cy="47" r="3" fill="#6366F1" />
    <circle cx="37" cy="47" r="3" fill="#F59E0B" />
    <circle cx="45" cy="47" r="3" fill="#E2E8F0" />

    {/* Floating Timer Badge */}
    <circle cx="45" cy="20" r="11" fill="#1E1B4B" stroke="#6366F1" strokeWidth="1.5" />
    <circle cx="45" cy="20" r="9" fill="#312E81" />
    <path d="M45 15V20L48 22" stroke="#22D3EE" strokeWidth="1.75" strokeLinecap="round" />
  </svg>
);

/**
 * 8. Previous Year Questions Visual
 * Stacked academic archival papers with semester stamps and verified model seal.
 */
export const PyqVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Bottom Layer Sheet */}
    <rect x="18" y="18" width="36" height="40" rx="4" fill="#E0E7FF" transform="rotate(6 18 18)" />
    {/* Middle Layer Sheet */}
    <rect x="13" y="14" width="36" height="40" rx="4" fill="#C7D2FE" transform="rotate(-3 13 14)" />
    {/* Top Sheet */}
    <rect x="14" y="10" width="36" height="42" rx="4" fill="#FFFFFF" stroke="#818CF8" strokeWidth="1.5" />

    {/* Header & University Exam Stamp */}
    <rect x="18" y="16" width="16" height="4" rx="1.5" fill="#4338CA" />
    <rect x="36" y="15" width="10" height="6" rx="2" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="0.8" />
    
    {/* Question Lines */}
    <line x1="18" y1="26" x2="44" y2="26" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="18" y1="31" x2="40" y2="31" stroke="#E2E8F0" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="18" y1="36" x2="44" y2="36" stroke="#E2E8F0" strokeWidth="1.5" strokeLinecap="round" />

    {/* Verified Official Seal */}
    <circle cx="42" cy="44" r="8" fill="#F59E0B" />
    <circle cx="42" cy="44" r="6" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="2 2" />
    <path d="M39.5 44L41.2 45.5L44.5 42.5" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * 9. AI Question Generator Visual
 * Generative neural sparkle node radiating prompt synthesis into an exam question card.
 */
export const AiQuestionGenVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="ai-q-grad" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
        <stop stopColor="#4338CA" />
        <stop offset="1" stopColor="#6366F1" />
      </linearGradient>
    </defs>
    {/* Ambient Ring */}
    <circle cx="32" cy="32" r="24" stroke="#C7D2FE" strokeWidth="1" strokeDasharray="3 3" />

    {/* Core Card */}
    <rect x="12" y="16" width="40" height="36" rx="8" fill="#FFFFFF" stroke="#818CF8" strokeWidth="1.5" />
    <rect x="17" y="22" width="20" height="3" rx="1.5" fill="#4F46E5" />
    <rect x="17" y="28" width="30" height="2" rx="1" fill="#CBD5E1" />
    
    {/* Generated MCQ options */}
    <rect x="17" y="34" width="28" height="5" rx="2" fill="#EEF2FF" />
    <circle cx="20" cy="36.5" r="1.5" fill="#4F46E5" />
    <rect x="17" y="42" width="28" height="5" rx="2" fill="#ECFDF5" />
    <circle cx="20" cy="44.5" r="1.5" fill="#10B981" />

    {/* Floating Giant AI Sparkle Diamond */}
    <circle cx="46" cy="16" r="10" fill="url(#ai-q-grad)" />
    <path
      d="M46 10L47.5 14.5L52 16L47.5 17.5L46 22L44.5 17.5L40 16L44.5 14.5L46 10Z"
      fill="#FFFFFF"
    />
  </svg>
);

/**
 * 10. AI Assistant Visual
 * Duotone dialog interface with user prompt bubble, AI response bubble, and neural activity wave.
 */
export const AiAssistantVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="ai-bot-bg" x1="12" y1="20" x2="52" y2="52" gradientUnits="userSpaceOnUse">
        <stop stopColor="#6366F1" />
        <stop offset="1" stopColor="#4338CA" />
      </linearGradient>
    </defs>
    {/* Student User Chat Bubble (Top Right) */}
    <path
      d="M26 12H46C49.314 12 52 14.686 52 18V26C52 29.314 49.314 32 46 32H40L34 36V32H26C22.686 32 20 29.314 20 26V18C20 14.686 22.686 12 26 12Z"
      fill="#EEF2FF"
      stroke="#C7D2FE"
      strokeWidth="1.5"
    />
    <rect x="26" y="18" width="20" height="2.5" rx="1" fill="#818CF8" />
    <rect x="26" y="24" width="14" height="2" rx="1" fill="#A5B4FC" />

    {/* AI Assistant Chat Bubble (Bottom Left) */}
    <path
      d="M18 26H38C41.314 26 44 28.686 44 32V42C44 45.314 41.314 48 38 48H26L20 53V48H18C14.686 48 12 45.314 12 42V32C12 28.686 14.686 26 18 26Z"
      fill="url(#ai-bot-bg)"
    />
    
    {/* AI Brain Pulse & Dots */}
    <circle cx="21" cy="37" r="2.5" fill="#22D3EE" />
    <circle cx="28" cy="37" r="2.5" fill="#38BDF8" />
    <circle cx="35" cy="37" r="2.5" fill="#FFFFFF" />

    {/* Sparkle Badge on AI */}
    <circle cx="12" cy="24" r="5" fill="#22D3EE" />
    <path d="M12 21L12.7 23.3L15 24L12.7 24.7L12 27L11.3 24.7L9 24L11.3 23.3L12 21Z" fill="#042F2E" />
  </svg>
);

/**
 * 11. AI Answer Evaluation Visual
 * Assessment scorecard with 8.5/10 grading ring, strength tags, and feedback spark.
 */
export const AiAnswerEvalVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Evaluation Sheet */}
    <rect x="10" y="8" width="44" height="48" rx="8" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />

    {/* Header line */}
    <rect x="15" y="14" width="18" height="3" rx="1.5" fill="#4338CA" />

    {/* Criteria Tags */}
    <rect x="15" y="21" width="18" height="5" rx="2" fill="#ECFDF5" />
    <circle cx="18" cy="23.5" r="1.5" fill="#10B981" />
    <line x1="22" y1="23.5" x2="30" y2="23.5" stroke="#047857" strokeWidth="1.5" strokeLinecap="round" />

    <rect x="15" y="29" width="18" height="5" rx="2" fill="#FEF3C7" />
    <circle cx="18" cy="31.5" r="1.5" fill="#F59E0B" />
    <line x1="22" y1="31.5" x2="29" y2="31.5" stroke="#B45309" strokeWidth="1.5" strokeLinecap="round" />

    {/* Feedback Bar */}
    <rect x="15" y="42" width="34" height="6" rx="3" fill="#F1F5F9" />
    <rect x="15" y="42" width="28" height="6" rx="3" fill="#10B981" />

    {/* Large Score Circular Badge */}
    <circle cx="42" cy="25" r="12" fill="#1E1B4B" stroke="#10B981" strokeWidth="2" />
    <text x="42" y="28" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold" fontFamily="sans-serif">8.5</text>
  </svg>
);

/**
 * 12. Weak Topic Analysis Visual
 * Diagnostic bar chart with an identified weak topic dipping into the alert zone with a crosshair marker.
 */
export const WeakTopicVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Chart Board Background */}
    <rect x="8" y="10" width="48" height="46" rx="10" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />

    {/* Target Baseline Threshold */}
    <line x1="12" y1="26" x2="52" y2="26" stroke="#94A3B8" strokeWidth="1" strokeDasharray="2 2" strokeOpacity="0.8" />

    {/* Strong Bar (Emerald) */}
    <rect x="16" y="20" width="7" height="28" rx="2.5" fill="#10B981" />

    {/* Average Bar (Indigo) */}
    <rect x="27" y="28" width="7" height="20" rx="2.5" fill="#6366F1" />

    {/* Weak Bar (Rose Warning) */}
    <rect x="38" y="38" width="7" height="10" rx="2.5" fill="#F43F5E" />

    {/* Warning Crosshair Marker over Weak Bar */}
    <circle cx="41.5" cy="22" r="7" fill="#FFF1F2" stroke="#F43F5E" strokeWidth="1.5" />
    <line x1="41.5" y1="18" x2="41.5" y2="26" stroke="#F43F5E" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="37.5" y1="22" x2="45.5" y2="22" stroke="#F43F5E" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

/**
 * 13. Study Planner Visual
 * Daily schedule matrix with time-slot badges, hourly blocks, and check milestones.
 */
export const StudyPlanVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="plan-block-1" x1="22" y1="21" x2="50" y2="21" gradientUnits="userSpaceOnUse">
        <stop stopColor="#6366F1" />
        <stop offset="1" stopColor="#818CF8" />
      </linearGradient>
    </defs>
    {/* Planner Board Base */}
    <rect x="8" y="8" width="48" height="48" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
    <rect x="8" y="8" width="48" height="8" rx="10" fill="#4338CA" />
    <rect x="8" y="12" width="48" height="4" fill="#4338CA" />

    {/* Time Slot 09:00 */}
    <text x="12" y="26" fill="#94A3B8" fontSize="6" fontWeight="bold" fontFamily="monospace">09:00</text>
    <rect x="24" y="20" width="28" height="9" rx="3" fill="url(#plan-block-1)" />
    <line x1="28" y1="24.5" x2="44" y2="24.5" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />

    {/* Time Slot 11:30 */}
    <text x="12" y="38" fill="#94A3B8" fontSize="6" fontWeight="bold" fontFamily="monospace">11:30</text>
    <rect x="24" y="32" width="28" height="9" rx="3" fill="#22D3EE" />
    <line x1="28" y1="36.5" x2="40" y2="36.5" stroke="#0E7490" strokeWidth="1.5" strokeLinecap="round" />

    {/* Time Slot 15:00 Completed Check */}
    <text x="12" y="50" fill="#94A3B8" fontSize="6" fontWeight="bold" fontFamily="monospace">15:00</text>
    <rect x="24" y="44" width="28" height="8" rx="3" fill="#ECFDF5" stroke="#10B981" strokeWidth="1" />
    <path d="M28 48L29.5 49.5L33 46" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="36" y1="48" x2="46" y2="48" stroke="#047857" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

/**
 * 14. PDF Tutor Visual
 * PDF lecture slide document with red badge, text indexing, and grounded citation bubble [P.14].
 */
export const PdfTutorVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Document Paper with Fold */}
    <path d="M12 8H38L50 20V54H12V8Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
    <path d="M38 8V20H50" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />

    {/* Red PDF Badge */}
    <rect x="16" y="14" width="15" height="7" rx="2" fill="#E11D48" />
    <text x="23.5" y="19" textAnchor="middle" fill="#FFFFFF" fontSize="5" fontWeight="bold" fontFamily="sans-serif">PDF</text>

    {/* Document text skeleton */}
    <line x1="16" y1="26" x2="42" y2="26" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" />
    <line x1="16" y1="31" x2="38" y2="31" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" />
    <line x1="16" y1="36" x2="44" y2="36" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" />

    {/* Grounded RAG Citation Pin */}
    <rect x="20" y="42" width="28" height="12" rx="4" fill="#1E1B4B" stroke="#38BDF8" strokeWidth="1" />
    <circle cx="26" cy="48" r="2" fill="#38BDF8" />
    <text x="37" y="50" textAnchor="middle" fill="#E0F2FE" fontSize="6.5" fontWeight="bold" fontFamily="monospace">[P.14]</text>
  </svg>
);

/**
 * 15. Resources Visual
 * Curated learning stack with video lecture player chip, article markdown doc, and textbook.
 */
export const ResourcesVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Textbook base */}
    <rect x="10" y="34" width="44" height="18" rx="4" fill="#312E81" stroke="#4338CA" strokeWidth="1.5" />
    <rect x="14" y="37" width="36" height="3" rx="1.5" fill="#818CF8" />
    <rect x="14" y="43" width="24" height="2" rx="1" fill="#C7D2FE" />

    {/* Video Lecture Chip */}
    <rect x="14" y="12" width="36" height="18" rx="5" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
    <rect x="16" y="14" width="32" height="14" rx="4" fill="#EEF2FF" />
    <circle cx="32" cy="21" r="5" fill="#4F46E5" />
    <polygon points="31,19 35,21 31,23" fill="#FFFFFF" />

    {/* Curated Star Ribbon */}
    <circle cx="48" cy="14" r="5" fill="#F59E0B" />
    <path d="M48 11.5L49 13.5L51 14L49.5 15.2L50 17.5L48 16.5L46 17.5L46.5 15.2L45 14L47 13.5L48 11.5Z" fill="#FFFFFF" />
  </svg>
);

/**
 * 16. Leaderboard Visual
 * Tiered podium steps with gold #1 championship trophy and laurel victory stars.
 */
export const LeaderboardVisual = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="pod-gold" x1="24" y1="8" x2="40" y2="28" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FBBF24" />
        <stop offset="1" stopColor="#D97706" />
      </linearGradient>
    </defs>
    {/* Podium Steps */}
    {/* Rank 2 (Left) */}
    <rect x="10" y="34" width="14" height="20" rx="3" fill="#E2E8F0" />
    <text x="17" y="47" textAnchor="middle" fill="#64748B" fontSize="9" fontWeight="bold">2</text>

    {/* Rank 1 (Center) */}
    <rect x="25" y="26" width="14" height="28" rx="3" fill="#4F46E5" />
    <text x="32" y="41" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="bold">1</text>

    {/* Rank 3 (Right) */}
    <rect x="40" y="38" width="14" height="16" rx="3" fill="#CBD5E1" />
    <text x="47" y="49" textAnchor="middle" fill="#64748B" fontSize="9" fontWeight="bold">3</text>

    {/* Gold Trophy on #1 Podium */}
    <path
      d="M27 10H37V16C37 18.761 34.761 21 32 21C29.239 21 27 18.761 27 16V10Z"
      fill="url(#pod-gold)"
    />
    {/* Handles */}
    <path d="M27 12H24C23 12 22 13 22 14C22 16 24 17 27 17" stroke="#D97706" strokeWidth="1.2" />
    <path d="M37 12H40C41 12 42 13 42 14C42 16 40 17 37 17" stroke="#D97706" strokeWidth="1.2" />
    {/* Trophy Stem & Base */}
    <rect x="30.5" y="21" width="3" height="3" fill="#B45309" />
    <rect x="29" y="24" width="6" height="2" rx="1" fill="#B45309" />
  </svg>
);
