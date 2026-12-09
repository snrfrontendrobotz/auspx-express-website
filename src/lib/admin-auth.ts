import crypto from "node:crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "ae_admin_session";

function getSecret() {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    process.env.DATABASE_URL ||
    "auspx-dev-admin-secret"
  );
}

function sign(payload: string) {
  return crypto
    .createHmac("sha256", getSecret())
    .update(payload)
    .digest("hex");
}

export function createAdminToken(username: string) {
  const expiresAt = Date.now() + 1000 * 60 * 60 * 12; // 12 hours
  const encodedUser = Buffer.from(username).toString("base64url");
  const payload = `${encodedUser}.${expiresAt}`;
  return `${payload}.${sign(payload)}`;
}

export function verifyAdminToken(token: string | undefined) {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;

  const [username, expiresAtStr, signature] = parts;
  const expiresAt = Number(expiresAtStr);
  if (!username || !signature || !Number.isFinite(expiresAt) || Date.now() > expiresAt) {
    return false;
  }

  const expected = sign(`${username}.${expiresAtStr}`);
  const sigBuf = Buffer.from(signature);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length) return false;
  return crypto.timingSafeEqual(sigBuf, expBuf);
}

export async function isAdminAuthenticated() {
  const store = await cookies();
  return verifyAdminToken(store.get(COOKIE_NAME)?.value);
}

export { COOKIE_NAME };
