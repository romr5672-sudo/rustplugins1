import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { 
    getFirestore, collection, addDoc, getDocs, deleteDoc, doc, 
    updateDoc, query, where, getDoc, orderBy, limit 
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { 
    getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, 
    signOut, onAuthStateChanged 
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

// ТВОЙ КОНФИГ (скопировал из Firebase)
const firebaseConfig = {
    apiKey: "AIzaSyBM2bAMTs_GyM08u8y1A9klzYWR5kSHhho",
    authDomain: "rustplugins-1ae41.firebaseapp.com",
    projectId: "rustplugins-1ae41",
    storageBucket: "rustplugins-1ae41.firebasestorage.app",
    messagingSenderId: "778593247193",
    appId: "1:778593247193:web:f7118aecfa009ca2cb43c8",
    measurementId: "G-SFGLY6XV86"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { 
    db, auth, collection, addDoc, getDocs, deleteDoc, doc, 
    updateDoc, query, where, getDoc, orderBy, limit,
    createUserWithEmailAndPassword, signInWithEmailAndPassword,
    signOut, onAuthStateChanged
};