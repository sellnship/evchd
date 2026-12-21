// Stateless HMAC session — single admin.
// SESSION_SECRET stays in env; login credentials live in the `settings` table
// (keys admin_email / admin_password_hash) so they can be rotated from the DB
// without a Vercel env var change + redeploy.
// Token = "<expiryMs>.<HMAC-SHA256(expiryMs)>" in an HttpOnly cookie.
import { createHmac, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { env } from './env';
import { getSetting } from './settings';

const SCRYPT_KEYLEN = 64;

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString('hex');
  const hash = scryptSync(password, salt, SCRYPT_KEYLEN).toString('hex');
  return `${salt}:${hash}`;
}

function verifyPassword(password: string, stored: string): boolean {
  const [salt, hash] = stored.split(':');
  if (!salt || !hash) return false;
  const want = Buffer.from(hash, 'hex');
  const got = scryptSync(password, salt, SCRYPT_KEYLEN);
  return want.length === got.length && timingSafeEqual(want, got);
}

export const COOKIE_NAME = 'evchd_admin';

function secret(): string {
  const s = env('SESSION_SECRET');
  if (!s) throw new Error('SESSION_SECRET is not set');
  return s;
}

const sign = (exp: string) => createHmac('sha256', secret()).update(exp).digest('base64url');

export function makeToken(days = 7): string {
  const exp = String(Date.now() + days * 864e5);
  return `${exp}.${sign(exp)}`;
}

export function verifyToken(tok?: string): boolean {
  if (!tok) return false;
  const [exp, mac] = tok.split('.');
  if (!exp || !mac || !/^\d+$/.test(exp) || Number(exp) < Date.now()) return false;
  const want = Buffer.from(sign(exp));
  const got = Buffer.from(mac);
  return want.length === got.length && timingSafeEqual(want, got);
}

/** Constant-time credential check against the `settings` table. */
export async function checkCredentials(email: string, password: string): Promise<boolean> {
  const wantEmail = await getSetting('admin_email');
  const storedHash = await getSetting('admin_password_hash');
  if (!wantEmail || !storedHash) return false;
  return email.trim().toLowerCase() === wantEmail.trim().toLowerCase() && verifyPassword(password, storedHash);
}
