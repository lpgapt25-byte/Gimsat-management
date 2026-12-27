
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

// നിങ്ങളുടെ Firebase Config ഇവിടെ ചേർക്കുക
const firebaseConfig = {
    apiKey: "AIzaSyBmGNLyhY3OGkPxWH8kDfROsmBYISTKuCs",
    authDomain: "gimsat-administration.firebaseapp.com",
    projectId: "gimsat-administration",
    storageBucket: "gimsat-administration.firebasestorage.app",
    messagingSenderId: "356098946325",
    appId: "1:356098946325:web:4c49bb1e47e8cafb65251c"
};

// Firebase Initialize
const app = initializeApp(firebaseConfig);

// Database
export const db = getFirestore(app);

// Admin Authentication
export const auth = getAuth(app);
