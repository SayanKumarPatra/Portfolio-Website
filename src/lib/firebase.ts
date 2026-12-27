import { getAnalytics, isSupported } from 'firebase/analytics';
import { getApp, getApps, initializeApp, type FirebaseOptions } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

const DEFAULT_FIREBASE_CONFIG: FirebaseOptions = {
  apiKey: 'AIzaSyC4EnSeyyQw_0a35QDT6SdtnVXG5k9sOGk',
  authDomain: 'sayan-kumar-patra.firebaseapp.com',
  databaseURL: 'https://sayan-kumar-patra-default-rtdb.asia-southeast1.firebasedatabase.app',
  projectId: 'sayan-kumar-patra',
  storageBucket: 'sayan-kumar-patra.firebasestorage.app',
  messagingSenderId: '557492463590',
  appId: '1:557492463590:web:871bc9ec4592cdd25bd827',
  measurementId: 'G-4W80KMWS02',
};

export const firebaseConfig: FirebaseOptions = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || DEFAULT_FIREBASE_CONFIG.apiKey,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || DEFAULT_FIREBASE_CONFIG.authDomain,
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL || DEFAULT_FIREBASE_CONFIG.databaseURL,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || DEFAULT_FIREBASE_CONFIG.projectId,
  storageBucket:
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || DEFAULT_FIREBASE_CONFIG.storageBucket,
  messagingSenderId:
    import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID ||
    DEFAULT_FIREBASE_CONFIG.messagingSenderId,
  appId: import.meta.env.VITE_FIREBASE_APP_ID || DEFAULT_FIREBASE_CONFIG.appId,
  measurementId:
    import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || DEFAULT_FIREBASE_CONFIG.measurementId,
};

export const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const rtdb = getDatabase(app, firebaseConfig.databaseURL);
export const auth = getAuth(app);

export const OWNER_EMAIL = 'sayankumarpatra2006@gmail.com';

export const PORTFOLIO_DB_PATHS = {
  certificateFolders: 'portfolio/certificateFolders',
  certificates: 'portfolio/certificates',
  artworks: 'portfolio/artworks',
  competitions: 'portfolio/competitions',
  experiences: 'portfolio/experiences',
  projects: 'portfolio/projects',
  updates: 'portfolio/updates',
  assets: 'portfolio_assets',
  messages: 'messages',
} as const;

let analyticsInitialized = false;

export async function initFirebaseAnalytics(): Promise<void> {
  if (analyticsInitialized || typeof window === 'undefined' || !firebaseConfig.measurementId) {
    return;
  }
  try {
    const supported = await isSupported();
    if (supported) {
      getAnalytics(app);
      analyticsInitialized = true;
    }
  } catch {
    // Analytics is optional and may be blocked in embedded previews or privacy browsers.
  }
}
