// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDEHeuWPlXfymUJKCzXuwZvH1FKOhoCvQ0",
  authDomain: "emsproject09.firebaseapp.com",
  projectId: "emsproject09",
  storageBucket: "emsproject09.firebasestorage.app",
  messagingSenderId: "728154676854",
  appId: "1:728154676854:web:70af3ad57449d53b3d0957"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

//We are connecting our app with db
export const db = getFirestore(app)