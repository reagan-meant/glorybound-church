import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, UserPlus, Activity, Calendar } from "lucide-react";
import { getDashboardStats } from "@/actions/clerk";
import { getUpcomingEvents, getUpcomingEventsCount } from "@/actions/events";
import Link from "next/link";
import { getCurrentUser } from "@/modules/auth/lib/session";
import { redirect } from "next/navigation";
import { UpcomingEventsCard } from "@/modules/events/components/upcoming-events-card";

export default async function Home() {
  const user = await getCurrentUser();
  if (!user) {
    redirect('/login');
  }

  const { totalMembers, newBaptisms, transfersIn, recentActivity } = await getDashboardStats();
  const upcomingEventsCount = await getUpcomingEventsCount(7);
  const upcomingEvents = await getUpcomingEvents(7);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          Overview of church activities and membership statistics.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Members</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalMembers}</div>
            <p className="text-xs text-muted-foreground">Registered in database</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">New Baptisms</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{newBaptisms}</div>
            <p className="text-xs text-muted-foreground">Year to date</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Transfers In</CardTitle>
            <UserPlus className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{transfersIn}</div>
            <p className="text-xs text-muted-foreground">This quarter</p>
          </CardContent>
        </Card>
        <Link href="/events">
          <Card className="hover:bg-secondary/50 transition-colors cursor-pointer">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Upcoming Events</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{upcomingEventsCount}</div>
              <p className="text-xs text-muted-foreground">in next 7 days</p>
            </CardContent>
          </Card>
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              Latest updates from the clerk's office.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.length === 0 ? (
                <p className="text-sm text-muted-foreground">No recent activity.</p>
              ) : (
                recentActivity.map((member) => (
                  <div key={member.id} className="flex items-center gap-4 border-b pb-4 last:border-0 last:pb-0">
                    <div className="h-9 w-9 rounded-full bg-secondary flex items-center justify-center">
                      <Users className="h-4 w-4" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium leading-none">New member added</p>
                      <p className="text-xs text-muted-foreground">{member.firstName} {member.lastName}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2">
              <Link href="/clerk" className="p-3 bg-secondary/50 rounded-lg text-sm hover:bg-secondary cursor-pointer transition-colors hover:scale-105 active:scale-95 block">
                Add New Member
              </Link>
              <Link href="/events" className="p-3 bg-secondary/50 rounded-lg text-sm hover:bg-secondary cursor-pointer transition-colors hover:scale-105 active:scale-95 block">
                Add New Event
              </Link>
              <Link href="/clerk" className="p-3 bg-secondary/50 rounded-lg text-sm hover:bg-secondary cursor-pointer transition-colors hover:scale-105 active:scale-95 block">
                Record Transfer
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Upcoming Events</CardTitle>
              <CardDescription>Events scheduled for the next 7 days</CardDescription>
            </div>
            <Link href="/events" className="text-sm text-sky-400 hover:underline">
              View all
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          <UpcomingEventsCard events={upcomingEvents} />
        </CardContent>
      </Card>
    </div>
  );
}
