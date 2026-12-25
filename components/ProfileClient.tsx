'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CalendarCheck,
  Eye,
  EyeOff,
  KeyRound,
  LoaderCircle,
  LogOut,
  ShieldAlert,
  Trash2,
  User,
  X,
} from 'lucide-react';
import { friendlyError, getServices, useAuth } from '@/lib/auth';

const inputCls =
  'w-full rounded-[6px] border-[1.5px] border-linestrong bg-card px-3.5 py-2.5 text-ink placeholder:text-muted focus:border-ink focus:outline-none';

function PasswordField({
  id,
  label,
  value,
  onChange,
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  autoComplete: string;
}) {
  const [show, setShow] = useState(false);
  return (
    <div>
      <label htmlFor={id} className="spec mb-1.5 block text-muted">{label}</label>
      <div className="relative">
        <input
          id={id}
          type={show ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete={autoComplete}
          className={`${inputCls} pr-11`}
        />
        <button
          type="button"
          onClick={() => setShow((v) => !v)}
          aria-label={show ? 'Hide password' : 'Show password'}
          className="absolute top-1/2 right-2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-[4px] text-muted transition-colors hover:bg-accentsoft hover:text-accentdark"
        >
          {show ? <EyeOff size={17} aria-hidden /> : <Eye size={17} aria-hidden />}
        </button>
      </div>
    </div>
  );
}

export default function ProfileClient() {
  const { configured, user, loading, openLogin, signOutUser, refreshUser } =
    useAuth();
  const [name, setName] = useState('');
  const [nameMsg, setNameMsg] = useState('');
  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [pwMsg, setPwMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deletePw, setDeletePw] = useState('');
  const [deleteError, setDeleteError] = useState('');

  useEffect(() => {
    if (user) setName(user.name);
  }, [user]);

  useEffect(() => {
    if (!confirmDelete) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setConfirmDelete(false);
    }
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
    };
  }, [confirmDelete]);

  if (!configured) {
    return (
      <div className="wrap py-10 sm:py-12">
        <p className="spec text-accentdark">Your shelf in the handbook</p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          Profile
        </h1>
        <div className="panel mt-8 p-6 text-center sm:p-10">
          <User size={34} className="mx-auto text-accentdark" aria-hidden />
          <h2 className="mt-4 font-display text-2xl font-semibold text-ink">
            Every guide is free to read
          </h2>
          <p className="mx-auto mt-2 max-w-md leading-relaxed text-muted">
            No account is needed to follow any guide on this site.
          </p>
          <Link href="/#guide-index" className="btn-primary mt-6">
            Browse all guides <ArrowRight size={17} aria-hidden />
          </Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="wrap py-10 sm:py-12" aria-busy="true" aria-label="Opening your profile">
        <p className="spec text-accentdark">Your shelf in the handbook</p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          Profile
        </h1>
        <div className="panel mt-8 flex flex-wrap items-center gap-5 p-6 sm:p-8">
          <span className="skel block h-20 w-20 flex-none rounded-full" />
          <span className="min-w-0 flex-1">
            <span className="skel block h-7 w-52 max-w-full rounded" />
            <span className="skel mt-2.5 block h-4 w-64 max-w-full rounded" />
            <span className="skel mt-3 block h-4 w-72 max-w-full rounded" />
          </span>
        </div>
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-2">
          <span className="skel block h-56 rounded-[6px]" />
          <span className="skel block h-56 rounded-[6px]" />
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="wrap py-10 sm:py-12">
        <p className="spec text-accentdark">Your shelf in the handbook</p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          Profile
        </h1>
        <div className="panel mt-8 p-6 text-center sm:p-10">
          <User size={34} className="mx-auto text-accentdark" aria-hidden />
          <h2 className="mt-4 font-display text-2xl font-semibold text-ink">
            Log in to see your profile
          </h2>
          <p className="mx-auto mt-2 max-w-md leading-relaxed text-muted">
            An account is optional — every guide stays free without one.
          </p>
          <button type="button" onClick={openLogin} className="btn-primary mt-6">
            Log in
          </button>
        </div>
      </div>
    );
  }

  const initials = user.name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');
  const isEmailUser = user.provider === 'password';
  const memberSince = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : '—';

  async function saveName(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !user) return;
    setBusy(true);
    setNameMsg('');
    try {
      const { mods, auth } = await getServices();
      if (auth.currentUser) {
        await mods.auth.updateProfile(auth.currentUser, { displayName: name.trim() });
        refreshUser();
        setNameMsg('Name updated.');
      }
    } catch (err) {
      setNameMsg(friendlyError((err as { code?: string }).code || ''));
    } finally {
      setBusy(false);
    }
  }

  async function changePassword(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;
    setBusy(true);
    setPwMsg('');
    try {
      const { mods, auth } = await getServices();
      const current = auth.currentUser;
      if (!current) return;
      const cred = mods.auth.EmailAuthProvider.credential(user.email, currentPw);
      await mods.auth.reauthenticateWithCredential(current, cred);
      await mods.auth.updatePassword(current, newPw);
      setCurrentPw('');
      setNewPw('');
      setPwMsg('Password changed.');
    } catch (err) {
      setPwMsg(friendlyError((err as { code?: string }).code || ''));
    } finally {
      setBusy(false);
    }
  }

  async function deleteAccount() {
    if (!user) return;
    setBusy(true);
    setDeleteError('');
    try {
      const { mods, auth } = await getServices();
      const current = auth.currentUser;
      if (!current) return;
      if (isEmailUser) {
        const cred = mods.auth.EmailAuthProvider.credential(user.email, deletePw);
        await mods.auth.reauthenticateWithCredential(current, cred);
      } else {
        await mods.auth.reauthenticateWithPopup(current, new mods.auth.GoogleAuthProvider());
      }
      await mods.auth.deleteUser(current);
      setConfirmDelete(false);
    } catch (err) {
      setDeleteError(friendlyError((err as { code?: string }).code || ''));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="wrap py-10 sm:py-12">
      <p className="spec text-accentdark">Your shelf in the handbook</p>
      <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
        Profile
      </h1>

      <div className="panel mt-8 flex flex-wrap items-center gap-5 p-6 sm:p-8">
        <span
          aria-hidden
          className="flex h-20 w-20 flex-none items-center justify-center rounded-full border-[1.5px] border-ink bg-greensoft font-display text-2xl font-bold text-green"
        >
          {initials || 'R'}
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-display text-3xl font-semibold text-ink">{user.name}</p>
          <p className="mt-1 break-all text-muted">{user.email}</p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm font-medium text-muted">
            <span className="inline-flex items-center gap-1.5">
              <KeyRound size={15} className="text-green" aria-hidden />
              {isEmailUser ? 'Email account' : 'Google account'}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarCheck size={15} className="text-green" aria-hidden />
              Member since {memberSince}
            </span>
          </div>
        </div>
        <button type="button" onClick={() => signOutUser()} className="btn-ghost">
          <LogOut size={17} aria-hidden /> Sign out
        </button>
      </div>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-2">
        <form onSubmit={saveName} className="panel-soft p-6 sm:p-7">
          <h2 className="font-display text-2xl font-semibold text-ink">Display name</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">
            Shown in the header when you are signed in.
          </p>
          <div className="mt-4">
            <label htmlFor="profile-name" className="spec mb-1.5 block text-muted">Full name</label>
            <input
              id="profile-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              className={inputCls}
            />
          </div>
          {nameMsg && <p className="mt-3 text-sm font-medium text-ink2" aria-live="polite">{nameMsg}</p>}
          <button type="submit" disabled={busy || !name.trim()} className="btn-primary mt-5 disabled:opacity-70" aria-busy={busy}>
            {busy && <LoaderCircle size={17} className="btn-spinner" aria-hidden />}
            Save name
          </button>
        </form>

        {isEmailUser ? (
          <form onSubmit={changePassword} className="panel-soft p-6 sm:p-7">
            <h2 className="font-display text-2xl font-semibold text-ink">Change password</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              Confirm your current password, then choose a new one.
            </p>
            <div className="mt-4 space-y-3.5">
              <PasswordField
                id="profile-current-pw"
                label="Current password"
                value={currentPw}
                onChange={setCurrentPw}
                autoComplete="current-password"
              />
              <PasswordField
                id="profile-new-pw"
                label="New password"
                value={newPw}
                onChange={setNewPw}
                autoComplete="new-password"
              />
            </div>
            {pwMsg && <p className="mt-3 text-sm font-medium text-ink2" aria-live="polite">{pwMsg}</p>}
            <button
              type="submit"
              disabled={busy || !currentPw || newPw.length < 6}
              className="btn-primary mt-5 disabled:opacity-70"
              aria-busy={busy}
            >
              {busy && <LoaderCircle size={17} className="btn-spinner" aria-hidden />}
              Change password
            </button>
          </form>
        ) : (
          <div className="panel-soft p-6 sm:p-7">
            <h2 className="font-display text-2xl font-semibold text-ink">Password</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              You sign in with Google, so there is no HomeRepairHow password to change. Manage
              your password in your Google account.
            </p>
          </div>
        )}
      </div>

      <section className="mt-6 rounded-[6px] border-2 border-danger bg-dangersoft p-6 sm:p-7" aria-label="Delete account">
        <h2 className="font-display text-2xl font-semibold text-danger">Delete account</h2>
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink2">
          This permanently deletes your account. Guides stay free to read without an account,
          and this cannot be undone.
        </p>
        <button
          type="button"
          onClick={() => setConfirmDelete(true)}
          className="btn-ghost mt-5 border-danger text-danger hover:bg-danger hover:text-white"
        >
          <Trash2 size={17} aria-hidden /> Delete my account
        </button>
      </section>

      {confirmDelete && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-3 sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-label="Confirm account deletion"
        >
          <button
            type="button"
            aria-label="Cancel"
            onClick={() => setConfirmDelete(false)}
            className="absolute inset-0 cursor-default bg-black/55"
          />
          <div className="menu-panel panel relative w-full max-w-md p-6 sm:p-7">
            <button
              type="button"
              onClick={() => setConfirmDelete(false)}
              aria-label="Close"
              className="icon-btn absolute top-4 right-4 h-9 w-9"
            >
              <X size={18} aria-hidden />
            </button>
            <span className="flex h-11 w-11 items-center justify-center rounded-[5px] border-[1.5px] border-danger bg-dangersoft text-danger">
              <Trash2 size={20} aria-hidden />
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold text-ink">Delete account?</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Your account will be permanently deleted.
              {isEmailUser
                ? ' Enter your password to confirm.'
                : ' You will confirm with Google.'}
            </p>
            {isEmailUser && (
              <div className="mt-4">
                <PasswordField
                  id="delete-pw"
                  label="Your password"
                  value={deletePw}
                  onChange={setDeletePw}
                  autoComplete="current-password"
                />
              </div>
            )}
            {deleteError && (
              <p role="alert" className="mt-4 flex items-start gap-2 rounded-[6px] border border-danger bg-dangersoft px-3.5 py-2.5 text-sm font-medium text-danger">
                <ShieldAlert size={16} className="mt-0.5 flex-none" aria-hidden /> {deleteError}
              </p>
            )}
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={deleteAccount}
                disabled={busy || (isEmailUser && !deletePw)}
                className="btn-primary border-danger bg-danger disabled:opacity-60"
                style={{ color: '#fff7ec' }}
              >
                {busy && <LoaderCircle size={17} className="btn-spinner" aria-hidden />}
                Yes, delete my account
              </button>
              <button type="button" onClick={() => setConfirmDelete(false)} className="btn-ghost">
                Keep my account
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
