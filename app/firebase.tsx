// app/firebase.tsx
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Use your actual Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCReplaceWithYourApiKey",
  authDomain: "expo-fcm-4ec66.firebaseapp.com",
  projectId: "expo-fcm-4ec66",
  storageBucket: "expo-fcm-4ec66.appspot.com",
  messagingSenderId: "115123821318",
  appId: "1:115123821318:android:YOUR_APP_ID_HERE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Setup auth - simplified to avoid RNFBAppModule errors
const auth = getAuth(app);

// Initialize Firestore
const firestore = getFirestore(app);

export { app, auth, firestore };

// Add default export to fix the warning
export default { app, auth, firestore };