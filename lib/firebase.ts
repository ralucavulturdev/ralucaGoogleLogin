import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyBO2QVDI-raecVL8YVb3Wnt51iFM93Erg8',
  authDomain: 'login-app-953d0.firebaseapp.com',
  projectId: 'login-app-953d0',
  storageBucket: 'login-app-953d0.firebasestorage.app',
  messagingSenderId: '837641108624',
  appId: '1:837641108624:web:8a5c2d8b411edb3543ec15',
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
