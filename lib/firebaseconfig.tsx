// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"
import { getDatabase } from "firebase/database";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyADjrJ5C5xirQ0Xa1KoEOn4Hqibsc1nkkE",
  authDomain: "desweb-6557c.firebaseapp.com",
  projectId: "desweb-6557c",
  storageBucket: "desweb-6557c.firebasestorage.app",
  messagingSenderId: "930855412869",
  appId: "1:930855412869:web:eddbb1392dcbe2fa46b5ec",
  measurementId: "G-7396F3NH48"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const database = getDatabase(app);
export {auth,app,database}; 
