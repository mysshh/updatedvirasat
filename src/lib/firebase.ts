import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  projectId: "modified-doodad-shh41",
  appId: "1:1063823143246:web:a620708a504f4ef232ae1f",
  apiKey: "AIzaSyBtrtfHWyojIEnbnA_BtWSdyGx5w_o54Nk",
  authDomain: "modified-doodad-shh41.firebaseapp.com",
  storageBucket: "modified-doodad-shh41.firebasestorage.app",
  messagingSenderId: "1063823143246",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
