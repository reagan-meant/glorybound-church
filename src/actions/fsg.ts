"use server";

import prisma from "@/lib/db";
import { revalidatePath } from "next/cache";
import { requirePermission, AuthError } from "@/modules/auth/lib/auth-guard";

// Types
export type FSGWithMembers = {
    id: string;
    name: string;
    description: string | null;
    leaderId: string | null;
    leader: {
        id: string;
        firstName: string;
        lastName: string;
        phone: string | null;
        email: string | null;
    } | null;
    members: {
        id: string;
        firstName: string;
        lastName: string;
        phone: string | null;
        email: string | null;
    }[];
    createdAt: Date;
    updatedAt: Date;
};

// FSG CRUD
export async function createFSG(data: {
    name: string;
    description?: string;
    leaderId?: string;
}) {
    try {
        await requirePermission('MANAGE_FSG');

        await prisma.familySupportGroup.create({
            data: {
                name: data.name,
                description: data.description || null,
                leaderId: data.leaderId || null,
            }
        });
        revalidatePath("/fsg");
        return { success: true };
    } catch (error) {
        if (error instanceof AuthError) {
            return { success: false, error: error.message };
        }
        console.error("Failed to create FSG:", error);
        return { success: false, error: "Failed to create Family Support Group" };
    }
}

export async function updateFSG(data: {
    id: string;
    name: string;
    description?: string;
    leaderId?: string | null;
}) {
    try {
        await requirePermission('MANAGE_FSG');

        await prisma.familySupportGroup.update({
            where: { id: data.id },
            data: {
                name: data.name,
                description: data.description || null,
                leaderId: data.leaderId || null,
                updatedAt: new Date()
            }
        });
        revalidatePath("/fsg");
        return { success: true };
    } catch (error) {
        if (error instanceof AuthError) {
            return { success: false, error: error.message };
        }
        console.error("Failed to update FSG:", error);
        return { success: false, error: "Failed to update Family Support Group" };
    }
}

export async function deleteFSG(fsgId: string) {
    try {
        await requirePermission('MANAGE_FSG');

        // First, remove all members from this FSG
        await prisma.member.updateMany({
            where: { fsgId },
            data: { fsgId: null }
        });

        await prisma.familySupportGroup.delete({
            where: { id: fsgId }
        });
        revalidatePath("/fsg");
        return { success: true };
    } catch (error) {
        if (error instanceof AuthError) {
            return { success: false, error: error.message };
        }
        console.error("Failed to delete FSG:", error);
        return { success: false, error: "Failed to delete Family Support Group" };
    }
}

export async function getFSGs(): Promise<FSGWithMembers[]> {
    try {
        await requirePermission('VIEW_FSG');

        const fsgs = await prisma.familySupportGroup.findMany({
            orderBy: { name: 'asc' },
            include: {
                leader: {
                    select: {
                        id: true,
                        firstName: true,
                        lastName: true,
                        phone: true,
                        email: true,
                    }
                },
                members: {
                    select: {
                        id: true,
                        firstName: true,
                        lastName: true,
                        phone: true,
                        email: true,
                    },
                    orderBy: [
                        { firstName: 'asc' },
                        { lastName: 'asc' }
                    ]
                }
            }
        });
        return fsgs;
    } catch (error) {
        console.error("Failed to fetch FSGs:", error);
        return [];
    }
}

export async function getFSGById(id: string): Promise<FSGWithMembers | null> {
    try {
        await requirePermission('VIEW_FSG');

        const fsg = await prisma.familySupportGroup.findUnique({
            where: { id },
            include: {
                leader: {
                    select: {
                        id: true,
                        firstName: true,
                        lastName: true,
                        phone: true,
                        email: true,
                    }
                },
                members: {
                    select: {
                        id: true,
                        firstName: true,
                        lastName: true,
                        phone: true,
                        email: true,
                    },
                    orderBy: [
                        { firstName: 'asc' },
                        { lastName: 'asc' }
                    ]
                }
            }
        });
        return fsg;
    } catch (error) {
        console.error("Failed to fetch FSG:", error);
        return null;
    }
}

// Member management
export async function addMemberToFSG(data: {
    fsgId: string;
    memberId: string;
}) {
    try {
        await requirePermission('MANAGE_FSG');

        // Check if member is already in an FSG
        const member = await prisma.member.findUnique({
            where: { id: data.memberId },
            select: { fsgId: true }
        });

        if (member?.fsgId) {
            return { success: false, error: "Member is already in a Family Support Group" };
        }

        await prisma.member.update({
            where: { id: data.memberId },
            data: { fsgId: data.fsgId }
        });
        revalidatePath("/fsg");
        return { success: true };
    } catch (error) {
        if (error instanceof AuthError) {
            return { success: false, error: error.message };
        }
        console.error("Failed to add member to FSG:", error);
        return { success: false, error: "Failed to add member to Family Support Group" };
    }
}

export async function removeMemberFromFSG(memberId: string) {
    try {
        await requirePermission('MANAGE_FSG');

        // Also remove as leader if they are one
        await prisma.familySupportGroup.updateMany({
            where: { leaderId: memberId },
            data: { leaderId: null }
        });

        await prisma.member.update({
            where: { id: memberId },
            data: { fsgId: null }
        });
        revalidatePath("/fsg");
        return { success: true };
    } catch (error) {
        if (error instanceof AuthError) {
            return { success: false, error: error.message };
        }
        console.error("Failed to remove member from FSG:", error);
        return { success: false, error: "Failed to remove member from Family Support Group" };
    }
}

export async function setFSGLeader(data: {
    fsgId: string;
    memberId: string | null;
}) {
    try {
        await requirePermission('MANAGE_FSG');

        // If setting a new leader, make sure they're in this FSG
        if (data.memberId) {
            const member = await prisma.member.findUnique({
                where: { id: data.memberId },
                select: { fsgId: true }
            });

            if (member?.fsgId !== data.fsgId) {
                // Add member to FSG first if not already in it
                await prisma.member.update({
                    where: { id: data.memberId },
                    data: { fsgId: data.fsgId }
                });
            }
        }

        await prisma.familySupportGroup.update({
            where: { id: data.fsgId },
            data: { leaderId: data.memberId }
        });
        revalidatePath("/fsg");
        return { success: true };
    } catch (error) {
        if (error instanceof AuthError) {
            return { success: false, error: error.message };
        }
        console.error("Failed to set FSG leader:", error);
        return { success: false, error: "Failed to set Family Support Group leader" };
    }
}

// Get members not in any FSG (for adding)
export async function getAvailableMembersForFSG() {
    try {
        await requirePermission('VIEW_MEMBERS');

        const members = await prisma.member.findMany({
            where: {
                status: 'ACTIVE',
                fsgId: null
            },
            select: {
                id: true,
                firstName: true,
                lastName: true,
            },
            orderBy: [
                { firstName: 'asc' },
                { lastName: 'asc' }
            ]
        });
        return members;
    } catch (error) {
        console.error("Failed to fetch available members:", error);
        return [];
    }
}

// Get all members for leader selection (can be from any FSG or none)
export async function getAllActiveMembers() {
    try {
        await requirePermission('VIEW_MEMBERS');

        const members = await prisma.member.findMany({
            where: {
                status: 'ACTIVE'
            },
            select: {
                id: true,
                firstName: true,
                lastName: true,
            },
            orderBy: [
                { firstName: 'asc' },
                { lastName: 'asc' }
            ]
        });
        return members;
    } catch (error) {
        console.error("Failed to fetch members:", error);
        return [];
    }
}
