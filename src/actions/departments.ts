"use server";

import prisma from "@/lib/db";
import { revalidatePath } from "next/cache";
import { requirePermission, AuthError } from "@/modules/auth/lib/auth-guard";

// Types
export type DepartmentTerm = {
    id: string;
    name: string;
    year: number | null;
    startDate: Date | null;
    endDate: Date | null;
    isCurrent: boolean;
    members: {
        id: string;
        role: string;
        member: {
            id: string;
            firstName: string;
            lastName: string;
            phone: string | null;
            email: string | null;
        };
    }[];
};

export type DepartmentWithTerms = {
    id: string;
    name: string;
    description: string | null;
    createdAt: Date;
    updatedAt: Date;
    terms: DepartmentTerm[];
};

// Department CRUD
export async function createDepartment(data: {
    name: string;
    description?: string;
}) {
    try {
        await requirePermission('MANAGE_DEPARTMENTS');

        // Create department with initial current term
        const currentYear = new Date().getFullYear();
        await prisma.department.create({
            data: {
                name: data.name,
                description: data.description || null,
                terms: {
                    create: {
                        name: `${currentYear}`,
                        year: currentYear,
                        isCurrent: true,
                    }
                }
            }
        });
        revalidatePath("/departments");
        return { success: true };
    } catch (error) {
        if (error instanceof AuthError) {
            return { success: false, error: error.message };
        }
        console.error("Failed to create department:", error);
        return { success: false, error: "Failed to create department" };
    }
}

export async function updateDepartment(data: {
    id: string;
    name: string;
    description?: string;
}) {
    try {
        await requirePermission('MANAGE_DEPARTMENTS');

        await prisma.department.update({
            where: { id: data.id },
            data: {
                name: data.name,
                description: data.description || null,
                updatedAt: new Date()
            }
        });
        revalidatePath("/departments");
        return { success: true };
    } catch (error) {
        if (error instanceof AuthError) {
            return { success: false, error: error.message };
        }
        console.error("Failed to update department:", error);
        return { success: false, error: "Failed to update department" };
    }
}

export async function deleteDepartment(departmentId: string) {
    try {
        await requirePermission('MANAGE_DEPARTMENTS');

        await prisma.department.delete({
            where: { id: departmentId }
        });
        revalidatePath("/departments");
        return { success: true };
    } catch (error) {
        if (error instanceof AuthError) {
            return { success: false, error: error.message };
        }
        console.error("Failed to delete department:", error);
        return { success: false, error: "Failed to delete department" };
    }
}

export async function getDepartments(): Promise<DepartmentWithTerms[]> {
    try {
        await requirePermission('VIEW_DEPARTMENTS');

        const departments = await prisma.department.findMany({
            orderBy: { name: 'asc' },
            include: {
                terms: {
                    orderBy: [
                        { isCurrent: 'desc' },
                        { year: 'desc' },
                        { name: 'desc' }
                    ],
                    include: {
                        members: {
                            include: {
                                member: {
                                    select: {
                                        id: true,
                                        firstName: true,
                                        lastName: true,
                                        phone: true,
                                        email: true,
                                    }
                                }
                            },
                            orderBy: { role: 'asc' }
                        }
                    }
                }
            }
        });
        return departments;
    } catch (error) {
        console.error("Failed to fetch departments:", error);
        return [];
    }
}

export async function getDepartmentById(id: string): Promise<DepartmentWithTerms | null> {
    try {
        await requirePermission('VIEW_DEPARTMENTS');

        const department = await prisma.department.findUnique({
            where: { id },
            include: {
                terms: {
                    orderBy: [
                        { isCurrent: 'desc' },
                        { year: 'desc' },
                        { name: 'desc' }
                    ],
                    include: {
                        members: {
                            include: {
                                member: {
                                    select: {
                                        id: true,
                                        firstName: true,
                                        lastName: true,
                                        phone: true,
                                        email: true,
                                    }
                                }
                            },
                            orderBy: { role: 'asc' }
                        }
                    }
                }
            }
        });
        return department;
    } catch (error) {
        console.error("Failed to fetch department:", error);
        return null;
    }
}

// Term management
export async function createTerm(data: {
    departmentId: string;
    name: string;
    year?: number;
    startDate?: string;
    endDate?: string;
    isCurrent?: boolean;
}) {
    try {
        await requirePermission('MANAGE_DEPARTMENTS');

        // If setting as current, unset other current terms for this department
        if (data.isCurrent) {
            await prisma.departmentTerm.updateMany({
                where: { departmentId: data.departmentId },
                data: { isCurrent: false }
            });
        }

        await prisma.departmentTerm.create({
            data: {
                departmentId: data.departmentId,
                name: data.name,
                year: data.year || null,
                startDate: data.startDate ? new Date(data.startDate) : null,
                endDate: data.endDate ? new Date(data.endDate) : null,
                isCurrent: data.isCurrent || false,
            }
        });
        revalidatePath("/departments");
        return { success: true };
    } catch (error) {
        if (error instanceof AuthError) {
            return { success: false, error: error.message };
        }
        console.error("Failed to create term:", error);
        return { success: false, error: "Failed to create term" };
    }
}

