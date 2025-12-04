
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCcr7m0r9x7ZEUbZzZe_lgGuwuxGQQDzCE",
  authDomain: "zapshipt.firebaseapp.com",
  projectId: "zapshipt",
  storageBucket: "zapshipt.firebasestorage.app",
  messagingSenderId: "442384301896",
  appId: "1:442384301896:web:fbe1084bc1a3237a977d7d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export {app,auth}
