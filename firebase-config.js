<!-- firebase-config.js -->
<script type="module">
  // --- Firebase config added by user ---
  export const firebaseConfig = {
    apiKey: "AIzaSyBuHBooAMJxZ8zr5MrhT22bKDJBABegOys",
    authDomain: "d4xowner.firebaseapp.com",
    databaseURL: "https://d4xowner-default-rtdb.firebaseio.com",
    projectId: "d4xowner",
    storageBucket: "d4xowner.firebasestorage.app",
    messagingSenderId: "563972856555",
    appId: "1:563972856555:web:aff03b2f4d06676cbfbcae",
    measurementId: "G-6P9VNVDEJV"
  };

  import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-app.js";
  import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-auth.js";
  import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-firestore.js";

  const app = initializeApp(firebaseConfig);
  export const auth = getAuth(app);
  export const db = getFirestore(app);

  // Utility: requireAuth for protected pages
  export function requireAuth(redirect = "index.html") {
    return new Promise((resolve) => {
      onAuthStateChanged(auth, (user) => {
        if (!user) {
          window.location.href = redirect;
        } else {
          resolve(user);
        }
      });
    });
  }

  // Utility: sign out
  export function logout() {
    return signOut(auth);
  }
</script>