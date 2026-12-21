import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { initializeFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

export const USE_FIREBASE = true;

export const firebaseConfig = {
  apiKey: "AIzaSyCZrGcdzDLY_mVHA00t-cTJh1z_wVfYgJY",
  authDomain: "apps-1e1b9.firebaseapp.com",
  projectId: "apps-1e1b9",
  storageBucket: "apps-1e1b9.firebasestorage.app",
  messagingSenderId: "753157803260",
  appId: "1:753157803260:web:b8d0d222aa0736e3291b79"
};

let app = null, firestore = null, auth = null;

if (USE_FIREBASE) {
  app = initializeApp(firebaseConfig);
  firestore = initializeFirestore(app, {
    experimentalForceLongPolling: true,
    useFetchStreams: false
  });
  auth = getAuth(app);
}

export { app, firestore, auth };
