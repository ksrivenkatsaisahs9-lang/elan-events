import { AdminSession } from '@/types/admin';

export const ADMIN_COOKIE_NAME = 'elan_admin_session';

// Session duration: 7 days in seconds
export const SESSION_DURATION_SECONDS = 7 * 24 * 60 * 60;

const SESSION_SECRET =
  process.env.ADMIN_SESSION_SECRET || 'elan-events-secret-key-2026-bespoke-luxury-management-prod';

/**
 * Creates a cryptographically signed session token using Web Crypto API.
 */
export async function createSessionToken(payload: Omit<AdminSession, 'expiresAt'>): Promise<string> {
  const expiresAt = Date.now() + SESSION_DURATION_SECONDS * 1000;
  const sessionData: AdminSession = {
    ...payload,
    expiresAt,
  };

  const jsonString = JSON.stringify(sessionData);
  const encodedData = btoa(unescape(encodeURIComponent(jsonString)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');

  const encoder = new TextEncoder();
  const keyData = encoder.encode(SESSION_SECRET);

  const cryptoKey = await crypto.subtle.importKey(
    'raw',
    keyData,
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );

  const dataBytes = encoder.encode(encodedData);
  const signatureBuffer = await crypto.subtle.sign('HMAC', cryptoKey, dataBytes);
  const signatureArray = Array.from(new Uint8Array(signatureBuffer));
  const signatureBase64 = btoa(String.fromCharCode(...signatureArray))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');

  return `${encodedData}.${signatureBase64}`;
}

/**
 * Verifies and decodes a signed session token using Web Crypto API.
 */
export async function verifySessionToken(token: string | undefined): Promise<AdminSession | null> {
  if (!token || typeof token !== 'string') return null;

  try {
    const parts = token.split('.');
    if (parts.length !== 2) return null;

    const [encodedData, signature] = parts;

    const encoder = new TextEncoder();
    const keyData = encoder.encode(SESSION_SECRET);

    const cryptoKey = await crypto.subtle.importKey(
      'raw',
      keyData,
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['verify']
    );

    // Convert signature from base64url to Uint8Array
    const base64 = signature.replace(/-/g, '+').replace(/_/g, '/');
    const paddedBase64 = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');
    const binary = atob(paddedBase64);
    const signatureBytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      signatureBytes[i] = binary.charCodeAt(i);
    }

    const dataBytes = encoder.encode(encodedData);

    const isValid = await crypto.subtle.verify('HMAC', cryptoKey, signatureBytes, dataBytes);
    if (!isValid) return null;

    // Decode session payload
    const jsonBase64 = encodedData.replace(/-/g, '+').replace(/_/g, '/');
    const paddedJsonBase64 = jsonBase64.padEnd(
      jsonBase64.length + ((4 - (jsonBase64.length % 4)) % 4),
      '='
    );
    const jsonString = decodeURIComponent(escape(atob(paddedJsonBase64)));
    const session: AdminSession = JSON.parse(jsonString);

    if (!session || typeof session.expiresAt !== 'number' || Date.now() > session.expiresAt) {
      return null;
    }

    return session;
  } catch {
    return null;
  }
}
