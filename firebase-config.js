// ===========================================================
// FIREBASE CONFIG — fill this in with YOUR OWN free Firebase
// project keys. See README.md "Setup" section for the
// step-by-step (takes about 5 minutes, no credit card needed).
//
// Project Settings → General → "Your apps" → SDK setup and
// configuration → paste the config object here.
// ===========================================================

export const firebaseConfig = {
  apiKey: "PASTE_YOUR_API_KEY",
  authDomain: "PASTE_YOUR_PROJECT.firebaseapp.com",
  databaseURL: "https://PASTE_YOUR_PROJECT-default-rtdb.firebaseio.com",
  projectId: "PASTE_YOUR_PROJECT",
  storageBucket: "PASTE_YOUR_PROJECT.appspot.com",
  messagingSenderId: "PASTE_YOUR_SENDER_ID",
  appId: "PASTE_YOUR_APP_ID"
};

// Change this to your own secret word — it "locks" the admin
// page on the client side. It is NOT strong security (anyone
// who reads the source could find it), it's just a friendly
// lock to stop your girlfriend from accidentally opening the
// admin page. Don't reuse a real password here.
export const ADMIN_PASSCODE = "ourlove2026";
