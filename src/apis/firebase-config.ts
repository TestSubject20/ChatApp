import AsyncStorage from "@react-native-async-storage/async-storage";
import { getApp, getApps, initializeApp } from "firebase/app";
import {
    Auth, 
    getAuth,
    // We use a dynamic require for persistence to avoid "window is not defined" on web
} from "firebase/auth";
import { collection, getFirestore } from "firebase/firestore";
import { Platform } from "react-native";

// 1. Your verified keys from the Firebase Console
const firebaseConfig = {
  apiKey: "AIzaSyArwvNTPwB3hKCsyaMuJ5u5O_3dgB-N_HI",
  authDomain: "chatproject-15cd8.firebaseapp.com",
  projectId: "chatproject-15cd8",
  storageBucket: "chatproject-15cd8.firebasestorage.app",
  messagingSenderId: "379841375330",
  appId: "1:379841375330:web:56c1efceaa10f0caefb53b",
  measurementId: "G-GFLBPPT2EL"
};

// 2. Initialize the App (Prevents duplicate app errors during hot reload)
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

// 3. Setup Auth with Platform-specific persistence
let auth: Auth;

if (Platform.OS === 'web') { 
    // Standard web auth
    auth = getAuth(app); 
} else { 
    try { 
        // Mobile-specific persistence (stays logged in after closing app)
        const { initializeAuth, getReactNativePersistence } = require("firebase/auth");
        auth = initializeAuth(app, { 
            persistence: getReactNativePersistence(AsyncStorage) 
        }); 
    } catch (e) { 
        auth = getAuth(app); 
    }
}

// 4. Export everything for your context and components
export { auth };
export const db = getFirestore(app);
export const usersRef = collection(db, "users");
export const roomRef = collection(db, "rooms");