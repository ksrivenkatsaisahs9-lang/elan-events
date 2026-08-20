import { AdminUser } from '@/types/admin';
import { hashPassword, verifyPassword } from './password';

// Initial default password (can be overridden by INITIAL_ADMIN_PASSWORD in environment)
const DEFAULT_ADMIN_PASSWORD = process.env.INITIAL_ADMIN_PASSWORD || 'ElanEvents2026!';
const INITIAL_ADMIN_EMAIL = (process.env.INITIAL_ADMIN_EMAIL || 'admin@elanevents.com').toLowerCase();

/**
 * Server-side user store
 */
class UserStore {
  private users: Map<string, AdminUser> = new Map();

  constructor() {
    this.seedDefaultAdmin();
  }

  private seedDefaultAdmin() {
    const adminId = 'usr-admin-01';
    const passwordHash = hashPassword(DEFAULT_ADMIN_PASSWORD);

    const defaultAdmin: AdminUser = {
      id: adminId,
      name: 'ÉLAN Executive Director',
      email: INITIAL_ADMIN_EMAIL,
      passwordHash: passwordHash,
      role: 'superadmin',
      createdAt: '2026-01-01T00:00:00.000Z',
      updatedAt: new Date().toISOString(),
      active: true,
    };

    this.users.set(defaultAdmin.email, defaultAdmin);
  }

  public findByEmail(email: string): AdminUser | null {
    if (!email) return null;
    const user = this.users.get(email.toLowerCase().trim());
    return user || null;
  }

  public findById(id: string): AdminUser | null {
    for (const user of this.users.values()) {
      if (user.id === id) return user;
    }
    return null;
  }

  public validateCredentials(email: string, password: string): AdminUser | null {
    const user = this.findByEmail(email);
    if (!user || !user.active || !user.passwordHash) {
      return null;
    }

    const isValid = verifyPassword(password, user.passwordHash);
    if (!isValid) {
      return null;
    }

    // Update lastLoginAt
    user.lastLoginAt = new Date().toISOString();
    user.updatedAt = new Date().toISOString();
    this.users.set(user.email, user);

    return user;
  }

  public getAllUsers(): Omit<AdminUser, 'passwordHash'>[] {
    return Array.from(this.users.values()).map((user) => {
      const { passwordHash: _, ...safeUser } = user;
      return safeUser;
    });
  }
}

// Global singleton instance
const globalForUserStore = global as unknown as { adminUserStore?: UserStore };
export const userStore = globalForUserStore.adminUserStore || new UserStore();
if (process.env.NODE_ENV !== 'production') globalForUserStore.adminUserStore = userStore;
