// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"
import { getDatabase } from "firebase/database";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDkwwREZ13PhG1M-8oJ-JeBkS_yS_x6nVI",
  authDomain: "desweb-37328.firebaseapp.com",
  databaseURL: "https://desweb-37328-default-rtdb.firebaseio.com",
  projectId: "desweb-37328",
  storageBucket: "desweb-37328.firebasestorage.app",
  messagingSenderId: "1028827463079",
  appId: "1:1028827463079:web:787c2b870c1e90d28cca82",
  measurementId: "G-HX1FMWJL0K"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const database = getDatabase(app);
export {auth,app,database}; 
