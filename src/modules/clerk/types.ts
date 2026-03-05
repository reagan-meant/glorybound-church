export type MembershipStatus = 'ACTIVE' | 'INACTIVE' | 'TRANSFERRED_OUT' | 'DECEASED' | 'MISSING';

export interface Member {
    id: string;
    firstName: string;
    lastName: string;
    email?: string;
    phone?: string;
    address?: string;
    baptismDate?: string;
    professionOfFaith: boolean;
    status: MembershipStatus;
    joinedDate: string;
    avatarUrl?: string;
}
