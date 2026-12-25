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
// Console setup DONE 2026-12-25 (owner's Chrome): Web app
// registered, Google + Email/Password enabled, authorized domains
// confirmed (homerepairhow.web.app, homerepairhow.firebaseapp.com,
// localhost). A Firestore database exists in the console from
// before the no-Firestore order — this code must not use it.
// Firebase Analytics is intentionally NOT initialized anywhere.
// ============================================================

export const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyCvM0z5CTlkluQMioAFE3WsG5NbvtStSKg',
  authDomain: 'homerepairhow.firebaseapp.com',
  projectId: 'homerepairhow',
  storageBucket: 'homerepairhow.firebasestorage.app',
  messagingSenderId: '832804421399',
  appId: '1:832804421399:web:90d04008c68c277fa04152',
};

export const isFirebaseConfigured = () =>
  Object.values(FIREBASE_CONFIG).every((v) => v.trim().length > 0);