export async function updateTerm(data: {
    id: string;
    name: string;
    year?: number;
    startDate?: string;
    endDate?: string;
    isCurrent?: boolean;
}) {
    try {
        await requirePermission('MANAGE_DEPARTMENTS');

        // Get the term to find its department
        const term = await prisma.departmentTerm.findUnique({
            where: { id: data.id }
        });

        if (!term) {
            return { success: false, error: "Term not found" };
        }

        // If setting as current, unset other current terms for this department
        if (data.isCurrent) {
            await prisma.departmentTerm.updateMany({
                where: {
                    departmentId: term.departmentId,
                    NOT: { id: data.id }
                },
                data: { isCurrent: false }
            });
        }

        await prisma.departmentTerm.update({
            where: { id: data.id },
            data: {
                name: data.name,
                year: data.year || null,
                startDate: data.startDate ? new Date(data.startDate) : null,
                endDate: data.endDate ? new Date(data.endDate) : null,
                isCurrent: data.isCurrent || false,
                updatedAt: new Date()
            }
        });
        revalidatePath("/departments");
        return { success: true };
    } catch (error) {
        if (error instanceof AuthError) {
            return { success: false, error: error.message };
        }
        console.error("Failed to update term:", error);
        return { success: false, error: "Failed to update term" };
    }
}

export async function deleteTerm(termId: string) {
    try {
        await requirePermission('MANAGE_DEPARTMENTS');

        await prisma.departmentTerm.delete({
            where: { id: termId }
        });
        revalidatePath("/departments");
        return { success: true };
    } catch (error) {
        if (error instanceof AuthError) {
            return { success: false, error: error.message };
        }
        console.error("Failed to delete term:", error);
        return { success: false, error: "Failed to delete term" };
    }
}

export async function setCurrentTerm(termId: string) {
    try {
        await requirePermission('MANAGE_DEPARTMENTS');

        // Get the term to find its department
        const term = await prisma.departmentTerm.findUnique({
            where: { id: termId }
        });

        if (!term) {
            return { success: false, error: "Term not found" };
        }

        // Unset all current terms for this department
        await prisma.departmentTerm.updateMany({
            where: { departmentId: term.departmentId },
            data: { isCurrent: false }
        });

        // Set this term as current
        await prisma.departmentTerm.update({
            where: { id: termId },
            data: { isCurrent: true }
        });

        revalidatePath("/departments");
        return { success: true };
    } catch (error) {
        if (error instanceof AuthError) {
            return { success: false, error: error.message };
        }
        console.error("Failed to set current term:", error);
        return { success: false, error: "Failed to set current term" };
    }
}

// Member management (now linked to terms)
export async function addMemberToTerm(data: {
    termId: string;
    memberId: string;
    role: string; // HEAD, ASSISTANT, MEMBER
}) {
    try {
        await requirePermission('MANAGE_DEPARTMENTS');

        // Check if member is already in this term
        const existing = await prisma.departmentMember.findUnique({
            where: {
                termId_memberId: {
                    termId: data.termId,
                    memberId: data.memberId
                }
            }
        });

        if (existing) {
            return { success: false, error: "Member is already in this term" };
        }

        await prisma.departmentMember.create({
            data: {
                termId: data.termId,
                memberId: data.memberId,
                role: data.role,
            }
        });
        revalidatePath("/departments");
        return { success: true };
    } catch (error) {
        if (error instanceof AuthError) {
            return { success: false, error: error.message };
        }
        console.error("Failed to add member to term:", error);
        return { success: false, error: "Failed to add member to term" };
    }
}

export async function updateDepartmentMemberRole(data: {
    departmentMemberId: string;
    role: string;
}) {
    try {
        await requirePermission('MANAGE_DEPARTMENTS');

        await prisma.departmentMember.update({
            where: { id: data.departmentMemberId },
            data: {
                role: data.role,
                updatedAt: new Date()
            }
        });
        revalidatePath("/departments");
        return { success: true };
    } catch (error) {
        if (error instanceof AuthError) {
            return { success: false, error: error.message };
        }
        console.error("Failed to update member role:", error);
        return { success: false, error: "Failed to update member role" };
    }
}

export async function removeMemberFromTerm(departmentMemberId: string) {
    try {
        await requirePermission('MANAGE_DEPARTMENTS');

        await prisma.departmentMember.delete({
            where: { id: departmentMemberId }
        });
        revalidatePath("/departments");
        return { success: true };
    } catch (error) {
        if (error instanceof AuthError) {
            return { success: false, error: error.message };
        }
        console.error("Failed to remove member from term:", error);
        return { success: false, error: "Failed to remove member from term" };
    }
}

// Get members not in a specific term (for adding)
export async function getAvailableMembersForTerm(termId: string) {
    try {
        await requirePermission('VIEW_MEMBERS');

        const members = await prisma.member.findMany({
            where: {
                status: 'ACTIVE',
                NOT: {
                    departmentMembers: {
                        some: {
                            termId: termId
                        }
                    }
                }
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

// Get all terms across all departments (for filtering/reporting)
export async function getAllTermYears(): Promise<number[]> {
    try {
        await requirePermission('VIEW_DEPARTMENTS');

        const terms = await prisma.departmentTerm.findMany({
            where: {
                year: { not: null }
            },
            select: { year: true },
            distinct: ['year'],
            orderBy: { year: 'desc' }
        });

        return terms.map(t => t.year as number);
    } catch (error) {
        console.error("Failed to fetch term years:", error);
        return [];
    }
}
