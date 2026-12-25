// ============================================================
// HomeRepairHow Firebase configuration (project: homerepairhow)
// ------------------------------------------------------------
// Paste the web app config from the Firebase console here
// (Project settings > Your apps > Web app). Until every value is
// filled, isFirebaseConfigured() is false and login UI stays
// hidden — guides remain fully usable without an account.
// There is no save/bookmark option and no Firestore database.
//
// The Firebase web apiKey is a public identifier, not a secret.
// Security comes from the authorized-domains list in the console.
//
// Console setup still needed (owner's Chrome):
//   1. Register a Web app in project "homerepairhow", paste config.
//   2. Authentication > Sign-in method: enable Google and
//      Email/Password.
//   3. Authentication > Settings > Authorized domains: make sure
//      homerepairhow.web.app and homerepairhow.firebaseapp.com
//      are listed (add localhost for local testing).
// Firebase Analytics is intentionally NOT initialized anywhere.
// ============================================================

export const FIREBASE_CONFIG = {
  apiKey: '',
  authDomain: '',
  projectId: '',
  storageBucket: '',
  messagingSenderId: '',
  appId: '',
};

export const isFirebaseConfigured = () =>
  Object.values(FIREBASE_CONFIG).every((v) => v.trim().length > 0);
