
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import {
    getFirestore
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

import {
    getAuth
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

const firebaseConfig = {

    apiKey: "AIzaSyBmGNLyhY3OGkPxWH8kDfROsmBYISTKuCs",

    authDomain: "gimsat-administration.firebaseapp.com",

    projectId: "gimsat-administration",

    storageBucket: "gimsat-administration.firebasestorage.app",

    messagingSenderId: "356098946325",

    appId: "1:356098946325:web:4c49bb1e47e8cafb65251c"

};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

export const auth = getAuth(app);
<script src="../gimsat-keyboard-navigation.js"></script>