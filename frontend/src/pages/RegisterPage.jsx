import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  GraduationCap,
  Mail,
  Lock,
  User,
  Hash,
  BookOpen,
  ArrowRight,
  Eye,
  EyeOff,
  Brain,
  FileText,
  BarChart3,
  Sparkles,
  Users,
  ShieldCheck,
  CheckCircle2,
  Trophy,
  Target,
  Clock
} from 'lucide-react';

export const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    studentId: '',
    email: '',
    password: '',
    confirmPassword: '',
    department: 'CSE',
    batch: '54th',
    semester: 5
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const departments = ['CSE', 'EEE', 'CCE', 'ETE', 'BBA', 'QSIS'];

  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    { icon: BookOpen, title: 'Course & Syllabus Tracking', desc: 'Manage all your semester courses and track syllabus completion in one place.' },
    { icon: Brain, title: 'AI Study Assistant', desc: 'Get instant explanations, smart notes, and AI-generated flashcards.' },
    { icon: FileText, title: 'PYQ Question Bank', desc: 'Practice previous year questions organized by topic and difficulty.' },
    { icon: BarChart3, title: 'Performance Analytics', desc: 'Detailed dashboards showing grades, progress, and study insights.' },
    { icon: Trophy, title: 'Smart Study Plans', desc: 'AI creates personalized schedules based on exams and weak areas.' },
    { icon: Target, title: 'Mock Tests & Quizzes', desc: 'Timed practice tests with instant scoring and detailed solutions.' },
  ];

  // Auto-rotate active feature
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % features.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (formData.password !== formData.confirmPassword) {
      setErrorMessage('Passwords do not match.');
      return;
    }

    if (formData.password.length < 6) {
      setErrorMessage('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);

    try {
      await register(formData);
      navigate('/dashboard');
    } catch (err) {
      const code = err.code || err.message || '';
      if (code.includes('api-key-not-valid') || code.includes('invalid-api-key')) {
        setErrorMessage('Firebase API Key is missing or invalid in frontend/.env. Please configure your Firebase credentials.');
      } else {
        setErrorMessage(err.message || 'Registration failed.');
      }
      setLoading(false);
    }
  };

  return (
    <div className="w-full flex flex-col lg:flex-row" style={{ minHeight: 'calc(100vh - 64px)' }}>

      {/* ===== LEFT SIDE: Brand & Benefits ===== */}
      <div className="hidden lg:flex lg:w-[48%] xl:w-[50%] relative bg-white dark:bg-slate-950 items-center justify-center px-10 xl:px-16 py-12">

        {/* Subtle background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className="absolute top-20 left-10 w-72 h-72 rounded-full opacity-[0.04] dark:opacity-[0.06]"
            style={{ background: 'radial-gradient(circle, #6366f1, transparent)' }}
          />
          <div
            className="absolute bottom-20 right-16 w-80 h-80 rounded-full opacity-[0.03] dark:opacity-[0.05]"
            style={{ background: 'radial-gradient(circle, #06b6d4, transparent)' }}
          />
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full opacity-[0.02] dark:opacity-[0.03]"
            style={{ background: 'radial-gradient(circle, #8b5cf6, transparent)' }}
          />
        </div>

        <div className="relative z-10 max-w-lg">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-cyan-500 text-white shadow-lg shadow-indigo-500/25">
              <GraduationCap className="h-7 w-7" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Acadex</h1>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Academic Tracker & AI Exam Prep</p>
            </div>
          </div>

          {/* Headline */}
          <div className="mb-8">
            <h2 className="text-[2.5rem] xl:text-[2.75rem] leading-[1.15] font-extrabold text-slate-900 dark:text-white">
              Start your journey to
              <br />
              <span className="bg-gradient-to-r from-indigo-600 via-violet-500 to-cyan-500 bg-clip-text text-transparent">
                academic excellence.
              </span>
            </h2>
            <p className="mt-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Create your student profile to access your semester courses, syllabus progress, AI exam tools and question banks.
            </p>
          </div>

          {/* Feature Cards with Auto-Rotate Highlight Transition */}
          <div className="space-y-3">
            {features.map((f, i) => {
              const isActive = i === activeFeature;
              return (
                <div
                  key={i}
                  onClick={() => setActiveFeature(i)}
                  className={`flex items-center gap-4 p-3.5 sm:p-4 rounded-2xl cursor-pointer transition-all duration-500 border ${
                    isActive
                      ? 'bg-indigo-50 dark:bg-indigo-950/40 border-indigo-200 dark:border-indigo-800 shadow-md shadow-indigo-500/5'
                      : 'bg-transparent border-transparent hover:bg-slate-50 dark:hover:bg-slate-900/50'
                  }`}
                >
                  <div
                    className={`flex-shrink-0 flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-500 ${
                      isActive
                        ? 'bg-gradient-to-br from-indigo-600 to-cyan-500 text-white shadow-md'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    <f.icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3
                      className={`text-sm font-bold transition-colors duration-300 ${
                        isActive ? 'text-indigo-700 dark:text-indigo-300' : 'text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {f.title}
                    </h3>
                    <p
                      className={`text-xs leading-relaxed mt-0.5 transition-all duration-500 overflow-hidden ${
                        isActive ? 'max-h-12 opacity-100 text-slate-600 dark:text-slate-400' : 'max-h-0 opacity-0'
                      }`}
                    >
                      {f.desc}
                    </p>
                  </div>
                  {isActive && (
                    <div className="flex-shrink-0 w-1.5 h-8 rounded-full bg-gradient-to-b from-indigo-500 to-cyan-500" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Trust badges */}
          <div className="flex items-center gap-6 mt-8 pt-6 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-indigo-500" />
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">AI-Powered</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-cyan-500" />
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">24/7 Access</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-amber-500" />
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">Smart Learning</span>
            </div>
          </div>
        </div>
      </div>

      {/* ===== RIGHT SIDE: Registration Form ===== */}
      <div className="flex-1 lg:w-[52%] xl:w-[50%] flex items-center justify-center px-6 py-10 lg:py-8 bg-slate-50 dark:bg-slate-900 lg:border-l border-slate-200 dark:border-slate-800">
        <div className="w-full max-w-lg space-y-5">

          {/* Header */}
          <div className="text-center lg:text-left space-y-1">
            <Link to="/" className="inline-flex items-center gap-2 mb-2 lg:hidden">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-500 text-white shadow-md">
                <GraduationCap className="h-6 w-6" />
              </div>
              <span className="font-extrabold text-2xl bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                Acadex
              </span>
            </Link>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Create Student Profile</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Enter your academic details to get started with Acadex
            </p>
          </div>

          {errorMessage && (
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-400 text-xs font-medium text-center">
              {errorMessage}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Your Full Name"
                    className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 transition-all placeholder:text-slate-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Student ID
                </label>
                <div className="relative">
                  <Hash className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    name="studentId"
                    required
                    value={formData.studentId}
                    onChange={handleChange}
                    placeholder="2023-1-60-089"
                    className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 transition-all placeholder:text-slate-400"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="student@university.edu"
                  className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 transition-all placeholder:text-slate-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Department
                </label>
                <select
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 text-xs rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 transition-all"
                >
                  {departments.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Batch
                </label>
                <input
                  type="text"
                  name="batch"
                  value={formData.batch}
                  onChange={handleChange}
                  placeholder="54th"
                  className="w-full px-3 py-2.5 text-xs rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 transition-all placeholder:text-slate-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Current Semester
                </label>
                <select
                  name="semester"
                  value={formData.semester}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 text-xs rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 transition-all"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                    <option key={s} value={s}>
                      Semester {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Min 6 characters"
                    className="w-full pl-10 pr-9 py-2.5 text-xs rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 transition-all placeholder:text-slate-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                  >
                    {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    required
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Repeat password"
                    className="w-full pl-10 pr-9 py-2.5 text-xs rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 transition-all placeholder:text-slate-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                  >
                    {showConfirmPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] text-white font-bold text-xs shadow-md shadow-indigo-500/20 transition-all flex items-center justify-center gap-2 mt-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Registering Profile...</span>
                </>
              ) : (
                <>
                  <span>Complete Registration</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Sign In Link */}
          <p className="text-center text-xs text-slate-500 dark:text-slate-400 pt-1">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline">
              Sign In Here
            </Link>
          </p>

          {/* Mobile perks preview */}
          <div className="lg:hidden mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
            <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-600 dark:text-slate-300 font-medium">
              <div className="flex items-center gap-1.5 p-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                <BookOpen className="w-3.5 h-3.5 text-indigo-500" /> Syllabus Tracker
              </div>
              <div className="flex items-center gap-1.5 p-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                <Brain className="w-3.5 h-3.5 text-cyan-500" /> AI Exam Prep
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};
