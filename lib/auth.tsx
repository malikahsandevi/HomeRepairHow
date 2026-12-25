'use client';

/**
 * Optional Firebase Auth login/profile (handbook styling). There
 * is deliberately NO save/bookmark option and nothing is stored
 * in Firestore or any server database. Guides are fully usable
 * without an account. The Firebase SDK loads lazily in the browser
 * and only when lib/firebase-config.ts is filled — while
 * unconfigured, login controls render nothing.
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import Link from 'next/link';
import {
  Eye,
  EyeOff,
  Hammer,
  LoaderCircle,
  LogOut,
  ShieldAlert,
  User,
  X,
} from 'lucide-react';
import { FIREBASE_CONFIG, isFirebaseConfigured } from '@/lib/firebase-config';

export interface AuthUser {
  uid: string;
  name: string;
  email: string;
  provider: string;
  createdAt: string | null;
}

interface AuthContextValue {
  configured: boolean;
  user: AuthUser | null;
  loading: boolean;
  openLogin: () => void;
  signOutUser: () => Promise<void>;
  refreshUser: () => void;
}

const AuthContext = createContext<AuthContextValue>({
  configured: false,
  user: null,
  loading: false,
  openLogin: () => {},
  signOutUser: async () => {},
  refreshUser: () => {},
});

export const useAuth = () => useContext(AuthContext);

type FirebaseModules = {
  app: typeof import('firebase/app');
  auth: typeof import('firebase/auth');
};

let modulesPromise: Promise<FirebaseModules> | null = null;
function loadFirebase(): Promise<FirebaseModules> {
  if (!modulesPromise) {
    modulesPromise = Promise.all([import('firebase/app'), import('firebase/auth')]).then(
      ([app, auth]) => ({ app, auth }),
    );
  }
  return modulesPromise;
}

async function getServices() {
  const mods = await loadFirebase();
  const app = mods.app.getApps().length
    ? mods.app.getApp()
    : mods.app.initializeApp(FIREBASE_CONFIG);
  return { mods, auth: mods.auth.getAuth(app) };
}

function toAuthUser(u: import('firebase/auth').User): AuthUser {
  return {
    uid: u.uid,
    name: u.displayName || u.email?.split('@')[0] || 'Reader',
    email: u.email || '',
    provider: u.providerData[0]?.providerId || 'password',
    createdAt: u.metadata.creationTime || null,
  };
}

function friendlyError(code: string): string {
  switch (code) {
    case 'auth/invalid-email':
      return 'That email address does not look right.';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Email or password is incorrect.';
    case 'auth/email-already-in-use':
      return 'An account with this email already exists — log in instead.';
    case 'auth/weak-password':
      return 'Use a password of at least 6 characters.';
    case 'auth/popup-closed-by-user':
      return 'The Google sign-in window was closed before finishing.';
    case 'auth/network-request-failed':
      return 'Network problem — check your connection and try again.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Wait a few minutes and try again.';
    default:
      return 'Something went wrong. Please try again.';
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const configured = isFirebaseConfigured();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(configured);
  const [loginOpen, setLoginOpen] = useState(false);
  const rawUser = useRef<import('firebase/auth').User | null>(null);

  useEffect(() => {
    if (!configured) return;
    let unsub = () => {};
    let cancelled = false;
    getServices()
      .then(({ mods, auth }) => {
        if (cancelled) return;
        unsub = mods.auth.onAuthStateChanged(auth, (u) => {
          rawUser.current = u;
          setUser(u ? toAuthUser(u) : null);
          setLoading(false);
        });
      })
      .catch(() => setLoading(false));
    return () => {
      cancelled = true;
      unsub();
    };
  }, [configured]);

  const openLogin = useCallback(() => {
    if (configured) setLoginOpen(true);
  }, [configured]);

  const signOutUser = useCallback(async () => {
    const { mods, auth } = await getServices();
    await mods.auth.signOut(auth);
  }, []);

  const refreshUser = useCallback(() => {
    if (rawUser.current) setUser(toAuthUser(rawUser.current));
  }, []);

  return (
    <AuthContext.Provider
      value={{
        configured,
        user,
        loading,
        openLogin,
        signOutUser,
        refreshUser,
      }}
    >
      {children}
      {configured && loginOpen && <LoginModal onClose={() => setLoginOpen(false)} />}
    </AuthContext.Provider>
  );
}

function LoginModal({ onClose }: { onClose: () => void }) {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const firstInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    firstInput.current?.focus();
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (mode === 'signup' && !name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    setBusy(true);
    try {
      const { mods, auth } = await getServices();
      if (mode === 'signup') {
        const cred = await mods.auth.createUserWithEmailAndPassword(
          auth,
          email.trim(),
          password,
        );
        await mods.auth.updateProfile(cred.user, { displayName: name.trim() });
      } else {
        await mods.auth.signInWithEmailAndPassword(auth, email.trim(), password);
      }
      onClose();
    } catch (err) {
      const code = (err as { code?: string }).code || '';
      setError(friendlyError(code));
    } finally {
      setBusy(false);
    }
  }

  async function google() {
    setError('');
    setBusy(true);
    try {
      const { mods, auth } = await getServices();
      await mods.auth.signInWithPopup(auth, new mods.auth.GoogleAuthProvider());
      onClose();
    } catch (err) {
      const code = (err as { code?: string }).code || '';
      setError(friendlyError(code));
    } finally {
      setBusy(false);
    }
  }

  const inputCls =
    'w-full rounded-[6px] border-[1.5px] border-linestrong bg-card px-3.5 py-2.5 text-ink placeholder:text-muted focus:border-ink focus:outline-none';

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-3 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label={mode === 'signup' ? 'Create your account' : 'Log in'}
    >
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-black/55"
      />
      <div className="menu-panel panel relative max-h-[92dvh] w-full max-w-md overflow-y-auto p-6 sm:p-7">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close login"
          className="icon-btn absolute top-4 right-4 h-9 w-9"
        >
          <X size={18} aria-hidden />
        </button>
        <span className="flex h-11 w-11 items-center justify-center rounded-[5px] border-[1.5px] border-ink bg-accent" style={{ color: 'var(--on-accent)', boxShadow: 'var(--hard-shadow-sm)' }}>
          <Hammer size={20} aria-hidden />
        </span>
        <h2 className="mt-4 font-display text-3xl font-semibold text-ink">
          {mode === 'signup' ? 'Create your account' : 'Welcome back'}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          An account is optional and every guide stays free without one — and nobody here can
          advise on your specific home.
        </p>

        <button type="button" onClick={google} disabled={busy} className="btn-ghost mt-5 w-full disabled:opacity-70" aria-busy={busy}>
          {busy ? (
            <LoaderCircle size={17} className="btn-spinner" aria-hidden />
          ) : (
            <span aria-hidden className="font-display text-base font-bold text-accentdark">G</span>
          )}
          Continue with Google
        </button>

        <div className="my-5 flex items-center gap-3" aria-hidden>
          <span className="h-px flex-1 bg-linestrong" />
          <span className="spec text-muted">or with email</span>
          <span className="h-px flex-1 bg-linestrong" />
        </div>

        <form onSubmit={submit} className="space-y-3.5">
          {mode === 'signup' && (
            <div>
              <label htmlFor="auth-name" className="spec mb-1.5 block text-muted">Full name</label>
              <input
                id="auth-name"
                ref={firstInput}
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                placeholder="Your full name"
                className={inputCls}
              />
            </div>
          )}
          <div>
            <label htmlFor="auth-email" className="spec mb-1.5 block text-muted">Email</label>
            <input
              id="auth-email"
              ref={mode === 'signin' ? firstInput : undefined}
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              placeholder="you@example.com"
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="auth-password" className="spec mb-1.5 block text-muted">Password</label>
            <div className="relative">
              <input
                id="auth-password"
                type={showPassword ? 'text' : 'password'}
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                placeholder="At least 6 characters"
                className={`${inputCls} pr-11`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute top-1/2 right-2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-[4px] text-muted transition-colors hover:bg-accentsoft hover:text-accentdark"
              >
                {showPassword ? <EyeOff size={17} aria-hidden /> : <Eye size={17} aria-hidden />}
              </button>
            </div>
          </div>

          {error && (
            <p role="alert" className="flex items-start gap-2 rounded-[6px] border border-danger bg-dangersoft px-3.5 py-2.5 text-sm font-medium text-danger">
              <ShieldAlert size={16} className="mt-0.5 flex-none" aria-hidden /> {error}
            </p>
          )}

          <button type="submit" disabled={busy} className="btn-primary w-full disabled:opacity-70" aria-busy={busy}>
            {busy && <LoaderCircle size={17} className="btn-spinner" aria-hidden />}
            {mode === 'signup' ? 'Create account' : 'Log in'}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-muted">
          {mode === 'signup' ? 'Already have an account?' : 'New to HomeRepairHow?'}{' '}
          <button
            type="button"
            onClick={() => {
              setMode(mode === 'signup' ? 'signin' : 'signup');
              setError('');
            }}
            className="font-semibold text-accentdark underline underline-offset-4"
          >
            {mode === 'signup' ? 'Log in' : 'Create an account'}
          </button>
        </p>
      </div>
    </div>
  );
}

/** Header account control: Log in button, or avatar dropdown. */
export function HeaderAccount() {
  const { configured, user, loading, openLogin, signOutUser } = useAuth();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(e: PointerEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (!configured) return null;
  if (!user) {
    return (
      <button
          type="button"
          onClick={openLogin}
          className="btn-primary min-h-11 px-3 py-2 text-sm whitespace-nowrap sm:px-4"
          aria-label="Log in"
          aria-busy={loading}
        >
          {loading ? (
            <LoaderCircle size={16} className="btn-spinner" aria-hidden />
          ) : (
            <User size={16} aria-hidden />
          )}
          <span className="hidden min-[420px]:inline">Log in</span>
      </button>
    );
  }

  const initials = user.name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="flex min-h-11 items-center gap-2 rounded-[6px] border-[1.5px] border-ink bg-card py-1.5 pr-3 pl-1.5 font-semibold text-ink transition-colors hover:bg-accentsoft"
        style={{ boxShadow: 'var(--hard-shadow-sm)' }}
      >
        <span
          aria-hidden
          className="flex h-8 w-8 flex-none items-center justify-center rounded-full border-[1.5px] border-ink bg-greensoft font-display text-xs font-bold text-green"
        >
          {initials || 'R'}
        </span>
        <span className="hidden max-w-28 truncate text-sm md:block">{user.name}</span>
      </button>
      {open && (
        <div
          role="menu"
          className="menu-panel panel absolute right-0 z-50 mt-2 w-60 overflow-hidden p-1.5"
        >
          <p className="border-b border-dashed border-linestrong px-3 py-2.5">
            <span className="block truncate font-display font-semibold text-ink">{user.name}</span>
            <span className="block truncate text-xs text-muted">{user.email}</span>
          </p>
          <Link
            href="/profile/"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 rounded-[5px] px-3 py-2.5 font-medium text-ink2 no-underline transition-colors hover:bg-accentsoft hover:text-accentdark"
          >
            <User size={16} aria-hidden /> Profile
          </Link>
          <button
            type="button"
            role="menuitem"
            onClick={async () => {
              setOpen(false);
              await signOutUser();
            }}
            className="flex w-full items-center gap-2.5 rounded-[5px] px-3 py-2.5 text-left font-medium text-ink2 transition-colors hover:bg-accentsoft hover:text-accentdark"
          >
            <LogOut size={16} aria-hidden /> Sign out
          </button>
        </div>
      )}
      {loading && <span className="sr-only">Loading account</span>}
    </div>
  );
}

export { getServices, friendlyError };
