import { cookies } from 'next/headers';
import { ADMIN_COOKIE_NAME, verifySessionToken } from './session';
import { userStore } from './userStore';
import { AdminUser, AdminSession } from '@/types/admin';

/**
 * Server-side helper to retrieve current authenticated admin session.
 */
export async function getAdminSession(): Promise<AdminSession | null> {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(ADMIN_COOKIE_NAME);
  if (!sessionCookie || !sessionCookie.value) {
    return null;
  }

  return await verifySessionToken(sessionCookie.value);
}

/**
 * Server-side helper to retrieve current admin user entity.
 */
export async function getCurrentAdminUser(): Promise<Omit<AdminUser, 'passwordHash'> | null> {
  const session = await getAdminSession();
  if (!session) return null;

  const user = userStore.findById(session.userId);
  if (!user || !user.active) return null;

  const { passwordHash: _, ...safeUser } = user;
  return safeUser;
}
