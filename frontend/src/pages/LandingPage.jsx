import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  GraduationCap, ArrowRight, Sparkles, BookOpen, BrainCircuit,
  FileText, Target, BarChart3, Zap, ShieldCheck, Trophy, Calendar,
  Users, CheckCircle2, ChevronDown, ChevronUp, Star, TrendingDown,
  FileQuestion, Library, LayoutDashboard, Bot, FolderOpen,
  Upload, FlaskConical, Layers, Clock, Award, Cpu, Route, Code2,
  Mail, Github, Linkedin, Twitter, UserCheck, GalleryHorizontalEnd,
  Lightbulb, Flame, Bell, Map, Users2, ChevronRight, Lock, Eye,
  Search, Filter, Check, HelpCircle, ArrowUpRight
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';
import { LandingNavbar } from '../components/common/LandingNavbar';
import {
  DashboardVisual,
  AuthVisual,
  SemesterVisual,
  CourseDetailVisual,
  SyllabusVisual,
  PracticeQuizVisual,
  MockTestVisual,
  PyqVisual,
  AiQuestionGenVisual,
  AiAssistantVisual,
  AiAnswerEvalVisual,
  WeakTopicVisual,
  StudyPlanVisual,
  PdfTutorVisual,
  ResourcesVisual,
  LeaderboardVisual
} from '../components/common/FeatureIllustrations';
import {
  // Section 16: Platform Advantages
  AdvantageAllInOneVisual,
  AdvantageAiExamVisual,
  AdvantageSyllabusVisual,
  AdvantageStudyPlanVisual,
  AdvantageAnalyticsVisual,
  AdvantageResourcesVisual,
  // Section 18: Multiple Disciplines
  DeptCseVisual,
  DeptEeeVisual,
  DeptCceVisual,
  DeptEteVisual,
  DeptBbaVisual,
  DeptQsisVisual,
  // Section 19: Future Horizon
  FutureGamificationVisual,
  FutureNotificationVisual,
  FutureStreakCalendarVisual,
  FutureAiRecommendVisual,
  FutureCommunityVisual,
  // Section 15: Faculty & Admin
  AdminFacultyVisual,
  AdminDepartmentVisual,
  AdminCourseVisual,
  AdminSyllabusVisual,
  AdminStudentVisual,
  AdminAiReviewVisual,
  AdminDashboardVisual,
  // Section 17: Student Experiences
  ExpPersonalizedVisual,
  ExpExamPrepVisual,
  ExpAiCompanionVisual,
  ExpAcademicProgressVisual,
  ExpResourcesVisual,
  ExpAchievementVisual
} from '../components/common/SectionIllustrations';

/* ─────────────────── In-View Observer Hook ─────────────────── */
const useInView = (threshold = 0.12) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
};

const FadeIn = ({ children, delay = 0, className = '' }) => {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-7'
        } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

/* ─────────────────── Animated Counter ─────────────────── */
const Counter = ({ target, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const [ref, inView] = useInView(0.4);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1400;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start = Math.min(start + step, target);
      setCount(Math.floor(start));
      if (start >= target) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);
  return <span ref={ref}>{count}{suffix}</span>;
};

/* ─────────────────── FAQ Accordion Item ─────────────────── */
const FAQItem = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-slate-200/90 dark:border-slate-800 rounded-2xl overflow-hidden transition-all bg-white dark:bg-slate-900/80 shadow-sm">
      <button
        type="button"
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-slate-50/80 dark:hover:bg-slate-800/60 transition-colors cursor-pointer"
        onClick={() => setOpen(o => !o)}
      >
        <span className="font-semibold text-sm sm:text-base text-slate-900 dark:text-slate-100">{q}</span>
        <div className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors shrink-0 ${open ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'}`}>
          {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </div>
      </button>
      {open && (
        <div className="px-6 pb-5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800/80 pt-4">
          {a}
        </div>
      )}
    </div>
  );
};

/* ─────────────────── Mock Data for Recharts ─────────────────── */
const performanceChartData = [
  { week: 'W1', score: 62, target: 70 },
  { week: 'W2', score: 68, target: 72 },
  { week: 'W3', score: 74, target: 75 },
  { week: 'W4', score: 71, target: 78 },
  { week: 'W5', score: 82, target: 80 },
  { week: 'W6', score: 88, target: 82 },
];

const topicAccuracyData = [
  { topic: 'Linked List', accuracy: 88, status: 'Strong' },
  { topic: 'Stacks & Queues', accuracy: 84, status: 'Strong' },
  { topic: 'Tree Traversals', accuracy: 72, status: 'Average' },
  { topic: 'Sorting Algos', accuracy: 68, status: 'Average' },
  { topic: 'Graph Shortest Path', accuracy: 46, status: 'Weak' },
  { topic: 'BST Deletions', accuracy: 42, status: 'Weak' },
];

