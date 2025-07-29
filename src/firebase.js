import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, collection, getDocs } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCniA8S6ZFNBv9xhAXDD3yMR6yk4UNhf-E",
  authDomain: "clone-892d6.firebaseapp.com",
  projectId: "clone-892d6",
  storageBucket: "clone-892d6.firebasestorage.app",
  messagingSenderId: "681194881747",
  appId: "1:681194881747:web:539060c061184fe18a4a26",
  measurementId: "G-Z27KPJDX4F"
};
const firebaseApp = initializeApp(firebaseConfig);

const db = getFirestore(firebaseApp);

const auth = getAuth(firebaseApp);

export {db, auth};