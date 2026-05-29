import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js';
import {
  getAuth,
  GoogleAuthProvider,
  browserLocalPersistence,
  browserSessionPersistence
} from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js';
import { getDatabase } from 'https://www.gstatic.com/firebasejs/10.12.5/firebase-database.js';

const firebaseConfig = {
  apiKey: 'AIzaSyAdqzCsH0CRXpx7BNTfjMW1D9-iZdNYTX0',
  authDomain: 'tenvora888.firebaseapp.com',
  projectId: 'tenvora888',
  storageBucket: 'tenvora888.firebasestorage.app',
  messagingSenderId: '433699699231',
  appId: '1:433699699231:web:7910c39251621f2c23b32a'
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);
const googleProvider = new GoogleAuthProvider();

googleProvider.setCustomParameters({ prompt: 'select_account' });

export {
  app,
  auth,
  db,
  googleProvider,
  browserLocalPersistence,
  browserSessionPersistence,
  firebaseConfig
};
