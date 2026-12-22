import { initializeApp } from 'firebase/app';
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from 'firebase/app-check';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyAaYYhXcEn9nO4-3dJu3kf6MWCAraE8h5Q',
  authDomain: 'restopilot-20261213.firebaseapp.com',
  projectId: 'restopilot-20261213',
  storageBucket: 'restopilot-20261213.firebasestorage.app',
  messagingSenderId: '174369136728',
  appId: '1:174369136728:web:800577c146bb890f4b6a2d',
};

// Public reCAPTCHA Enterprise site key registered in Firebase App Check for
// the RestoPilot web app (allowed domains: GitHub Pages site + localhost).
const APP_CHECK_SITE_KEY = '6LfkL04uAAAAAGG-4VZGxPoaFSK9o2tRORl_-PFT';

const firebaseApp = initializeApp(firebaseConfig);
// Separate app/session for the public QR menu so customer anonymous auth
// never replaces an admin session signed in on the same browser.
const qrApp = initializeApp(firebaseConfig, 'restopilot-qr-client');

function initAppCheck(app) {
  try {
    if (typeof window === 'undefined') return null;
    if (window.RESTOPILOT_DISABLE_APP_CHECK === true) return null;
    return initializeAppCheck(app, {
      provider: new ReCaptchaEnterpriseProvider(APP_CHECK_SITE_KEY),
      isTokenAutoRefreshEnabled: true,
    });
  } catch (error) {
    console.warn('[RestoPilot] Initialisation App Check impossible.', error);
    return null;
  }
}

// Both the admin app and the anonymous QR menu must send App Check tokens so
// Firestore/Auth requests can be verified once enforcement is enabled.
initAppCheck(firebaseApp);
initAppCheck(qrApp);

export const auth = getAuth(firebaseApp);
export const db = getFirestore(firebaseApp);
export const qrAuth = getAuth(qrApp);
export const qrDb = getFirestore(qrApp);
export const ADMIN_UID = 'PrBbJKUTVrgLyKscHxYhUthWiIy2';
export const ADMIN_EMAIL = 'admin@restopilot.app';