/* ═══════════════════════════════════════════════════════════════
   MAIN LANDING PAGE COMPONENT
═══════════════════════════════════════════════════════════════ */
export const LandingPage = () => {

  /* PYQ Interactive Filter State for Section 14 Preview */
  const [selectedDept, setSelectedDept] = useState('CSE');
  const [selectedExamType, setSelectedExamType] = useState('mid');

  /* ── 16 Core Features with Custom Visual Illustrations (Section 7) ── */
  const coreFeatures = [
    {
      to: '/dashboard',
      tag: 'CORE WORKSPACE',
      Visual: DashboardVisual,
      title: 'Student Dashboard',
      desc: 'Centralized semester hub tracking enrolled courses, syllabus progress, test metrics, and quick action cards.',
    },
    {
      to: '/login',
      tag: 'SECURITY & ACCESS',
      Visual: AuthVisual,
      title: 'Authentication',
      desc: 'Secure Firebase authentication supporting email/password and Google 1-click sign-in with role-based routing.',
    },
    {
      to: '/my-semester',
      tag: 'SEMESTER PLAN',
      Visual: SemesterVisual,
      title: 'My Semester',
      desc: 'Course catalog and enrollment overview grouped by active semester, department codes, and credit hours.',
    },
    {
      to: '/courses',
      tag: 'LEARNING MODULES',
      Visual: CourseDetailVisual,
      title: 'Course Detail Page',
      desc: 'Interactive module accordions with topic completion checkboxes, learning objectives, and resource shortcuts.',
    },
    {
      to: '/my-semester',
      tag: 'EXAM PROGRESS',
      Visual: SyllabusVisual,
      title: 'Syllabus Tracking',
      desc: 'Independent Mid-semester (72%) and Final-semester (45%) progress meters ensuring comprehensive exam coverage.',
    },
    {
      to: '/practice',
      tag: 'TOPIC PRACTICE',
      Visual: PracticeQuizVisual,
      title: 'Practice Quiz',
      desc: 'Topic-wise practice sets featuring MCQs, short conceptual questions, and long essay prompts with model answers.',
    },
    {
      to: '/mock-tests',
      tag: 'EXAM SIMULATION',
      Visual: MockTestVisual,
      title: 'Mock Test Engine',
      desc: 'Timed simulated exams with an interactive question palette, mark-for-review tags, and instant score summaries.',
    },
    {
      to: '/pyqs',
      tag: 'ARCHIVAL PAPERS',
      Visual: PyqVisual,
      title: 'Previous Year Questions',
      desc: 'Curated archive of previous semester exam papers filterable by department, course, year, and exam term.',
    },
    {
      to: '/ai-question-gen',
      tag: 'AI GENERATOR',
      Visual: AiQuestionGenVisual,
      title: 'AI Question Generator',
      desc: 'Generate customized MCQ, Short, and Long questions tailored to topic, exam term, and difficulty level.',
    },
    {
      to: '/acadex-ai',
      tag: 'AI STUDY ASSISTANT',
      Visual: AiAssistantVisual,
      title: 'AI Assistant',
      desc: 'Get academic explanations, understand difficult concepts, and receive personalized study guidance 24/7.',
    },
    {
      to: '/practice',
      tag: 'AI EVALUATION',
      Visual: AiAnswerEvalVisual,
      title: 'AI Answer Evaluation',
      desc: 'Evaluate written answers, receive scores out of 10, identify missing points, and review model answer comparisons.',
    },
    {
      to: '/weak-topics',
      tag: 'DIAGNOSTICS',
      Visual: WeakTopicVisual,
      title: 'Weak Topic Analysis',
      desc: 'Automated classification of Strong, Average, and Weak subjects based on quiz accuracy and historical attempts.',
    },
    {
      to: '/study-plan',
      tag: 'SMART SCHEDULE',
      Visual: StudyPlanVisual,
      title: 'Study Planner',
      desc: 'Personalized daily revision planner calibrated against upcoming exam dates and daily available study hours.',
    },
    {
      to: '/pdf-tutor',
      tag: 'RAG TUTOR',
      Visual: PdfTutorVisual,
      title: 'PDF Tutor (RAG)',
      desc: 'Upload course PDFs or lecture slides and chat with grounded context retrieval and exact page citations.',
    },
    {
      to: '/resources',
      tag: 'RESOURCE LIBRARY',
      Visual: ResourcesVisual,
      title: 'Resources Library',
      desc: 'Curated video lectures, lecture notes, textbook chapters, and documentation organized by syllabus topics.',
    },
    {
      to: '/leaderboard',
      tag: 'ACHIEVEMENT',
      Visual: LeaderboardVisual,
      title: 'Leaderboard',
      desc: 'Peer performance ranking celebrating active study streaks, quiz high scores, and topic mastery points.',
    },
  ];

  /* ── 10 FAQs (Section 20) ────────────────────────────────── */
  const faqs = [
    {
      q: 'What is Acadex?',
      a: 'Acadex is a modern SaaS academic tracking and exam preparation platform designed for Computer Science & Engineering (CSE) and other engineering disciplines. It combines syllabus tracking, independent Mid & Final progress metrics, AI-assisted study tools, previous year questions, and simulated mock exams in one unified workspace.'
    },
    {
      q: 'Who can use Acadex?',
      a: 'Acadex is built primarily for university undergraduate students enrolled in engineering and academic programs (such as CSE, EEE, CCE, ETE, BBA, and QSIS). Academic faculty and administrators also have a dedicated Admin Portal for managing courses, syllabi, and learning resources.'
    },
    {
      q: 'How does syllabus tracking work?',
      a: 'Each enrolled course displays a structured module breakdown with topic-level checkboxes. The system maintains independent progress tracking for Mid-semester (e.g. 72%) and Final-semester (e.g. 45%) exams, allowing students to focus on the exact scope required for upcoming assessments.'
    },
    {
      q: 'What is Acadex AI Assistant?',
      a: 'Acadex AI Assistant is an interactive, on-demand study partner trained to break down complex engineering concepts, explain algorithmic edge cases, provide step-by-step problem resolutions, and recommend focused study strategies.'
    },
    {
      q: 'Can I generate questions using AI?',
      a: 'Yes. The AI Question Generator enables students to generate topic-targeted practice questions across MCQ, Short Answer, and Long Essay formats, complete with model answers, key points, and explanations tailored by difficulty level.'
    },
    {
      q: 'How does AI Answer Evaluation work?',
      a: 'When you submit a written answer to a practice prompt, the AI Answer Evaluator assesses your response against a technical model rubric. It awards a score out of 10 and delivers constructive feedback highlighting strengths, missing technical keywords, and suggested improvements.'
    },
    {
      q: 'Can I upload PDF files?',
      a: 'Yes. The PDF Tutor (RAG Engine) allows students to upload syllabus documents, lecture slides, or textbooks. The system extracts and chunks document text so you can ask contextual questions and receive answers cited with exact page references.'
    },
    {
      q: 'Which departments are supported?',
      a: 'Currently, Acadex supports Computer Science & Engineering (CSE), Electrical & Electronic Engineering (EEE), Computer & Communication Engineering (CCE), Electronics & Telecommunication Engineering (ETE), Business Administration (BBA), and Quranic Sciences & Islamic Studies (QSIS).'
    },
    {
      q: 'Does Acadex have an Admin Portal?',
      a: 'Yes. Authorized faculty and administrators can access the protected /admin/dashboard workspace to manage courses, configure syllabi, upload previous year questions, curate resources, and review AI-generated questions through a Draft → Approved / Rejected workflow.'
    },
    {
      q: 'How can I create an account?',
      a: 'Click "Get Started Free" at the top right of this page. You can register using your email and password, or sign in instantly with your Google account. Your student workspace and course tracking dashboard will be initialized immediately.'
    },
  ];

  /* ── Filtered PYQs for Section 14 Preview ────────────────── */
  const samplePyqs = [
    { id: 1, dept: 'CSE', course: 'CSE-301 Data Structures', sem: 5, term: 'mid', year: 'Autumn 2024', qText: 'Explain the balancing mechanism of AVL Trees with single and double rotation examples.', marks: 10 },
    { id: 2, dept: 'CSE', course: 'CSE-303 Computer Networks', sem: 5, term: 'mid', year: 'Spring 2024', qText: 'Compare Go-Back-N and Selective Repeat ARQ protocols regarding window size and buffer overhead.', marks: 8 },
    { id: 3, dept: 'CSE', course: 'CSE-307 Database Systems', sem: 5, term: 'final', year: 'Autumn 2023', qText: 'Demonstrate B+ Tree index insertion and explain how node splits preserve search efficiency.', marks: 12 },
    { id: 4, dept: 'EEE', course: 'EEE-201 Electric Circuits', sem: 4, term: 'mid', year: 'Spring 2024', qText: 'Derive Thevenin and Norton equivalent models for active two-port DC networks.', marks: 10 },
    { id: 5, dept: 'CCE', course: 'CCE-305 Digital Signal Processing', sem: 6, term: 'mid', year: 'Autumn 2024', qText: 'Compute the 4-point Discrete Fourier Transform (DFT) using the Radix-2 FFT decimation-in-time algorithm.', marks: 10 },
  ];

  const displayedPyqs = samplePyqs.filter(p => p.dept === selectedDept && p.term === selectedExamType);

  return (
    <div id="home" className="min-h-screen bg-[#F8F7FF] dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans selection:bg-indigo-600 selection:text-white transition-colors duration-200">
      <LandingNavbar />

      {/* ══════════════════════════════════════════════════════════
          SECTION 5: HERO SECTION
      ══════════════════════════════════════════════════════════ */}
      <section className="relative pt-6 pb-20 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-80 bg-gradient-to-r from-indigo-500/15 via-violet-500/15 to-cyan-500/10 blur-3xl -z-10 rounded-full pointer-events-none" />

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Column: Hero Text */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <FadeIn>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-indigo-200/80 dark:border-indigo-800/70 shadow-sm">
                <span className="flex h-2 w-2 rounded-full bg-indigo-600 animate-pulse" />
                <span className="text-xs font-bold text-indigo-700 dark:text-indigo-300">
                  Acadex AI • Smart Academic System
                </span>
              </div>
            </FadeIn>

            <FadeIn delay={100}>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-[1.12]">
                Your Academic Journey,{' '}
                <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-800 dark:from-indigo-400 dark:via-violet-400 dark:to-cyan-300 bg-clip-text text-transparent">
                  Smarter with AI.
                </span>
              </h1>
            </FadeIn>

            <FadeIn delay={200}>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl mx-auto lg:mx-0 font-normal">
                Track your syllabus, prepare for exams, evaluate your answers, and master every semester with your personal AI-powered academic companion.
              </p>
            </FadeIn>

            <FadeIn delay={300}>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                <Link
                  to="/register"
                  className="px-7 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-xl shadow-indigo-600/25 hover:shadow-indigo-600/35 transition-all hover:-translate-y-0.5 flex items-center gap-2"
                >
                  Get Started Free <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#features"
                  className="px-7 py-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 text-slate-800 dark:text-slate-200 font-bold text-sm shadow-sm transition-all hover:bg-slate-50 dark:hover:bg-slate-800/80"
                >
                  Explore Features
                </a>
              </div>
            </FadeIn>

            <FadeIn delay={400}>
              <div className="pt-4 flex items-center justify-center lg:justify-start gap-6 text-xs text-slate-500 dark:text-slate-400 font-medium">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Free Student Access</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-indigo-500" />
                  <span>Independent Mid & Final Metrics</span>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right Column: Realistic Acadex Student Dashboard Preview */}
          <div className="lg:col-span-6 relative">

            {/* Floating Mini Card 1: AI Question Generated */}
            <div className="absolute -top-4 -left-4 sm:-left-6 z-20 hidden sm:flex items-center gap-3 bg-white/95 dark:bg-slate-800/95 backdrop-blur-md px-4 py-3 rounded-2xl shadow-xl border border-indigo-100 dark:border-indigo-900/60 animate-bounce" style={{ animationDuration: '4s' }}>
              <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">AI Question Generated</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">3 MCQs on Binary Trees</p>
              </div>
            </div>

            {/* Floating Mini Card 2: Mock Test Completed */}
            <div className="absolute -bottom-5 right-2 sm:right-6 z-20 hidden sm:flex items-center gap-3 bg-white/95 dark:bg-slate-800/95 backdrop-blur-md px-4 py-3 rounded-2xl shadow-xl border border-emerald-100 dark:border-emerald-900/60 animate-bounce" style={{ animationDuration: '4.5s', animationDelay: '1s' }}>
              <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                <Trophy className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">Mock Test Completed</p>
                <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">Score: 84/100 (Grade A)</p>
              </div>
            </div>

            {/* Floating Mini Card 3: Study Progress Updated */}
            <div className="absolute top-1/2 -right-4 translate-y-8 z-20 hidden md:flex items-center gap-2.5 bg-white/95 dark:bg-slate-800/95 backdrop-blur-md px-3.5 py-2.5 rounded-2xl shadow-lg border border-violet-100 dark:border-violet-900/60">
              <Zap className="w-4 h-4 text-amber-500 fill-amber-500" />
              <span className="text-[11px] font-bold text-slate-700 dark:text-slate-200">Study Progress Updated</span>
            </div>

            {/* Main Realistic Student Dashboard Interface */}
            <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">

              {/* Window Header Bar */}
              <div className="px-5 py-3.5 bg-slate-100/80 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-400/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-400/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 text-xs font-mono font-medium text-slate-500 dark:text-slate-400">acadex.app/dashboard</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Active Session
                  </span>
                </div>
              </div>

              {/* Dashboard Internal Body */}
              <div className="p-5 sm:p-6 space-y-5">

                {/* Greeting & Active Semester */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                      Semester 5 • CSE
                    </span>
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                      Welcome back, Student
                    </h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 text-xs font-bold border border-indigo-100 dark:border-indigo-900">
                      6 Enrolled Courses
                    </span>
                  </div>
                </div>

                {/* Progress Indicators Grid */}
                <div className="grid grid-cols-2 gap-3.5">
                  <div className="p-3.5 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/60 space-y-1.5">
                    <div className="flex justify-between items-center text-xs font-semibold">
                      <span className="text-slate-600 dark:text-slate-300">Midterm Progress</span>
                      <span className="text-indigo-600 dark:text-indigo-400 font-extrabold text-sm">72%</span>
                    </div>
                    <div className="w-full h-2 bg-indigo-100 dark:bg-indigo-900/60 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-600 rounded-full w-[72%]" />
                    </div>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">18 of 25 Mid topics mastered</p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-violet-50/70 dark:bg-violet-950/30 border border-violet-100 dark:border-violet-900/60 space-y-1.5">
                    <div className="flex justify-between items-center text-xs font-semibold">
                      <span className="text-slate-600 dark:text-slate-300">Final Exam Progress</span>
                      <span className="text-violet-600 dark:text-violet-400 font-extrabold text-sm">45%</span>
                    </div>
                    <div className="w-full h-2 bg-violet-100 dark:bg-violet-900/60 rounded-full overflow-hidden">
                      <div className="h-full bg-violet-600 rounded-full w-[45%]" />
                    </div>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">16 of 35 Final topics mastered</p>
                  </div>
                </div>

                {/* Course Row Previews */}
                <div className="space-y-2.5">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                    <div className="space-y-0.5">
                      <p className="font-bold text-slate-900 dark:text-white">CSE-301 Data Structures</p>
                      <p className="text-[10px] text-slate-500">Upcoming: Graph Algorithms Quiz</p>
                    </div>
                    <div className="text-right">
                      <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 text-[10px] font-bold">
                        Mid: 80%
                      </span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                    <div className="space-y-0.5">
                      <p className="font-bold text-slate-900 dark:text-white">CSE-303 Computer Networks</p>
                      <p className="text-[10px] text-amber-600 dark:text-amber-400 font-medium">Upcoming Mid Exam: 5 Days Left</p>
                    </div>
                    <div className="text-right">
                      <span className="px-2 py-0.5 rounded bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 text-[10px] font-bold">
                        Mid: 68%
                      </span>
                    </div>
                  </div>
                </div>

                {/* AI Assistant Preview Snippet */}
                <div className="p-3.5 rounded-2xl bg-gradient-to-r from-indigo-900 to-violet-950 text-white space-y-1.5 shadow-md">
                  <div className="flex items-center gap-2 text-indigo-300 text-xs font-bold">
                    <Bot className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Acadex AI Study Recommendation</span>
                  </div>
                  <p className="text-[11px] text-slate-200 leading-snug">
                    "Your quiz accuracy in <strong>Binary Search Trees</strong> is 42%. Review the 3 model questions before tomorrow's test."
                  </p>
                </div>

              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 6: PLATFORM STATISTICS
      ══════════════════════════════════════════════════════════ */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 border-y border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

          <FadeIn delay={50}>
            <div className="space-y-1.5">
              <p className="text-4xl sm:text-5xl font-extrabold text-indigo-600 dark:text-indigo-400">
                <Counter target={17} suffix="+" />
              </p>
              <p className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400">
                Student Portal Pages
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={150}>
            <div className="space-y-1.5">
              <p className="text-4xl sm:text-5xl font-extrabold text-violet-600 dark:text-violet-400">
                <Counter target={8} />
              </p>
              <p className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400">
                Admin Portal Pages
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={250}>
            <div className="space-y-1.5">
              <p className="text-4xl sm:text-5xl font-extrabold text-cyan-600 dark:text-cyan-400">
                <Counter target={14} />
              </p>
              <p className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400">
                Database Models
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={350}>
            <div className="space-y-1.5">
              <p className="text-4xl sm:text-5xl font-extrabold text-emerald-600 dark:text-emerald-400">
                <Counter target={11} />
              </p>
              <p className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400">
                API Route Groups
              </p>
            </div>
          </FadeIn>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 7: CORE FEATURES
      ══════════════════════════════════════════════════════════ */}
      <section id="features" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
        <FadeIn className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-200/60 dark:border-indigo-800/60 text-indigo-700 dark:text-indigo-300 text-xs font-bold uppercase tracking-wider">
            Comprehensive Academic Suite
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
            Everything You Need to Excel Academically
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            A meticulously designed EdTech ecosystem uniting syllabus metrics, intelligent AI engines, exam simulations, and academic analytics.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {coreFeatures.map((feat, idx) => {
            const Visual = feat.Visual;
            return (
              <FadeIn key={idx} delay={idx * 30}>
                <Link
                  to={feat.to}
                  className="group relative flex flex-col justify-between h-full p-6 rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800/90 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_40px_-15px_rgba(67,56,202,0.14)] hover:border-indigo-400/80 dark:hover:border-indigo-500/60 transition-all duration-300 hover:-translate-y-1.5 overflow-hidden"
                >
                  {/* Ambient Background Shimmer on Card Hover */}
                  <div className="absolute top-0 right-0 w-36 h-36 bg-gradient-to-br from-indigo-500/5 via-violet-500/5 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />

                  <div className="space-y-4 relative z-10">
                    {/* Top Row: Visual Illustration & Category Tag */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="relative p-2.5 rounded-2xl bg-gradient-to-br from-slate-50 to-indigo-50/40 dark:from-slate-800/80 dark:to-indigo-950/30 border border-slate-100 dark:border-slate-800 shadow-sm group-hover:shadow-md group-hover:border-indigo-200/80 dark:group-hover:border-indigo-800/80 transition-all duration-300">
                        <Visual className="w-14 h-14 group-hover:scale-105 transition-transform duration-300" />
                      </div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100/90 dark:bg-slate-800/90 text-slate-600 dark:text-slate-400 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-950/70 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {feat.tag}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <div className="space-y-1.5 pt-1">
                      <h3 className="font-extrabold text-base text-slate-900 dark:text-white tracking-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-200">
                        {feat.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-normal">
                        {feat.desc}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Action Footer */}
                  <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-200 relative z-10">
                    <span className="text-[11px] font-semibold">Explore Feature</span>
                    <div className="w-6 h-6 rounded-lg bg-slate-100 dark:bg-slate-800 group-hover:bg-indigo-600 group-hover:text-white text-slate-400 dark:text-slate-400 flex items-center justify-center transition-all duration-200">
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200" />
                    </div>
                  </div>
                </Link>
              </FadeIn>
            );
          })}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 8: AI-POWERED LEARNING SECTION
      ══════════════════════════════════════════════════════════ */}
      <section id="ai-tools" className="py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900/60 border-y border-slate-200/80 dark:border-slate-800 scroll-mt-20">
        <div className="max-w-7xl mx-auto space-y-28">

          <FadeIn className="text-center space-y-3 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-50 dark:bg-violet-950 text-violet-700 dark:text-violet-300 text-xs font-bold uppercase tracking-wider">
              Intelligent EdTech Core
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white">
              Experience the Power of AI in Your Learning.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Four specialized academic AI capabilities designed specifically to make question solving, exam prep, and lecture comprehension effortless.
            </p>
          </FadeIn>

          {/* A. AI QUESTION GENERATOR */}
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <FadeIn>
                <div className="inline-flex items-center gap-2 text-xs font-bold text-indigo-600 dark:text-indigo-400">
                  <Sparkles className="w-4 h-4" /> 01. AI QUESTION GENERATOR
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                  Generate Custom Practice Sets in Seconds
                </h3>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  Generate customized MCQ, Short, and Long questions based on topics, exam types, and difficulty levels. Never run out of relevant practice questions before exam day.
                </p>
                <div className="space-y-3 pt-2">
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
                    <span>Multiple Question Formats (MCQ, Short Answer, Essay Prompts)</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
                    <span>Difficulty Controls (Easy, Medium, Challenging)</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
                    <span>Includes complete model answers and step-by-step explanations</span>
                  </div>
                </div>
                <div className="pt-2">
                  <Link
                    to="/ai-question-gen"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all"
                  >
                    Open AI Question Generator <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </FadeIn>
            </div>

            {/* Showcase Mockup: Question Generator UI */}
            <div className="lg:col-span-6">
              <FadeIn delay={150}>
                <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 shadow-2xl text-slate-100 space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-indigo-400" />
                      <span className="text-xs font-bold text-white">AI Question Builder</span>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-mono">
                      CSE-301 • Mid Exam
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="p-2 rounded-lg bg-slate-800 border border-slate-700">
                      <span className="text-[10px] text-slate-400 block">Topic</span>
                      <span className="font-bold text-white text-[11px]">Tree Traversal</span>
                    </div>
                    <div className="p-2 rounded-lg bg-slate-800 border border-slate-700">
                      <span className="text-[10px] text-slate-400 block">Type</span>
                      <span className="font-bold text-cyan-400 text-[11px]">MCQ Set</span>
                    </div>
                    <div className="p-2 rounded-lg bg-slate-800 border border-slate-700">
                      <span className="text-[10px] text-slate-400 block">Difficulty</span>
                      <span className="font-bold text-amber-400 text-[11px]">Medium</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700/80 space-y-3">
                    <p className="text-xs font-semibold text-slate-200">
                      Q1. Which traversal of a Binary Search Tree (BST) visits nodes in strictly ascending numerical order?
                    </p>
                    <div className="space-y-1.5 text-xs">
                      <div className="p-2 rounded-lg bg-slate-700/50 text-slate-300">A) Pre-order Traversal (Root, Left, Right)</div>
                      <div className="p-2 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-semibold flex items-center justify-between">
                        <span>B) In-order Traversal (Left, Root, Right)</span>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      </div>
                      <div className="p-2 rounded-lg bg-slate-700/50 text-slate-300">C) Post-order Traversal (Left, Right, Root)</div>
                      <div className="p-2 rounded-lg bg-slate-700/50 text-slate-300">D) Level-order Breadth-First Search</div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-900/90 text-[11px] text-slate-400 border border-slate-800">
                      <strong className="text-indigo-400 font-semibold">Explanation:</strong> In a BST, all keys in the left subtree are smaller and in the right subtree are larger; hence In-order yields ascending sort.
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>

          {/* B. AI ANSWER EVALUATOR (Alternating layout) */}
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Mockup */}
            <div className="lg:col-span-6 lg:order-1 order-2">
              <FadeIn delay={150}>
                <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xl space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-2">
                      <BrainCircuit className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      <span className="text-xs font-bold text-slate-900 dark:text-white">Graded Evaluation Rubric</span>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-extrabold">
                      Score: 8 / 10
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs space-y-1">
                    <span className="text-[10px] text-slate-400 font-bold uppercase">Student Response</span>
                    <p className="text-slate-700 dark:text-slate-200 italic">
                      "Static allocation reserves memory on the stack at compile time. Dynamic allocation uses the heap during program runtime via pointers."
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="p-3 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900/60 space-y-1">
                      <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300 uppercase">Key Strengths</span>
                      <p className="text-slate-600 dark:text-slate-300 text-[11px]">Correct distinction between stack and heap memory models.</p>
                    </div>
                    <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-100 dark:border-amber-900/60 space-y-1">
                      <span className="text-[10px] font-bold text-amber-700 dark:text-amber-300 uppercase">Missing Points</span>
                      <p className="text-slate-600 dark:text-slate-300 text-[11px]">Did not mention deallocation or memory leak prevention.</p>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-indigo-50/80 dark:bg-indigo-950/40 text-xs text-indigo-900 dark:text-indigo-200 border border-indigo-100 dark:border-indigo-900">
                    <span className="font-bold text-[11px] block text-indigo-700 dark:text-indigo-300">Model Answer Reference</span>
                    <p className="text-[11px] mt-0.5">
                      Include function examples (malloc/free) and discuss stack overflow versus fragmented heap allocation to earn 10/10 marks.
                    </p>
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Right Text */}
            <div className="lg:col-span-6 lg:order-2 order-1 space-y-6">
              <FadeIn>
                <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  <BrainCircuit className="w-4 h-4" /> 02. AI ANSWER EVALUATOR
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                  Instant Feedback on Written Exam Answers
                </h3>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  Evaluate written answers, receive scores out of 10, identify missing points, and understand strengths and weaknesses. No more guessing whether your answers meet professor standards.
                </p>
                <div className="space-y-3 pt-2">
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Graded on a 10-point academic rubric</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Highlights specific missing concepts and keywords</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Actionable tips to upgrade answers from Average to Excellent</span>
                  </div>
                </div>
                <div className="pt-2">
                  <Link
                    to="/practice"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all"
                  >
                    Try Answer Evaluation <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </FadeIn>
            </div>
          </div>

          {/* C. ACADEX AI ASSISTANT */}
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <FadeIn>
                <div className="inline-flex items-center gap-2 text-xs font-bold text-violet-600 dark:text-violet-400">
                  <Bot className="w-4 h-4" /> 03. ACADEX AI ASSISTANT
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                  Your 24/7 Academic Study Partner
                </h3>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  Get academic explanations, understand difficult concepts, and receive personalized study guidance. Ask questions in natural language and receive deep technical breakdowns.
                </p>
                <div className="space-y-3 pt-2">
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-violet-600 shrink-0" />
                    <span>Concept breakdowns with visual analogies & ASCII diagrams</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-violet-600 shrink-0" />
                    <span>Step-by-step algorithm walkthroughs and time complexities</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-violet-600 shrink-0" />
                    <span>Personalized study schedules based on your target syllabus</span>
                  </div>
                </div>
                <div className="pt-2">
                  <Link
                    to="/acadex-ai"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all"
                  >
                    Chat with Acadex AI <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </FadeIn>
            </div>

            {/* Showcase Mockup: AI Chat Interface */}
            <div className="lg:col-span-6">
              <FadeIn delay={150}>
                <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 shadow-2xl text-slate-100 space-y-3">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-indigo-500 to-violet-500 flex items-center justify-center">
                        <Bot className="w-3.5 h-3.5 text-white" />
                      </div>
                      <span className="text-xs font-bold text-white">Acadex AI Study Assistant</span>
                    </div>
                    <span className="text-[10px] text-emerald-400 font-mono">● Online</span>
                  </div>

                  <div className="space-y-3 py-2 text-xs">
                    {/* User Message */}
                    <div className="flex justify-end">
                      <div className="bg-indigo-600 text-white px-3.5 py-2.5 rounded-2xl rounded-tr-sm max-w-[85%]">
                        How does Dijkstra's Algorithm avoid negative weight cycles?
                      </div>
                    </div>

                    {/* AI Message */}
                    <div className="flex gap-2.5">
                      <div className="w-6 h-6 rounded-lg bg-violet-600 flex items-center justify-center text-white shrink-0 text-xs">
                        AI
                      </div>
                      <div className="bg-slate-800 text-slate-200 p-3.5 rounded-2xl rounded-tl-sm space-y-2 border border-slate-700 max-w-[90%]">
                        <p className="font-semibold text-violet-300">
                          Key Limitation of Greedy Strategy:
                        </p>
                        <p className="text-[11px] leading-relaxed text-slate-300">
                          Dijkstra greedily assumes once a vertex is marked <em>visited</em>, its shortest path is permanently finalized. A negative weight edge violates this invariant by allowing future paths to decrease total weight.
                        </p>
                        <div className="p-2 rounded bg-slate-900 text-[10px] font-mono text-cyan-300">
                          Recommendation: Use Bellman-Ford O(V•E) for negative weights.
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 flex items-center gap-2">
                    <input
                      type="text"
                      disabled
                      placeholder="Ask any syllabus concept..."
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-slate-400 cursor-not-allowed"
                    />
                    <button className="p-2 rounded-xl bg-indigo-600 text-white cursor-pointer" aria-label="Send message">
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>

          {/* D. PDF TUTOR (RAG) (Alternating layout) */}
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Mockup */}
            <div className="lg:col-span-6 lg:order-1 order-2">
              <FadeIn delay={150}>
                <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xl space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                      <span className="text-xs font-bold text-slate-900 dark:text-white">RAG Grounded Retrieval</span>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-100 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-300 font-bold">
                      Lecture_07_BTree.pdf
                    </span>
                  </div>

                  <div className="border border-dashed border-slate-200 dark:border-slate-700 rounded-xl p-4 text-center space-y-1.5 bg-slate-50/60 dark:bg-slate-800/40">
                    <Upload className="w-5 h-5 mx-auto text-indigo-600 dark:text-indigo-400" />
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                      Document Ingested: 48 Chunks Indexed
                    </p>
                    <p className="text-[10px] text-slate-500">Exact page references attached to all answers</p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-indigo-600 dark:text-indigo-400">Query Result</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-950 text-indigo-800 dark:text-indigo-300 font-bold">
                        [Page 14, Chunk 2]
                      </span>
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 text-[11px] leading-relaxed">
                      "In a B-Tree of minimum degree t, every node other than the root must contain at least t-1 keys and at most 2t-1 keys."
                    </p>
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Right Text */}
            <div className="lg:col-span-6 lg:order-2 order-1 space-y-6">
              <FadeIn>
                <div className="inline-flex items-center gap-2 text-xs font-bold text-cyan-600 dark:text-cyan-400">
                  <FileText className="w-4 h-4" /> 04. PDF TUTOR (RAG ENGINE)
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                  Upload Lecture PDFs and Ask Questions
                </h3>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  Upload academic PDFs, extract useful information, and ask questions with page-based citations. The RAG engine searches your lecture slides and answers based directly on your professor's materials.
                </p>
                <div className="space-y-3 pt-2">
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-cyan-600 shrink-0" />
                    <span>Drag-and-drop lecture slides, syllabi, or handouts</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-cyan-600 shrink-0" />
                    <span>Automated text extraction and semantic chunking</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-cyan-600 shrink-0" />
                    <span>Exact page and chunk citations (e.g., [Page 14, Chunk 2])</span>
                  </div>
                </div>
                <div className="pt-2">
                  <Link
                    to="/pdf-tutor"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all"
                  >
                    Open PDF Tutor <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </FadeIn>
            </div>
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 9: SMART SYLLABUS TRACKING
      ══════════════════════════════════════════════════════════ */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <FadeIn className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider">
            Clear Semester Visibility
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white">
            Stay Ahead of Every Semester.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Unlike generic to-do apps, Acadex separates Midterm and Final Exam scopes with independent progress percentages and topic-level completion checkboxes.
          </p>
        </FadeIn>

        <div className="grid lg:grid-cols-12 gap-8 items-start">

          {/* Metrics summary cards */}
          <div className="lg:col-span-4 space-y-4">
            <FadeIn delay={50}>
              <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Active Enrollment</span>
                <p className="text-3xl font-extrabold text-slate-900 dark:text-white">6 Courses</p>
                <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium">18 Total Credit Hours</p>
              </div>
            </FadeIn>

            <FadeIn delay={100}>
              <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Topic Milestones</span>
                <div className="flex items-baseline gap-2">
                  <p className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">34</p>
                  <span className="text-xs text-slate-500">Completed Topics</span>
                </div>
                <p className="text-xs text-slate-500">26 Remaining across all modules</p>
              </div>
            </FadeIn>

            <FadeIn delay={150}>
              <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-indigo-600 dark:text-indigo-400">Midterm Exam Progress</span>
                    <span>72%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-600 rounded-full w-[72%]" />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-violet-600 dark:text-violet-400">Final Exam Progress</span>
                    <span>45%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-violet-600 rounded-full w-[45%]" />
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Interactive Course-wise breakdown table mockup */}
          <div className="lg:col-span-8">
            <FadeIn delay={200}>
              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                    Semester 5 Syllabus Breakdown
                  </h3>
                  <span className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">
                    Independent Mid & Final Metrics
                  </span>
                </div>

                <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                  {[
                    { code: 'CSE-301', title: 'Data Structures', modules: 5, done: 14, total: 18, mid: 78, fin: 52 },
                    { code: 'CSE-303', title: 'Computer Networks', modules: 4, done: 10, total: 14, mid: 82, fin: 40 },
                    { code: 'CSE-305', title: 'Object Oriented Programming', modules: 4, done: 9, total: 12, mid: 65, fin: 45 },
                    { code: 'CSE-307', title: 'Database Management Systems', modules: 5, done: 12, total: 16, mid: 75, fin: 50 },
                    { code: 'EEE-201', title: 'Basic Electronics & Devices', modules: 3, done: 6, total: 10, mid: 60, fin: 35 },
                  ].map((c, i) => (
                    <div key={i} className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">{c.code}</span>
                          <span className="font-semibold text-slate-900 dark:text-white">{c.title}</span>
                        </div>
                        <p className="text-[11px] text-slate-500">
                          {c.modules} Modules • {c.done}/{c.total} Topics Completed
                        </p>
                      </div>

                      <div className="flex items-center gap-6">
                        <div className="w-24 space-y-1">
                          <div className="flex justify-between text-[10px] font-bold">
                            <span className="text-slate-500">Mid</span>
                            <span className="text-indigo-600 dark:text-indigo-400">{c.mid}%</span>
                          </div>
                          <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div className="h-full bg-indigo-600 rounded-full" style={{ width: `${c.mid}%` }} />
                          </div>
                        </div>

                        <div className="w-24 space-y-1">
                          <div className="flex justify-between text-[10px] font-bold">
                            <span className="text-slate-500">Final</span>
                            <span className="text-violet-600 dark:text-violet-400">{c.fin}%</span>
                          </div>
                          <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div className="h-full bg-violet-600 rounded-full" style={{ width: `${c.fin}%` }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 10: HOW ACADEX WORKS
      ══════════════════════════════════════════════════════════ */}
      <section id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900/60 border-y border-slate-200/80 dark:border-slate-800 scroll-mt-20">
        <div className="max-w-7xl mx-auto space-y-16">
          <FadeIn className="text-center space-y-3 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-bold uppercase tracking-wider">
              Step-by-Step Workflow
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white">
              Four Steps to Smarter Learning.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Get started with Acadex in minutes and build an organized, high-yield preparation habit.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {[
              { num: '01', title: 'Create Your Account', desc: 'Register with your student email or Google account to access your personalized academic workspace.', icon: UserCheck },
              { num: '02', title: 'Explore Your Courses', desc: 'Select your department and active semester to load curriculum modules, topics, and exam weighting.', icon: Library },
              { num: '03', title: 'Learn and Practice', desc: 'Study syllabus topics, generate AI practice questions, take simulated mock tests, and query lecture PDFs.', icon: Sparkles },
              { num: '04', title: 'Analyze and Improve', desc: 'Review weak-topic analytics, follow your automated daily study plan, and walk into exams with 100% confidence.', icon: BarChart3 },
            ].map((step, idx) => {
              const Icon = step.icon;
              return (
                <FadeIn key={idx} delay={idx * 100}>
                  <div className="p-6 rounded-2xl bg-[#F8F7FF] dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-sm relative space-y-4 hover:border-indigo-400 dark:hover:border-indigo-600 transition-all">
                    <span className="text-3xl font-extrabold text-indigo-600/30 dark:text-indigo-400/20 font-mono block">
                      {step.num}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-md">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-base text-slate-900 dark:text-white">
                      {step.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
                      {step.desc}
                    </p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 11: EXAM PREPARATION SECTION
      ══════════════════════════════════════════════════════════ */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <FadeIn className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 dark:bg-rose-950 text-rose-700 dark:text-rose-300 text-xs font-bold uppercase tracking-wider">
            Exam Readiness
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white">
            Prepare for Exams with Confidence.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Experience realistic exam conditions with timed simulations, an interactive question palette, and detailed performance summaries.
          </p>
        </FadeIn>

        {/* Large Mock Test Simulation Interface */}
        <FadeIn delay={100}>
          <div className="rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl p-6 sm:p-8 text-white space-y-6">

            {/* Header: Exam Title & Countdown Timer */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-rose-400 font-bold">
                  Timed Examination Simulation
                </span>
                <h3 className="text-xl font-extrabold text-white">
                  CSE-301: Data Structures Mid-Term Mock Test #03
                </h3>
              </div>
              <div className="flex items-center gap-3">
                <div className="px-3.5 py-1.5 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs font-mono font-bold flex items-center gap-2">
                  <Clock className="w-4 h-4 animate-spin text-rose-400" />
                  <span>Time Remaining: 00:42:15</span>
                </div>
              </div>
            </div>

            <div className="grid lg:grid-cols-12 gap-8">

              {/* Question Active Screen */}
              <div className="lg:col-span-8 space-y-5 bg-slate-800/60 p-5 sm:p-6 rounded-2xl border border-slate-700">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Question 4 of 20</span>
                  <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-bold">Marks: 5.0</span>
                </div>

                <p className="text-sm sm:text-base font-semibold text-slate-100 leading-relaxed">
                  Consider an empty Min-Heap. The following sequence of elements is inserted: [10, 4, 15, 20, 3, 2]. What is the root element after all insertions, and what is the left child of the root?
                </p>

                <div className="space-y-2 pt-2 text-xs sm:text-sm">
                  <div className="p-3 rounded-xl bg-slate-700/60 border border-slate-600/70 hover:border-indigo-400 cursor-pointer flex items-center justify-between">
                    <span>A) Root: 3, Left Child: 10</span>
                  </div>
                  <div className="p-3 rounded-xl bg-indigo-600/30 border border-indigo-500 text-indigo-200 font-semibold cursor-pointer flex items-center justify-between">
                    <span>B) Root: 2, Left Child: 4</span>
                    <Check className="w-4 h-4 text-indigo-400" />
                  </div>
                  <div className="p-3 rounded-xl bg-slate-700/60 border border-slate-600/70 hover:border-indigo-400 cursor-pointer flex items-center justify-between">
                    <span>C) Root: 2, Left Child: 3</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-700/60 border border-slate-600/70 hover:border-indigo-400 cursor-pointer flex items-center justify-between">
                    <span>D) Root: 4, Left Child: 15</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-700/70">
                  <button className="px-4 py-2 rounded-xl bg-slate-700 hover:bg-slate-600 text-xs font-semibold">
                    ← Previous Question
                  </button>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold">
                      Mark for Review
                    </button>
                    <button className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold">
                      Save & Next →
                    </button>
                  </div>
                </div>
              </div>

              {/* Question Palette Sidebar */}
              <div className="lg:col-span-4 space-y-4 bg-slate-800/60 p-5 rounded-2xl border border-slate-700">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                  <GalleryHorizontalEnd className="w-4 h-4 text-indigo-400" />
                  <span>Question Palette</span>
                </h4>

                <div className="grid grid-cols-5 gap-2 text-center text-xs font-bold">
                  {[1, 2, 3].map(n => (
                    <div key={n} className="p-2 rounded-lg bg-emerald-500 text-white shadow-sm">{n}</div>
                  ))}
                  <div className="p-2 rounded-lg bg-indigo-600 text-white ring-2 ring-indigo-400 shadow-sm">4</div>
                  <div className="p-2 rounded-lg bg-amber-500 text-white shadow-sm">5</div>
                  {[6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20].map(n => (
                    <div key={n} className="p-2 rounded-lg bg-slate-700 text-slate-400">{n}</div>
                  ))}
                </div>

                <div className="space-y-2 pt-3 border-t border-slate-700/80 text-[11px] text-slate-300">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded bg-emerald-500" />
                    <span>Answered (3)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded bg-amber-500" />
                    <span>Marked for Review (1)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded bg-slate-700" />
                    <span>Unanswered (16)</span>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    to="/mock-tests"
                    className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors"
                  >
                    Open Mock Tests Portal
                  </Link>
                </div>
              </div>

            </div>

          </div>
        </FadeIn>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 12: PERSONALIZED STUDY PLANNER
      ══════════════════════════════════════════════════════════ */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900/60 border-y border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto space-y-16">
          <FadeIn className="text-center space-y-3 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 text-xs font-bold uppercase tracking-wider">
              Automated Revision Routine
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white">
              Your Personal Roadmap to Academic Success.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Input your target exam dates and daily available hours; Acadex formulates a realistic, course-by-course daily revision schedule.
            </p>
          </FadeIn>

          {/* Calendar-style dashboard preview */}
          <FadeIn delay={100}>
            <div className="rounded-3xl bg-[#F8F7FF] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-md">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <span className="text-xs font-bold text-teal-600 dark:text-teal-400 uppercase tracking-wider">
                    Today's Plan: Thursday, Nov 19
                  </span>
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    Daily Goal: 3.5 Hours Study Target
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-lg bg-teal-100 dark:bg-teal-950 text-teal-800 dark:text-teal-300 text-xs font-bold">
                    Exam Date: 5 Days to Midterms
                  </span>
                </div>
              </div>

              {/* Time Block Slots */}
              <div className="grid md:grid-cols-3 gap-4 pt-6">

                <div className="p-5 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-indigo-600 dark:text-indigo-400">09:00 AM – 10:30 AM</span>
                    <span className="px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold">Done</span>
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                    CSE-301: Binary Search Trees
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    Review node insertion invariants and complete 5 AI-generated practice MCQs.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-white dark:bg-slate-800/80 border-2 border-indigo-500 shadow-md space-y-3 relative">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-indigo-600 dark:text-indigo-400">11:00 AM – 12:30 PM</span>
                    <span className="px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-[10px] font-bold">In Progress</span>
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                    CSE-303: Subnetting & IP Masks
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    Solve 2024 Midterm PYQ problems on classless inter-domain routing (/28, /24).
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-500">04:00 PM – 05:00 PM</span>
                    <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-500 text-[10px] font-bold">Upcoming</span>
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                    Mock Exam Simulation
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    Complete 45-minute timed test on basic sorting algorithms and stack operations.
                  </p>
                </div>

              </div>

              <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
                <span>Personalized pacing automatically adjusts when tasks are checked off.</span>
                <Link to="/study-plan" className="font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1 hover:underline">
                  View Full Study Calendar <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 13: PERFORMANCE ANALYTICS (Using Recharts)
      ══════════════════════════════════════════════════════════ */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <FadeIn className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-wider">
            Data-Driven Academic Insights
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white">
            Know Your Strengths. Improve Your Weaknesses.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Visual analytics that pinpoint exactly which topics cost you marks, tracking weekly improvements across all quizzes and mock tests.
          </p>
        </FadeIn>

        <div className="grid lg:grid-cols-12 gap-8">

          {/* Chart 1: Quiz Performance Over Time (AreaChart) */}
          <div className="lg:col-span-7">
            <FadeIn delay={100}>
              <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white">Weekly Performance Growth</h3>
                    <p className="text-xs text-slate-500">Average Quiz Accuracy vs Target Score (%)</p>
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold">
                    +26% Increase
                  </span>
                </div>

                {/* Recharts Area Chart */}
                <div className="h-64 w-full pt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={performanceChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#4338CA" stopOpacity={0.4} />
                          <stop offset="95%" stopColor="#4338CA" stopOpacity={0.0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" opacity={0.5} />
                      <XAxis dataKey="week" stroke="#94a3b8" fontSize={11} tickLine={false} />
                      <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} domain={[50, 100]} />
                      <Tooltip
                        contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                      />
                      <Area type="monotone" dataKey="score" stroke="#4338CA" strokeWidth={3} fillOpacity={1} fill="url(#scoreGrad)" name="Average Score" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Chart 2: Weak vs Strong Topic Distribution (BarChart & Badges) */}
          <div className="lg:col-span-5">
            <FadeIn delay={200}>
              <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white">Topic Mastery Breakdown</h3>
                    <p className="text-xs text-slate-500">Automated classification from quiz attempts</p>
                  </div>
                </div>

                {/* Topic accuracy list with colored tags */}
                <div className="space-y-2.5 pt-2 text-xs">
                  {topicAccuracyData.map((item, i) => (
                    <div key={i} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 flex items-center justify-between">
                      <div className="space-y-0.5">
                        <span className="font-semibold text-slate-900 dark:text-white">{item.topic}</span>
                        <div className="w-28 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${item.status === 'Strong' ? 'bg-emerald-500' :
                                item.status === 'Average' ? 'bg-amber-500' : 'bg-rose-500'
                              }`}
                            style={{ width: `${item.accuracy}%` }}
                          />
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold font-mono text-slate-700 dark:text-slate-300">{item.accuracy}%</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${item.status === 'Strong' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300' :
                            item.status === 'Average' ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300' :
                              'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                          }`}>
                          {item.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <Link
                    to="/weak-topics"
                    className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center justify-center gap-1.5 transition-colors"
                  >
                    View Weak Topic Action Plan <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </FadeIn>
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 14: PREVIOUS YEAR QUESTION BANK
      ══════════════════════════════════════════════════════════ */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900/60 border-y border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto space-y-16">
          <FadeIn className="text-center space-y-3 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 dark:bg-orange-950 text-orange-700 dark:text-orange-300 text-xs font-bold uppercase tracking-wider">
              Exam Archives
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white">
              Practice with Previous Year Questions.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Filter official university past papers by department, course, semester, and examination type with full model solutions.
            </p>
          </FadeIn>

          {/* Interactive Filterable PYQ Browser */}
          <FadeIn delay={100}>
            <div className="rounded-3xl bg-[#F8F7FF] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-6">

              {/* Filter Controls Row */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-slate-500 mr-1 flex items-center gap-1">
                    <Filter className="w-3.5 h-3.5" /> Department:
                  </span>
                  {['CSE', 'EEE', 'CCE'].map(dept => (
                    <button
                      key={dept}
                      onClick={() => setSelectedDept(dept)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${selectedDept === dept
                          ? 'bg-indigo-600 text-white shadow-sm'
                          : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-indigo-400'
                        }`}
                    >
                      {dept}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-500 mr-1">Term:</span>
                  <button
                    onClick={() => setSelectedExamType('mid')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${selectedExamType === 'mid'
                        ? 'bg-indigo-600 text-white'
                        : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                      }`}
                  >
                    Midterm
                  </button>
                  <button
                    onClick={() => setSelectedExamType('final')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${selectedExamType === 'final'
                        ? 'bg-indigo-600 text-white'
                        : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                      }`}
                  >
                    Final Exam
                  </button>
                </div>
              </div>

              {/* PYQ Results List */}
              <div className="space-y-3">
                {displayedPyqs.length > 0 ? (
                  displayedPyqs.map(pyq => (
                    <div
                      key={pyq.id}
                      className="p-5 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono font-bold text-xs text-indigo-600 dark:text-indigo-400">
                            {pyq.course}
                          </span>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-bold">
                            {pyq.year}
                          </span>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold uppercase">
                            {pyq.term} Term
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">
                          {pyq.qText}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-xs font-bold text-slate-500">{pyq.marks} Marks</span>
                        <Link
                          to="/pyqs"
                          className="px-3.5 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-bold hover:bg-indigo-600 hover:text-white transition-colors"
                        >
                          View Solution
                        </Link>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-8 text-center text-xs text-slate-500 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                    No questions found for the selected department and term filters.
                  </div>
                )}
              </div>

              <div className="pt-2 flex justify-between items-center text-xs">
                <span className="text-slate-500">Over 500+ past year questions categorized by semester topics.</span>
                <Link to="/pyqs" className="font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1 hover:underline">
                  Browse All PYQ Collections <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

            </div>
          </FadeIn>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 15: FACULTY & DEPARTMENT ADMINISTRATION
      ══════════════════════════════════════════════════════════ */}
      <section id="institutions" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
        <FadeIn className="text-center space-y-3 mb-16 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 dark:bg-rose-950/60 border border-rose-200/60 dark:border-rose-900/40 text-rose-700 dark:text-rose-300 text-xs font-bold uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
            Faculty & Department Administration
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
            Powerful Academic Management for Administrators.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Dedicated administrative tools designed to simplify institutional operations, oversee curricula, and verify academic quality.
          </p>
        </FadeIn>

        {/* 7 Admin Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[
            {
              Visual: AdminDashboardVisual,
              title: 'Administrative Dashboard',
              tag: 'CAMPUS METRICS',
              desc: 'High-level operational overview tracking campus-wide student enrollments, course catalogs, question bank health, and activity trends.'
            },
            {
              Visual: AdminCourseVisual,
              title: 'Course Management',
              tag: 'CURRICULUM',
              desc: 'Comprehensive controls to organize course listings, credit distributions, prerequisite trees, and semester mappings across faculties.'
            },
            {
              Visual: AdminSyllabusVisual,
              title: 'Syllabus Management',
              tag: 'ACADEMICS',
              desc: 'Structure academic syllabi into modular units with precise topic assignments for Midterm and Final examination scopes.'
            },
            {
              Visual: AdminDepartmentVisual,
              title: 'Department Management',
              tag: 'INSTITUTION',
              desc: 'Configure departmental faculties, assign department heads, and manage discipline-specific academic degree requirements.'
            },
            {
              Visual: AdminFacultyVisual,
              title: 'Faculty & Instructor Access',
              tag: 'PERMISSIONS',
              desc: 'Empower instructors with course moderation privileges, question authoring tools, and student evaluation oversight.'
            },
            {
              Visual: AdminStudentVisual,
              title: 'Student Overview',
              tag: 'COHORTS',
              desc: 'Centralized roster providing visibility into registered students, active cohorts, study engagement levels, and assessment metrics.'
            },
            {
              Visual: AdminAiReviewVisual,
              title: 'AI Content Review',
              tag: 'QUALITY GATE',
              desc: 'Faculty quality gate allowing educators to audit, edit, and approve or reject AI-generated exam questions before publishing.'
            },
          ].map((feat, idx) => {
            const Visual = feat.Visual;
            return (
              <FadeIn key={idx} delay={idx * 40} className={idx === 6 ? 'sm:col-span-2 lg:col-span-1 xl:col-span-1' : ''}>
                <div className="group h-full p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-rose-400/50 dark:hover:border-rose-500/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="p-2 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700/60 shadow-xs group-hover:scale-105 transition-transform duration-300">
                        <Visual />
                      </div>
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-rose-50 dark:bg-rose-950/60 border border-rose-200/60 dark:border-rose-900/40 text-rose-600 dark:text-rose-400">
                        {feat.tag}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-bold text-base text-slate-900 dark:text-white group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
                        {feat.title}
                      </h3>
                      <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {feat.desc}
                      </p>
                    </div>
                  </div>
                  <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] font-semibold text-rose-600 dark:text-rose-400">
                    <span>Manage Module</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>

        {/* Highlighted AI Content Review Workflow Preview */}
        <FadeIn delay={200} className="mt-10">
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 text-white border border-slate-800 shadow-xl space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1.5 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-300 text-[11px] font-bold uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" />
                  Faculty Quality Assurance Protocol
                </div>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight">
                  AI Question Review Workflow: Draft → Approved / Rejected
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Every AI-generated question is queued into a pending review registry where department instructors can verify technical accuracy, inspect model solutions, edit marks breakdown, and approve for student practice or reject with feedback.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 sm:gap-3 p-2.5 rounded-2xl bg-slate-800/80 border border-slate-700/80 backdrop-blur-sm">
                <span className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono text-slate-300 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  Draft
                </span>
                <ArrowRight className="w-4 h-4 text-slate-500" />
                <span className="px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-500/50 text-emerald-300 text-xs font-mono font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  Approved
                </span>
                <span className="text-slate-500 text-xs">/</span>
                <span className="px-3 py-1.5 rounded-xl bg-rose-500/20 border border-rose-500/50 text-rose-300 text-xs font-mono font-bold flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                  Rejected
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-slate-800/80 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Peer-reviewed syllabus alignment</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Difficulty calibration by course instructors</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Anti-hallucination rubric verification</span>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 16: WHY CHOOSE ACADEX (PLATFORM ADVANTAGES)
      ══════════════════════════════════════════════════════════ */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900/60 border-y border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto space-y-16">
          <FadeIn className="text-center space-y-3 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/60 dark:border-indigo-900/40 text-indigo-700 dark:text-indigo-300 text-xs font-bold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
              Platform Advantages
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
              Why Choose Acadex?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Everything in one intelligent academic platform — engineered to replace scattered spreadsheets, disparate note apps, and unorganized folders.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                Visual: AdvantageAllInOneVisual,
                title: 'All-in-One Academic Platform',
                tag: 'UNIFIED HUB',
                desc: 'No more jumping across Google Drive, notes apps, and Telegram groups. Syllabus, PYQs, AI practice, and schedules in one interface.'
              },
              {
                Visual: AdvantageAiExamVisual,
                title: 'AI-Powered Exam Preparation',
                tag: 'SMART REVISION',
                desc: 'Generative questions, instant written answer evaluation, and conversational lecture retrieval tailor-made for semester success.'
              },
              {
                Visual: AdvantageSyllabusVisual,
                title: 'Smart Syllabus Tracking',
                tag: 'DUAL-SCOPE',
                desc: 'Independent Mid and Final exam meters guarantee you never under-prepare for Midterm milestones while looking ahead to Finals.'
              },
              {
                Visual: AdvantageStudyPlanVisual,
                title: 'Personalized Study Planning',
                tag: 'DYNAMIC SCHEDULE',
                desc: 'Dynamically generated daily timetables configured around your actual syllabus deadlines and available study capacity.'
              },
              {
                Visual: AdvantageAnalyticsVisual,
                title: 'Performance Analytics',
                tag: 'DATA-DRIVEN',
                desc: 'Objective accuracy graphs that highlight exactly where marks are being lost, replacing blind guesswork with targeted revision.'
              },
              {
                Visual: AdvantageResourcesVisual,
                title: 'Organized Learning Resources',
                tag: 'CURATED ASSETS',
                desc: 'Every topic linked to curated textbook passages, video explanations, lecture slides, and faculty-approved answer keys.'
              },
            ].map((card, idx) => {
              const Visual = card.Visual;
              return (
                <FadeIn key={idx} delay={idx * 60}>
                  <div className="group h-full p-6 sm:p-7 rounded-3xl bg-[#F8F7FF] dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-indigo-400/60 dark:hover:border-indigo-500/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                    <div className="space-y-5">
                      <div className="flex items-center justify-between">
                        <div className="p-2.5 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700/60 shadow-xs group-hover:scale-105 transition-transform duration-300">
                          <Visual />
                        </div>
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/60 dark:border-indigo-900/40 text-indigo-600 dark:text-indigo-400">
                          {card.tag}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                          {card.title}
                        </h3>
                        <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                          {card.desc}
                        </p>
                      </div>
                    </div>
                    <div className="pt-4 mt-5 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                      <span>Explore Advantage</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-200" />
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 17: STUDENT EXPERIENCES
      ══════════════════════════════════════════════════════════ */}
      <section id="testimonials" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
        <FadeIn className="text-center space-y-3 mb-16 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-50 dark:bg-violet-950/60 border border-violet-200/60 dark:border-violet-900/40 text-violet-700 dark:text-violet-300 text-xs font-bold uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-pulse" />
            Student Experiences
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
            Designed for Everyday Student Success.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Everything students need to organize their academic journey, prepare confidently for exams, and achieve their full potential.
          </p>
        </FadeIn>

        {/* 6 Student Experiences Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {[
            {
              Visual: ExpPersonalizedVisual,
              title: 'Personalized Learning',
              tag: 'STUDY PATH',
              desc: 'Tailored study paths and daily schedules calibrated to individual semester goals, course credit loads, and exam schedules.'
            },
            {
              Visual: ExpExamPrepVisual,
              title: 'Smarter Exam Preparation',
              tag: 'EXAM READINESS',
              desc: 'Targeted practice with AI question generation, topic-specific problem sets, and realistic timed mock exam simulations.'
            },
            {
              Visual: ExpAiCompanionVisual,
              title: 'AI Learning Companion',
              tag: '24/7 TUTOR',
              desc: '24/7 intelligent academic assistant ready to break down complex engineering concepts, algorithm edge cases, and solve doubts.'
            },
            {
              Visual: ExpAcademicProgressVisual,
              title: 'Academic Progress Visibility',
              tag: 'TRACKING METRICS',
              desc: 'Clear visibility into Mid and Final exam readiness with real-time syllabus tracking, completion meters, and topic diagnostics.'
            },
            {
              Visual: ExpResourcesVisual,
              title: 'Centralized Learning Resources',
              tag: 'CURATED ARCHIVE',
              desc: 'Instant access to curated notes, video lectures, faculty-approved slides, and past year question collections in one workspace.'
            },
            {
              Visual: ExpAchievementVisual,
              title: 'Achievement & Consistency',
              tag: 'MOTIVATION',
              desc: 'Build sustained study habits through streak tracking, milestone badges, objective performance analytics, and peer leaderboards.'
            },
          ].map((exp, idx) => {
            const Visual = exp.Visual;
            return (
              <FadeIn key={idx} delay={idx * 50}>
                <div className="group h-full p-6 sm:p-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-violet-400/60 dark:hover:border-violet-500/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700/60 shadow-xs group-hover:scale-105 transition-transform duration-300">
                        <Visual />
                      </div>
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-violet-50 dark:bg-violet-950/60 border border-violet-200/60 dark:border-violet-900/40 text-violet-600 dark:text-violet-400">
                        {exp.tag}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                        {exp.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {exp.desc}
                      </p>
                    </div>
                  </div>
                  <div className="pt-4 mt-5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-semibold text-violet-600 dark:text-violet-400">
                    <span>Learn Student Journey</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-200" />
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>

        {/* Real Student Testimonials Sub-row */}
        <FadeIn delay={100} className="space-y-6">
          <div className="text-center space-y-1.5">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">
              What Students Say About Acadex
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Direct feedback from students accelerating their semester preparation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                name: 'Tanvir Ahmed',
                info: 'CSE, 3rd Semester',
                initial: 'T',
                color: 'bg-indigo-600',
                review: 'Acadex makes syllabus tracking and exam preparation much easier. I especially love the AI Question Generator and Mock Test features.'
              },
              {
                name: 'Ayesha Rahman',
                info: 'CSE, 5th Semester',
                initial: 'A',
                color: 'bg-violet-600',
                review: '"AI Assistant কঠিন বিষয়গুলো সহজে বুঝতে অনেক সাহায্য করে। যেকোনো সময় প্রশ্ন করতে পারি এবং সবকিছুর ব্যাখ্যা একটি জায়গাতেই পেয়ে যাই। ফলে শেখার পুরো প্রক্রিয়াটি আরও সহজ ও কার্যকর হয়ে ওঠে।"'
              },
              {
                name: 'Fahim Rahman',
                info: 'EEE, 4th Semester',
                initial: 'F',
                color: 'bg-emerald-600',
                review: 'Before using Acadex, managing my syllabus was difficult. Now I can track my progress and easily identify which topics need more attention.'
              },
              {
                name: 'Mehzabin Noor',
                info: 'CSE, 6th Semester',
                initial: 'M',
                color: 'bg-rose-600',
                review: 'The personalized Study Plan and PDF Tutor make my exam preparation more organized. Acadex is a useful platform for every student.'
              },
            ].map((t, idx) => (
              <FadeIn key={idx} delay={idx * 60}>
                <div className="p-5 sm:p-6 rounded-2xl bg-[#F8F7FF] dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col justify-between space-y-4 hover:shadow-md transition-all h-full">
                  <div className="space-y-3">
                    <div className="flex gap-1 text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed italic">
                      "{t.review}"
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-200/60 dark:border-slate-800 flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-xl ${t.color} text-white font-bold flex items-center justify-center text-xs shrink-0 shadow-xs`}>
                      {t.initial}
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-slate-900 dark:text-white">{t.name}</h4>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">{t.info}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 18: SUPPORTED DEPARTMENTS (BUILT FOR MULTIPLE DISCIPLINES)
      ══════════════════════════════════════════════════════════ */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900/60 border-y border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto space-y-14">
          <FadeIn className="text-center space-y-3 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/60 dark:border-indigo-900/40 text-indigo-700 dark:text-indigo-300 text-xs font-bold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
              Multi-Disciplinary Support
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
              Built for Multiple Academic Disciplines.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Department-specific course hierarchies and curriculum mappings tailored for engineering, technology, and business faculties.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                code: 'CSE',
                name: 'Computer Science & Engineering',
                Visual: DeptCseVisual,
                focus: 'Algorithms, Data Structures, Operating Systems, AI & Software Engineering'
              },
              {
                code: 'EEE',
                name: 'Electrical & Electronic Engineering',
                Visual: DeptEeeVisual,
                focus: 'Circuit Theory, Signals & Systems, Power Grid & Electromagnetics'
              },
              {
                code: 'CCE',
                name: 'Computer & Communication Engg.',
                Visual: DeptCceVisual,
                focus: 'Network Protocols, Telecommunications, Signal Processing & DSP'
              },
              {
                code: 'ETE',
                name: 'Electronics & Telecom. Engg.',
                Visual: DeptEteVisual,
                focus: 'RF Engineering, Optical Waves, Wireless Systems & VLSI Design'
              },
              {
                code: 'BBA',
                name: 'Business Administration',
                Visual: DeptBbaVisual,
                focus: 'Financial Accounting, Managerial Economics, Marketing & Strategy'
              },
              {
                code: 'QSIS',
                name: 'Quranic Sciences & Islamic Studies',
                Visual: DeptQsisVisual,
                focus: 'Tafseer Studies, Hadith Methodology, Islamic Jurisprudence & Ethics'
              },
            ].map((dept, idx) => {
              const Visual = dept.Visual;
              return (
                <FadeIn key={idx} delay={idx * 50}>
                  <div className="group h-full p-6 sm:p-7 rounded-3xl bg-[#F8F7FF] dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-indigo-400/60 dark:hover:border-indigo-500/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="p-2 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700/60 shadow-xs group-hover:scale-105 transition-transform duration-300">
                          <Visual />
                        </div>
                        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/60 dark:border-emerald-900/40 text-emerald-700 dark:text-emerald-300 text-[11px] font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          Active Curriculum
                        </div>
                      </div>
                      <div>
                        <div className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400">
                          DEPARTMENT CODE: {dept.code}
                        </div>
                        <h3 className="font-bold text-lg text-slate-900 dark:text-white mt-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                          {dept.name}
                        </h3>
                        <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                          <span className="font-semibold text-slate-700 dark:text-slate-300">Core Scope: </span>
                          {dept.focus}
                        </p>
                      </div>
                    </div>
                    <div className="pt-4 mt-5 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                      <span>View Department Syllabus</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 19: FUTURE HORIZON (ROADMAP)
      ══════════════════════════════════════════════════════════ */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <FadeIn className="text-center space-y-3 mb-16 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-50 dark:bg-violet-950/60 border border-violet-200/60 dark:border-violet-900/40 text-violet-700 dark:text-violet-300 text-xs font-bold uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-pulse" />
            Future Horizons
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
            The Future of Smarter Learning.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            A glimpse into proposed intelligent capabilities and roadmap innovations currently under active engineering and design exploration.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {[
            {
              Visual: FutureGamificationVisual,
              title: 'Gamification System',
              subtitle: 'Streaks & Milestone Badges',
              desc: 'Milestone badges honoring consecutive days of syllabus review, quiz achievements, and disciplined study habits.'
            },
            {
              Visual: FutureNotificationVisual,
              title: 'Smart Notification Center',
              subtitle: 'Adaptive Exam Alerts',
              desc: 'Automated push alerts reminding you 7 days, 3 days, and 24 hours prior to exams with customized revision priorities.'
            },
            {
              Visual: FutureStreakCalendarVisual,
              title: 'Study Streak Calendar',
              subtitle: 'Consistency Activity Grid',
              desc: 'GitHub-style commit activity grid visualizing your daily study consistency and problem-solving rhythm all semester.'
            },
            {
              Visual: FutureAiRecommendVisual,
              title: 'AI Learning Suggestions',
              subtitle: 'High-Yield Recommendations',
              desc: 'Algorithmic recommendations highlighting high-yield exam topics based on historic departmental question recurrence.'
            },
            {
              Visual: FutureCommunityVisual,
              title: 'Academic Community',
              subtitle: 'Peer Collaborative Channels',
              desc: 'Collaborative peer problem-solving spaces, topic discussion boards, and study group question sharing channels.'
            },
          ].map((item, idx) => {
            const Visual = item.Visual;
            return (
              <FadeIn key={idx} delay={idx * 60}>
                <div className="group h-full p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-violet-400/60 dark:hover:border-violet-500/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="p-2 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700/60 shadow-xs group-hover:scale-105 transition-transform duration-300">
                        <Visual />
                      </div>
                      <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-violet-50 dark:bg-violet-950/60 border border-violet-200/60 dark:border-violet-900/40 text-violet-600 dark:text-violet-400 uppercase tracking-wide">
                        Roadmap
                      </span>
                    </div>
                    <div>
                      <div className="text-[10px] font-mono font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                        {item.subtitle}
                      </div>
                      <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white mt-1 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-[11px] sm:text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                  <div className="pt-3 mt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] font-semibold text-violet-600 dark:text-violet-400">
                    <span>Feature Preview</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 20: FAQ SECTION
      ══════════════════════════════════════════════════════════ */}
      <section id="faq" className="py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900/60 border-y border-slate-200/80 dark:border-slate-800 scroll-mt-20">
        <div className="max-w-4xl mx-auto space-y-12">
          <FadeIn className="text-center space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-bold uppercase tracking-wider">
              Got Questions?
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Clear answers regarding Acadex features, account setup, and platform workflows.
            </p>
          </FadeIn>

          <FadeIn delay={100}>
            <div className="space-y-3">
              {faqs.map((f, i) => (
                <FAQItem key={i} q={f.q} a={f.a} />
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 21: FINAL CALL TO ACTION
      ══════════════════════════════════════════════════════════ */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <FadeIn>
          <div className="rounded-3xl bg-gradient-to-br from-indigo-700 via-indigo-600 to-violet-800 p-8 sm:p-14 text-center text-white space-y-6 shadow-2xl relative overflow-hidden">
            {/* Background ambient lighting */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl -z-0 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-violet-400/20 rounded-full blur-2xl -z-0 pointer-events-none" />

            <div className="relative z-10 max-w-2xl mx-auto space-y-5">
              <span className="px-3.5 py-1.5 rounded-full bg-white/15 text-white text-xs font-bold uppercase tracking-wider border border-white/20">
                Join the Smarter Way to Learn
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                Your Next Semester Starts with Acadex.
              </h2>
              <p className="text-sm sm:text-base text-indigo-100 font-normal leading-relaxed">
                Take control of your academic journey and experience a smarter way to learn, practice, and succeed.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
                <Link
                  to="/register"
                  className="px-8 py-4 rounded-2xl bg-white text-indigo-700 font-extrabold text-sm shadow-xl hover:bg-slate-50 transition-all hover:scale-105"
                >
                  Get Started Today
                </Link>
                <a
                  href="#features"
                  className="px-8 py-4 rounded-2xl bg-indigo-900/60 hover:bg-indigo-900/80 text-white font-bold text-sm border border-indigo-400/30 transition-all"
                >
                  Explore Features
                </a>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* ══════════════════════════════════════════════════════════
          SECTION 22: PROFESSIONAL MULTI-COLUMN FOOTER
      ══════════════════════════════════════════════════════════ */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 py-16 px-4 sm:px-6 lg:px-8 text-slate-600 dark:text-slate-400">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Column 1: ACADEX Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 text-white shadow-md">
                <GraduationCap className="h-5 w-5" />
              </div>
              <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent dark:from-indigo-400 dark:to-violet-400">
                Acadex
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-sm">
              Smart Academic Tracking & Exam Preparation System designed for Computer Science & Engineering and engineering university students.
            </p>
            <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              "Master Your Semester. Prepare Smarter."
            </p>
            <div className="flex items-center gap-3 pt-2 text-slate-400">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900 hover:text-indigo-600 transition-colors" aria-label="GitHub">
                <Github className="w-4 h-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900 hover:text-sky-500 transition-colors" aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900 hover:text-blue-600 transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="mailto:contact@acadex.edu" className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900 hover:text-indigo-600 transition-colors" aria-label="Email">
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Platform */}
          <div className="space-y-3 text-xs">
            <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[11px]">
              Platform
            </h4>
            <ul className="space-y-2">
              <li><Link to="/dashboard" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Student Portal</Link></li>
              <li><Link to="/acadex-ai" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">AI Assistant</Link></li>
              <li><Link to="/mock-tests" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Exam Preparation</Link></li>
              <li><a href="#features" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Features Overview</a></li>
              <li><Link to="/my-semester" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Syllabus Tracking</Link></li>
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div className="space-y-3 text-xs">
            <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[11px]">
              Resources
            </h4>
            <ul className="space-y-2">
              <li><Link to="/pyqs" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">PYQ Bank</Link></li>
              <li><Link to="/resources" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Learning Resources</Link></li>
              <li><Link to="/ai-question-gen" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">AI Question Generator</Link></li>
              <li><Link to="/pdf-tutor" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">PDF Tutor (RAG)</Link></li>
              <li><a href="#faq" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">FAQ & Guidance</a></li>
            </ul>
          </div>

          {/* Column 4: Account & Access */}
          <div className="space-y-3 text-xs">
            <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[11px]">
              Account
            </h4>
            <ul className="space-y-2">
              <li><Link to="/login" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Login</Link></li>
              <li><Link to="/register" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Register Free</Link></li>
              <li><Link to="/profile" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Profile & Settings</Link></li>
              <li><Link to="/admin/dashboard" className="text-rose-600 dark:text-rose-400 font-semibold hover:underline">Admin Portal</Link></li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom Line */}
        <div className="max-w-7xl mx-auto pt-8 mt-12 border-t border-slate-100 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Acadex. All rights reserved.</p>
          <p>Built for CSE and Engineering Academic Excellence.</p>
        </div>
      </footer>

    </div>
  );
};
export default LandingPage;
