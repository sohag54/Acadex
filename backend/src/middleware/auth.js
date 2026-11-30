const { admin, firebaseAdminInitialized } = require('../config/firebase');
const User = require('../models/User');
const { inMemoryStore } = require('../store/inMemoryStore');
const { getIsConnected } = require('../config/db');

const verifyFirebaseToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Unauthorized. Missing or malformed Authorization header.' });
    }

    const token = authHeader.split('Bearer ')[1];
    let firebaseUid = null;
    let decodedEmail = null;
    let decodedName = null;

    if (firebaseAdminInitialized) {
      try {
        const decodedToken = await admin.auth().verifyIdToken(token);
        firebaseUid = decodedToken.uid;
        decodedEmail = decodedToken.email;
        decodedName = decodedToken.name;
      } catch (err) {
        // Fallback for dev-tokens if admin SDK token verification fails in dev mode
        if (process.env.NODE_ENV === 'development' && token.startsWith('demo-token-')) {
          firebaseUid = token.replace('demo-token-', '');
        } else {
          return res.status(401).json({ message: 'Invalid or expired authentication token.' });
        }
      }
    } else {
      // In dev mode without active Firebase Admin credentials
      if (token.startsWith('demo-token-')) {
        firebaseUid = token.replace('demo-token-', '');
      } else {
        // Simple token format decoding for dev mode
        try {
          const payload = JSON.parse(Buffer.from(token.split('.')[1] || '', 'base64').toString() || '{}');
          firebaseUid = payload.sub || payload.user_id || payload.uid || 'demo-user-student';
          decodedEmail = payload.email;
          decodedName = payload.name;
        } catch (e) {
          firebaseUid = 'demo-user-student';
        }
      }
    }

    if (!firebaseUid) {
      return res.status(401).json({ message: 'Unauthorized. Invalid token structure.' });
    }

    let user = null;
    if (getIsConnected()) {
      user = await User.findOne({ firebaseUid });
      if (!user) {
        // If user not yet in database (e.g. initial sign in via Google), auto-create or check email
        if (decodedEmail) {
          user = await User.findOne({ email: decodedEmail });
          if (user) {
            user.firebaseUid = firebaseUid;
            await user.save();
          }
        }
      }
    } else {
      // Fallback in-memory user store
      user = inMemoryStore.users.find(u => u.firebaseUid === firebaseUid || u._id === firebaseUid);
    }

    const ADMIN_EMAILS = [
      'muhammadashikurrahman2892@gmail.com'
    ];

    const isAdminEmail = decodedEmail && ADMIN_EMAILS.includes(decodedEmail.toLowerCase());

    if (!user && isAdminEmail) {
      // Auto-provision admin account for designated admin emails
      const adminData = {
        firebaseUid,
        fullName: decodedName || 'Muhammad Ashikur Rahman (Admin)',
        email: decodedEmail.toLowerCase(),
        studentId: 'ADM-002',
        department: 'CSE',
        batch: 'Faculty',
        semester: 8,
        role: 'admin',
        profileImage: ''
      };

      if (getIsConnected()) {
        user = await User.create(adminData);
      } else {
        user = { _id: `mem-admin-${Date.now()}`, ...adminData };
        inMemoryStore.users.push(user);
      }
    }

    if (!user) {
      // Attach transient user details for registration endpoints
      req.transientUser = {
        firebaseUid,
        email: decodedEmail,
        fullName: decodedName
      };
      return res.status(404).json({
        message: 'User profile not found in database. Please complete registration.',
        needsRegistration: true,
        firebaseUid
      });
    }

    // Ensure role is admin if in ADMIN_EMAILS
    if (isAdminEmail && user.role !== 'admin') {
      user.role = 'admin';
      if (getIsConnected()) {
        await User.updateOne({ _id: user._id }, { $set: { role: 'admin' } });
      }
    }

    req.user = user;
    next();
  } catch (error) {
    console.error('Auth Middleware Error:', error);
    return res.status(500).json({ message: 'Authentication process failed.', error: error.message });
  }
};

const requireAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Forbidden. Access restricted to administrator accounts only.' });
  }
  next();
};

module.exports = {
  verifyFirebaseToken,
  requireAdmin
};
