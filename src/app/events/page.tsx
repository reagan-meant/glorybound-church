import { redirect } from "next/navigation";
import { getCurrentUser } from "@/modules/auth/lib/session";
import { getEvents } from "@/actions/events";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { EventTable } from "@/modules/events/components/event-table";
import { AddEventDialog } from "@/modules/events/components/add-event-dialog";
import { hasPermission } from "@/modules/core/rbac";

export default async function EventsPage() {
    const user = await getCurrentUser();
    if (!user) {
        redirect("/login");
    }

    const events = await getEvents();
    const canManageEvents = hasPermission(user, "MANAGE_EVENTS");

    return (
        <div className="p-8">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold">Events</h1>
                    <p className="text-muted-foreground">
                        Manage church events and activities
                    </p>
                </div>
                {canManageEvents && <AddEventDialog />}
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>All Events</CardTitle>
                    <CardDescription>
                        View and manage church events, services, and meetings
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <EventTable events={events} />
                </CardContent>
            </Card>
        </div>
    );
}
