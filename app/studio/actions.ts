'use server';

import { redirect } from 'next/navigation';
import {
  addStudioEntry,
  createStudioUser,
  getStudioUserByEmail,
  getStudioUserCount,
  setStudioEntryStatus,
  type StudioEntry,
} from '@/lib/studio-db';
import {
  OWNER_EMAIL,
  endStudioSession,
  hashPassword,
  startStudioSession,
  verifyPassword,
} from '@/lib/studio-auth';

function text(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === 'string' ? value : '';
}

function fail(path: string, message: string): never {
  redirect(`${path}?error=${encodeURIComponent(message)}`);
}

export async function registerStudioAction(formData: FormData) {
  const email = text(formData, 'email').trim().toLowerCase();
  const password = text(formData, 'password');
  const confirm = text(formData, 'confirm');

  if (email !== OWNER_EMAIL) {
    fail('/studio/register', 'Only ethan@huynhdigitaldfw.com can register.');
  }
  if (password.length < 10) {
    fail('/studio/register', 'Use a password with at least 10 characters.');
  }
  if (password !== confirm) {
    fail('/studio/register', 'The passwords do not match.');
  }
  if ((await getStudioUserCount()) > 0) {
    fail('/studio/login', 'The studio account is already registered.');
  }

  const user = await createStudioUser(OWNER_EMAIL, await hashPassword(password));
  await startStudioSession(user.id);
  redirect('/studio');
}

export async function loginStudioAction(formData: FormData) {
  const email = text(formData, 'email').trim().toLowerCase();
  const password = text(formData, 'password');

  const user = await getStudioUserByEmail(email);
  if (!user || !(await verifyPassword(password, user.password_hash))) {
    fail('/studio/login', 'That email or password is not correct.');
  }

  await startStudioSession(user.id);
  redirect('/studio');
}

export async function logoutStudioAction() {
  await endStudioSession();
  redirect('/studio/login');
}

export async function addStudioEntryAction(formData: FormData) {
  const kind = text(formData, 'kind') || 'work';
  const status = text(formData, 'status') || 'done';
  const title = text(formData, 'title').trim();
  const detail = text(formData, 'detail').trim();

  if (!title) fail('/studio', 'Add a title before saving.');

  const safeKind: StudioEntry['kind'] =
    kind === 'task' || kind === 'business' ? kind : 'work';
  const safeStatus: StudioEntry['status'] =
    status === 'active' || status === 'todo' ? status : 'done';

  await addStudioEntry(safeKind, title, detail, safeStatus);
  redirect('/studio');
}

export async function toggleStudioEntryAction(formData: FormData) {
  const id = Number(text(formData, 'id'));
  const status = text(formData, 'status') || 'todo';
  if (!Number.isFinite(id) || id <= 0) redirect('/studio');

  const next: StudioEntry['status'] = status === 'done' ? 'todo' : 'done';
  await setStudioEntryStatus(id, next);
  redirect('/studio');
}
