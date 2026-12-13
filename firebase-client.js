import { initializeApp } from 'firebase/app';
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

const firebaseApp = initializeApp(firebaseConfig);

export const auth = getAuth(firebaseApp);
export const db = getFirestore(firebaseApp);
export const ADMIN_UID = 'PrBbJKUTVrgLyKscHxYhUthWiIy2';
export const ADMIN_EMAIL = 'admin@restopilot.app';
