"use server";

import prisma from "@/lib/db";
import { Member } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { requirePermission, AuthError } from "@/modules/auth/lib/auth-guard";

export async function createMember(data: {
    firstName: string;
    lastName: string;
    email?: string;
    phone?: string;
    maritalStatus?: string;
    joinedDate: string;
}) {
    try {
        await requirePermission('MANAGE_MEMBERS');

        await prisma.member.create({
            data: {
                firstName: data.firstName,
                lastName: data.lastName,
                email: data.email || null,
                phone: data.phone || null,
                maritalStatus: data.maritalStatus || "SINGLE",
                joinedDate: new Date(data.joinedDate),
                status: "ACTIVE"
            }
        });
        revalidatePath("/clerk");
        revalidatePath("/");
        return { success: true };
    } catch (error) {
        if (error instanceof AuthError) {
            return { success: false, error: error.message };
        }
        console.error("Failed to create member:", error);
        return { success: false, error: "Failed to create member" };
    }
}

export async function updateMember(data: {
    id: string;
    firstName: string;
    lastName: string;
    email?: string;
    phone?: string;
    address?: string;
    maritalStatus: string;
    baptismDate?: string;
    professionOfFaith: boolean;
    status: string;
    joinedDate: string;
}) {
    try {
        await requirePermission('MANAGE_MEMBERS');

        await prisma.member.update({
            where: { id: data.id },
            data: {
                firstName: data.firstName,
                lastName: data.lastName,
                email: data.email || null,
                phone: data.phone || null,
                address: data.address || null,
                maritalStatus: data.maritalStatus,
                baptismDate: data.baptismDate ? new Date(data.baptismDate) : null,
                professionOfFaith: data.professionOfFaith,
                status: data.status,
                joinedDate: new Date(data.joinedDate),
                updatedAt: new Date()
            }
        });
        revalidatePath("/clerk");
        revalidatePath("/");
        return { success: true };
    } catch (error) {
        if (error instanceof AuthError) {
            return { success: false, error: error.message };
        }
        console.error("Failed to update member:", error);
        return { success: false, error: "Failed to update member" };
    }
}

export async function deleteMember(memberId: string) {
    try {
        await requirePermission('MANAGE_MEMBERS');

        await prisma.member.delete({
            where: { id: memberId }
        });
        revalidatePath("/clerk");
        revalidatePath("/");
        return { success: true };
    } catch (error) {
        if (error instanceof AuthError) {
            return { success: false, error: error.message };
        }
        console.error("Failed to delete member:", error);
        return { success: false, error: "Failed to delete member" };
    }
}

export async function updateMemberStatus(data: {
    memberId: string;
    status: string;
}) {
    try {
        await requirePermission('MANAGE_MEMBERS');

        await prisma.member.update({
            where: {
                id: data.memberId
            },
            data: {
                status: data.status,
                updatedAt: new Date()
            }
        });
        revalidatePath("/clerk");
        revalidatePath("/");
        return { success: true };
    } catch (error) {
        if (error instanceof AuthError) {
            return { success: false, error: error.message };
        }
        console.error("Failed to update member:", error);
        return { success: false, error: "Failed to update member status" };
    }
}

export async function getMembers(): Promise<Member[]> {
    try {
        await requirePermission('VIEW_MEMBERS');

        const members = await prisma.member.findMany({
            orderBy: {
                createdAt: 'desc'
            }
        });
        return members;
    } catch (error) {
        console.error("Failed to fetch members:", error);
        return [];
    }
}

export async function getMemberById(id: string): Promise<Member | null> {
    try {
        await requirePermission('VIEW_MEMBERS');

        const member = await prisma.member.findUnique({
            where: { id }
        });
        return member;
    } catch (error) {
        console.error("Failed to fetch member:", error);
        return null;
    }
}

export async function getDashboardStats() {
    try {
        await requirePermission('VIEW_DASHBOARD');

        const [totalMembers, newBaptisms, transfersIn, recentActivity] = await Promise.all([
            prisma.member.count(),
            prisma.member.count({
                where: {
                    professionOfFaith: false,
                    baptismDate: {
                        gte: new Date(new Date().getFullYear(), 0, 1)
                    }
                }
            }),
            prisma.member.count({
                where: {
                    status: 'TRANSFERRED_IN'
                }
            }),
            prisma.member.findMany({
                take: 5,
                orderBy: {
                    createdAt: 'desc'
                }
            })
        ]);

        return {
            totalMembers,
            newBaptisms,
            transfersIn,
            recentActivity
        }
    } catch (error) {
        console.error("Failed to fetch stats", error);
        return {
            totalMembers: 0,
            newBaptisms: 0,
            transfersIn: 0,
            recentActivity: []
        }
    }
}
