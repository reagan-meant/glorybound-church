export type Role = 'ADMIN' | 'CLERK' | 'MEMBER';

export type Permission =
    | 'VIEW_DASHBOARD'
    | 'MANAGE_MEMBERS'
    | 'VIEW_MEMBERS'
    | 'MANAGE_SETTINGS'
    | 'VIEW_EVENTS'
    | 'MANAGE_EVENTS'
    | 'MANAGE_USERS'
    | 'VIEW_DEPARTMENTS'
    | 'MANAGE_DEPARTMENTS'
    | 'VIEW_FSG'
    | 'MANAGE_FSG';

export interface User {
    id: string;
    name: string;
    email: string;
    role: Role;
    permissions: Permission[];
}
