import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  sendPasswordResetEmail,
  onAuthStateChanged
} from 'firebase/auth';
import { auth, googleProvider } from '../config/firebase';
import { apiRequest } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const ADMIN_EMAILS = [
    'muhammadashikurrahman2892@gmail.com'
  ];

  // Sync profile from backend MongoDB database
  const fetchProfile = async (token, userObj = null) => {
    try {
      if (token) {
        localStorage.setItem('acadex_token', token);
      }
      const res = await apiRequest('/auth/me');
      const user = res.user;
      const email = user?.email || userObj?.email || currentUser?.email || '';
      if (ADMIN_EMAILS.includes(email.toLowerCase()) && user) {
        user.role = 'admin';
      }
      setUserProfile(user);
    } catch (err) {
      console.warn('Could not fetch MongoDB user profile:', err.message);
      // Fallback profile using actual authenticated user credentials (never mock demo student)
      const email = userObj?.email || currentUser?.email || '';
      if (!email && !userObj && !currentUser) {
        setUserProfile(null);
        return;
      }
      const isUserAdmin = ADMIN_EMAILS.includes(email.toLowerCase());
      const displayName = userObj?.displayName || currentUser?.displayName || (email ? email.split('@')[0] : 'Student');
      setUserProfile({
        _id: userObj?.uid || currentUser?.uid || '',
        firebaseUid: userObj?.uid || currentUser?.uid || '',
        fullName: displayName,
        email: email,
        studentId: '',
        department: 'CSE',
        batch: '',
        semester: 1,
        role: isUserAdmin ? 'admin' : 'student'
      });
    }
  };

  useEffect(() => {
    let unsubscribe = () => {};

    if (auth) {
      unsubscribe = onAuthStateChanged(auth, async (user) => {
        if (user) {
          setCurrentUser(user);
          try {
            const token = await user.getIdToken();
            await fetchProfile(token, user);
          } catch (e) {
            console.warn('Token error:', e);
          }
        } else {
          const localToken = localStorage.getItem('acadex_token');
          if (localToken && localToken.startsWith('demo-token-')) {
            localStorage.removeItem('acadex_token');
          }
          setCurrentUser(null);
          setUserProfile(null);
        }
        setLoading(false);
      });
    } else {
      setLoading(false);
    }

    return () => unsubscribe();
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      const token = await result.user.getIdToken();
      await fetchProfile(token);
      return result.user;
    } catch (err) {
      setLoading(false);
      throw err;
    }
  };

  const register = async (data) => {
    setLoading(true);
    try {
      const result = await createUserWithEmailAndPassword(auth, data.email, data.password);
      const token = await result.user.getIdToken();
      localStorage.setItem('acadex_token', token);

      // Create MongoDB User profile
      const profileRes = await apiRequest('/auth/register', {
        method: 'POST',
        body: JSON.stringify({
          firebaseUid: result.user.uid,
          fullName: data.fullName,
          email: data.email,
          studentId: data.studentId,
          department: data.department,
          batch: data.batch,
          semester: parseInt(data.semester) || 5
        })
      });

      setUserProfile(profileRes.user);
      setCurrentUser(result.user);
      setLoading(false);
      return result.user;
    } catch (err) {
      setLoading(false);
      throw err;
    }
  };

  const googleLogin = async () => {
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const token = await result.user.getIdToken();
      localStorage.setItem('acadex_token', token);

      // Try registering/fetching MongoDB user profile
      const isAdminEmail = ADMIN_EMAILS.includes(result.user.email?.toLowerCase());
      try {
        await apiRequest('/auth/register', {
          method: 'POST',
          body: JSON.stringify({
            firebaseUid: result.user.uid,
            fullName: result.user.displayName || (isAdminEmail ? 'Muhammad Ashikur Rahman (Admin)' : 'Acadex Student'),
            email: result.user.email,
            studentId: isAdminEmail ? 'ADM-002' : '',
            department: 'CSE',
            batch: isAdminEmail ? 'Faculty' : '54th',
            semester: isAdminEmail ? 8 : 5
          })
        });
      } catch (e) {
        // Profile already exists
      }

      await fetchProfile(token, result.user);
      setLoading(false);
      return result.user;
    } catch (err) {
      setLoading(false);
      throw err;
    }
  };

  // Demo accounts for fast UI testing
  const demoStudentLogin = async () => {
    setLoading(true);
    const token = 'demo-token-demo-user-student';
    localStorage.setItem('acadex_token', token);
    const mockUser = {
      uid: 'demo-user-student',
      email: 'student@university.edu',
      displayName: 'Student'
    };
    setCurrentUser(mockUser);
    setUserProfile({
      _id: 'demo-user-student',
      firebaseUid: 'demo-user-student',
      fullName: 'Student',
      email: 'student@university.edu',
      studentId: 'STU-001',
      department: 'CSE',
      batch: 'Regular',
      semester: 1,
      role: 'student'
    });
    setLoading(false);
  };

  const demoAdminLogin = async () => {
    setLoading(true);
    const token = 'demo-token-user-admin-ashikur';
    localStorage.setItem('acadex_token', token);
    const mockUser = {
      uid: 'user-admin-ashikur',
      email: 'muhammadashikurrahman2892@gmail.com',
      displayName: 'Muhammad Ashikur Rahman (Admin)'
    };
    setCurrentUser(mockUser);
    setUserProfile({
      _id: 'user-admin-ashikur',
      firebaseUid: 'muhammadashikurrahman2892@gmail.com',
      fullName: 'Muhammad Ashikur Rahman (Admin)',
      email: 'muhammadashikurrahman2892@gmail.com',
      studentId: 'ADM-001',
      department: 'CSE',
      batch: 'Faculty',
      semester: 8,
      role: 'admin'
    });
    setLoading(false);
  };

  const logout = async () => {
    setLoading(true);
    localStorage.removeItem('acadex_token');
    if (auth) {
      try { await signOut(auth); } catch (e) {}
    }
    setCurrentUser(null);
    setUserProfile(null);
    setLoading(false);
  };

  const resetPassword = (email) => {
    return sendPasswordResetEmail(auth, email);
  };

  const updateUserProfile = (updatedData) => {
    setUserProfile(prev => ({
      ...prev,
      ...updatedData
    }));
  };

  const value = {
    currentUser,
    userProfile,
    setUserProfile,
    updateUserProfile,
    loading,
    login,
    register,
    googleLogin,
    demoStudentLogin,
    demoAdminLogin,
    logout,
    resetPassword,
    isAdmin: userProfile?.role === 'admin'
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
