const admin = require('firebase-admin');

let firebaseAdminInitialized = false;

try {
  if (
    process.env.FIREBASE_PROJECT_ID &&
    process.env.FIREBASE_CLIENT_EMAIL &&
    process.env.FIREBASE_PRIVATE_KEY &&
    process.env.FIREBASE_PRIVATE_KEY.length > 20
  ) {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
      }),
    });
    firebaseAdminInitialized = true;
    console.log('[Acadex Firebase Admin]: Successfully initialized.');
  } else {
    console.log('[Acadex Firebase Admin]: Environment credentials not provided. Operating in Development Mode.');
  }
} catch (error) {
  console.warn('[Acadex Firebase Admin Notice]: Initialization skipped or failed:', error.message);
}

module.exports = {
  admin,
  firebaseAdminInitialized,
};
