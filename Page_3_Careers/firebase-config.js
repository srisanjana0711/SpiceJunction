// FIREBASE IMPORTS

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.13.0/firebase-app.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/12.13.0/firebase-firestore.js";

import { 
    getAuth 
} from "https://www.gstatic.com/firebasejs/12.13.0/firebase-auth.js";

// FIREBASE CONFIG

const firebaseConfig = {

    apiKey: "AIzaSyBreodJn7PiXB0R5lnz8ToJqEQ8Z4bzXoI",

    authDomain: "spice-junction-dace2.firebaseapp.com",

    projectId: "spice-junction-dace2",

    storageBucket: "spice-junction-dace2.firebasestorage.app",

    messagingSenderId: "541253878527",

    appId: "1:541253878527:web:bff17c2ae56447fa1a42ca"
};

// INITIALIZE FIREBASE

const app = initializeApp(firebaseConfig);

// EXPORTS

export const db = getFirestore(app);

export const auth = getAuth(app);