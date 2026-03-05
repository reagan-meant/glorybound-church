import { getCurrentUser } from './session';
import { hasPermission } from '@/modules/core/rbac';
import { Permission, User } from '@/modules/core/types';

export class AuthError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'AuthError';
    }
}

export async function requireAuth(): Promise<User> {
    const user = await getCurrentUser();
    if (!user) {
        throw new AuthError('Authentication required');
    }
    return user;
}

export async function requirePermission(permission: Permission): Promise<User> {
    const user = await requireAuth();
    if (!hasPermission(user, permission)) {
        throw new AuthError(`Permission denied: ${permission}`);
    }
    return user;
}
