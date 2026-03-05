import { Permission, Role, User } from './types';

export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
    ADMIN: ['VIEW_DASHBOARD', 'MANAGE_MEMBERS', 'VIEW_MEMBERS', 'MANAGE_SETTINGS', 'VIEW_EVENTS', 'MANAGE_EVENTS', 'MANAGE_USERS', 'VIEW_DEPARTMENTS', 'MANAGE_DEPARTMENTS', 'VIEW_FSG', 'MANAGE_FSG'],
    CLERK: ['VIEW_DASHBOARD', 'MANAGE_MEMBERS', 'VIEW_MEMBERS', 'VIEW_EVENTS', 'MANAGE_EVENTS', 'VIEW_DEPARTMENTS', 'MANAGE_DEPARTMENTS', 'VIEW_FSG', 'MANAGE_FSG'],
    MEMBER: ['VIEW_DASHBOARD', 'VIEW_MEMBERS', 'VIEW_EVENTS', 'VIEW_DEPARTMENTS', 'VIEW_FSG'],
};

export function hasPermission(user: User, permission: Permission): boolean {
    if (user.role === 'ADMIN') return true;
    return user.permissions.includes(permission) || ROLE_PERMISSIONS[user.role].includes(permission);
}
