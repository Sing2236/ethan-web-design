import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import {
  createStudioSession,
  deleteStudioSession,
  getStudioSessionUser,
} from './studio-db';

export const STUDIO_COOKIE = 'hdd_studio_session';
export const OWNER_EMAIL = 'ethan@huynhdigitaldfw.com';

const encoder = new TextEncoder();

function bytesToHex(bytes: Uint8Array) {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

function hexToBytes(hex: string) {
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i += 1) {
    out[i] = Number.parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

function randomHex(length: number) {
  return bytesToHex(crypto.getRandomValues(new Uint8Array(length)));
}

export async function hashPassword(password: string) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(password),
    'PBKDF2',
    false,
    ['deriveBits'],
  );
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt, iterations: 210_000, hash: 'SHA-256' },
    key,
    256,
  );
  return `${bytesToHex(salt)}:${bytesToHex(new Uint8Array(bits))}`;
}

export async function verifyPassword(password: string, stored: string) {
  const [saltHex, hashHex] = stored.split(':');
  if (!saltHex || !hashHex) return false;
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(password),
    'PBKDF2',
    false,
    ['deriveBits'],
  );
  const bits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: hexToBytes(saltHex),
      iterations: 210_000,
      hash: 'SHA-256',
    },
    key,
    256,
  );
  const actual = new Uint8Array(bits);
  const expected = hexToBytes(hashHex);
  if (actual.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < actual.length; i += 1) diff |= actual[i] ^ expected[i];
  return diff === 0;
}

export async function getStudioUser() {
  const store = await cookies();
  const token = store.get(STUDIO_COOKIE)?.value;
  if (!token) return null;
  return getStudioSessionUser(token);
}

export async function requireStudioUser() {
  const user = await getStudioUser();
  if (!user) redirect('/studio/login');
  return user;
}

export async function startStudioSession(userId: number) {
  const token = randomHex(32);
  await createStudioSession(userId, token);
  const store = await cookies();
  store.set(STUDIO_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function endStudioSession() {
  const store = await cookies();
  const token = store.get(STUDIO_COOKIE)?.value;
  if (token) await deleteStudioSession(token);
  store.delete(STUDIO_COOKIE);
}
