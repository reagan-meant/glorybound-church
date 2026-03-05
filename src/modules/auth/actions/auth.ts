'use server';

import { redirect } from 'next/navigation';
import prisma from '@/lib/db';
import { verifyPassword } from '../lib/password';
import {
    createSession,
    setSessionCookie,
    deleteSessionCookie,
} from '../lib/session';
import { LOGIN_REDIRECT, LOGOUT_REDIRECT } from '../lib/constants';

export interface LoginResult {
    success: boolean;
    error?: string;
}

export async function login(
    _prevState: LoginResult | null,
    formData: FormData
): Promise<LoginResult> {
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    if (!email || !password) {
        return { success: false, error: 'Email and password are required' };
    }

    const user = await prisma.user.findUnique({
        where: { email: email.toLowerCase() },
    });

    if (!user) {
        return { success: false, error: 'Invalid email or password' };
    }

    const isValid = await verifyPassword(password, user.passwordHash);
    if (!isValid) {
        return { success: false, error: 'Invalid email or password' };
    }

    const token = await createSession({
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
    });

    await setSessionCookie(token);
    redirect(LOGIN_REDIRECT);
}

export async function logout(): Promise<void> {
    await deleteSessionCookie();
    redirect(LOGOUT_REDIRECT);
}
