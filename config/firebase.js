import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCk6YpfTdZn3_M04v-JDSUS7jh5k9wPBm8",
  authDomain: "aidbolt.firebaseapp.com",
  projectId: "aidbolt",
  storageBucket: "aidbolt.firebasestorage.app",
  messagingSenderId: "874192502866",
  appId: "1:874192502866:web:a5a9f88acaf7d8d805df8b",
  measurementId: "G-HMQTC375Y0"
};
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

export default app;
