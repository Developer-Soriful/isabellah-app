// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCvnHYxNBJXxYq5tpVWRMgbI5ndIyQjsLA",
  authDomain: "ugc-marketplace-37ec6.firebaseapp.com",
  projectId: "ugc-marketplace-37ec6",
  storageBucket: "ugc-marketplace-37ec6.firebasestorage.app",
  messagingSenderId: "307048452860",
  appId: "1:307048452860:web:e80a1a2d18bde5a3763d79",
  measurementId: "G-JH5ZPWSXCG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app)
const db = getFirestore(app);


export { app, analytics, auth, db }