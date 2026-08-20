import { AdminSession } from '@/types/admin';

const SESSION_SECRET =
  process.env.ADMIN_SESSION_SECRET || 'elan-events-secret-key-2026-bespoke-luxury-management-prod';

/**
 * Web Crypto-compatible signature verification for Next.js Middleware.
 */
export async function verifySessionInMiddleware(token: string | undefined): Promise<AdminSession | null> {
  if (!token || typeof token !== 'string') return null;

  try {
    const parts = token.split('.');
    if (parts.length !== 2) return null;

    const [encodedData, signature] = parts;

    // Verify HMAC SHA-256 with Web Crypto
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
    const binary = atob(base64);
    const signatureBytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      signatureBytes[i] = binary.charCodeAt(i);
    }

    const dataBytes = encoder.encode(encodedData);

    const isValid = await crypto.subtle.verify('HMAC', cryptoKey, signatureBytes, dataBytes);
    if (!isValid) return null;

    // Decode session payload
    const jsonBase64 = encodedData.replace(/-/g, '+').replace(/_/g, '/');
    const jsonString = atob(jsonBase64);
    const session: AdminSession = JSON.parse(jsonString);

    if (!session || typeof session.expiresAt !== 'number' || Date.now() > session.expiresAt) {
      return null;
    }

    return session;
  } catch {
    return null;
  }
}
