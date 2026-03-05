"use server";

import prisma from "@/lib/db";
import { Event } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { requirePermission, AuthError } from "@/modules/auth/lib/auth-guard";

export async function createEvent(data: {
    title: string;
    description?: string;
    eventDate: string;
    startTime: string;
    endTime?: string;
    location?: string;
    eventType: string;
}) {
    try {
        await requirePermission('MANAGE_EVENTS');

        await prisma.event.create({
            data: {
                title: data.title,
                description: data.description || null,
                eventDate: new Date(data.eventDate),
                startTime: data.startTime,
                endTime: data.endTime || null,
                location: data.location || null,
                eventType: data.eventType,
                status: "SCHEDULED"
            }
        });
        revalidatePath("/events");
        revalidatePath("/");
        return { success: true };
    } catch (error) {
        if (error instanceof AuthError) {
            return { success: false, error: error.message };
        }
        console.error("Failed to create event:", error);
        return { success: false, error: "Failed to create event" };
    }
}

export async function updateEvent(data: {
    id: string;
    title: string;
    description?: string;
    eventDate: string;
    startTime: string;
    endTime?: string;
    location?: string;
    eventType: string;
    status: string;
}) {
    try {
        await requirePermission('MANAGE_EVENTS');

        await prisma.event.update({
            where: { id: data.id },
            data: {
                title: data.title,
                description: data.description || null,
                eventDate: new Date(data.eventDate),
                startTime: data.startTime,
                endTime: data.endTime || null,
                location: data.location || null,
                eventType: data.eventType,
                status: data.status,
                updatedAt: new Date()
            }
        });
        revalidatePath("/events");
        revalidatePath("/");
        return { success: true };
    } catch (error) {
        if (error instanceof AuthError) {
            return { success: false, error: error.message };
        }
        console.error("Failed to update event:", error);
        return { success: false, error: "Failed to update event" };
    }
}

export async function deleteEvent(eventId: string) {
    try {
        await requirePermission('MANAGE_EVENTS');

        await prisma.event.delete({
            where: { id: eventId }
        });
        revalidatePath("/events");
        revalidatePath("/");
        return { success: true };
    } catch (error) {
        if (error instanceof AuthError) {
            return { success: false, error: error.message };
        }
        console.error("Failed to delete event:", error);
        return { success: false, error: "Failed to delete event" };
    }
}

export async function getEvents(): Promise<Event[]> {
    try {
        await requirePermission('VIEW_EVENTS');

        const events = await prisma.event.findMany({
            orderBy: {
                eventDate: 'asc'
            }
        });
        return events;
    } catch (error) {
        console.error("Failed to fetch events:", error);
        return [];
    }
}

export async function getUpcomingEvents(days: number = 7): Promise<Event[]> {
    try {
        await requirePermission('VIEW_EVENTS');

        const now = new Date();
        const futureDate = new Date();
        futureDate.setDate(futureDate.getDate() + days);

        const events = await prisma.event.findMany({
            where: {
                eventDate: {
                    gte: now,
                    lte: futureDate
                },
                status: "SCHEDULED"
            },
            orderBy: {
                eventDate: 'asc'
            },
            take: 10
        });
        return events;
    } catch (error) {
        console.error("Failed to fetch upcoming events:", error);
        return [];
    }
}

export async function getUpcomingEventsCount(days: number = 7): Promise<number> {
    try {
        await requirePermission('VIEW_EVENTS');

        const now = new Date();
        const futureDate = new Date();
        futureDate.setDate(futureDate.getDate() + days);

        const count = await prisma.event.count({
            where: {
                eventDate: {
                    gte: now,
                    lte: futureDate
                },
                status: "SCHEDULED"
            }
        });
        return count;
    } catch (error) {
        console.error("Failed to count upcoming events:", error);
        return 0;
    }
}
