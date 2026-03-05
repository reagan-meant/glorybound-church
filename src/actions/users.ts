"use server";

import prisma from "@/lib/db";
import { User } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { requirePermission, AuthError, requireAuth } from "@/modules/auth/lib/auth-guard";
import bcrypt from "bcrypt";

export async function createUser(data: {
    name: string;
    email: string;
    password: string;
    role: string;
}) {
    try {
        await requirePermission('MANAGE_USERS');

        // Check if email already exists
        const existingUser = await prisma.user.findUnique({
            where: { email: data.email }
        });

        if (existingUser) {
            return { success: false, error: "A user with this email already exists" };
        }

        const passwordHash = await bcrypt.hash(data.password, 12);

        await prisma.user.create({
            data: {
                name: data.name,
                email: data.email,
                passwordHash,
                role: data.role,
            }
        });
        revalidatePath("/settings/users");
        return { success: true };
    } catch (error) {
        if (error instanceof AuthError) {
            return { success: false, error: error.message };
        }
        console.error("Failed to create user:", error);
        return { success: false, error: "Failed to create user" };
    }
}

export async function updateUser(data: {
    id: string;
    name: string;
    email: string;
    role: string;
    password?: string;
}) {
    try {
        await requirePermission('MANAGE_USERS');

        // Check if email already exists for another user
        const existingUser = await prisma.user.findFirst({
            where: {
                email: data.email,
                NOT: { id: data.id }
            }
        });

        if (existingUser) {
            return { success: false, error: "A user with this email already exists" };
        }

        const updateData: {
            name: string;
            email: string;
            role: string;
            passwordHash?: string;
            updatedAt: Date;
        } = {
            name: data.name,
            email: data.email,
            role: data.role,
            updatedAt: new Date()
        };

        // Only update password if provided
        if (data.password && data.password.trim() !== '') {
            updateData.passwordHash = await bcrypt.hash(data.password, 12);
        }

        await prisma.user.update({
            where: { id: data.id },
            data: updateData
        });
        revalidatePath("/settings/users");
        return { success: true };
    } catch (error) {
        if (error instanceof AuthError) {
            return { success: false, error: error.message };
        }
        console.error("Failed to update user:", error);
        return { success: false, error: "Failed to update user" };
    }
}

export async function deleteUser(userId: string) {
    try {
        const currentUser = await requireAuth();
        await requirePermission('MANAGE_USERS');

        // Prevent self-deletion
        if (currentUser.id === userId) {
            return { success: false, error: "You cannot delete your own account" };
        }

        await prisma.user.delete({
            where: { id: userId }
        });
        revalidatePath("/settings/users");
        return { success: true };
    } catch (error) {
        if (error instanceof AuthError) {
            return { success: false, error: error.message };
        }
        console.error("Failed to delete user:", error);
        return { success: false, error: "Failed to delete user" };
    }
}

export async function getUsers(): Promise<Omit<User, 'passwordHash'>[]> {
    try {
        await requirePermission('MANAGE_USERS');

        const users = await prisma.user.findMany({
            orderBy: {
                createdAt: 'desc'
            },
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                createdAt: true,
                updatedAt: true,
            }
        });
        return users;
    } catch (error) {
        console.error("Failed to fetch users:", error);
        return [];
    }
}
