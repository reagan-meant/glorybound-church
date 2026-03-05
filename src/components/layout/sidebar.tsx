"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LayoutDashboard, Users, LogOut, Calendar, UserCog, Building2, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { hasPermission } from "@/modules/core/rbac";
import { Permission } from "@/modules/core/types";
import { useAuth } from "@/modules/auth/context/auth-context";
import { logout } from "@/modules/auth/actions/auth";

const sidebarItems = [
    {
        title: "Dashboard",
        href: "/",
        icon: LayoutDashboard,
        permission: "VIEW_DASHBOARD" as Permission,
    },
    {
        title: "Clerk's Office",
        href: "/clerk",
        icon: Users,
        permission: "VIEW_MEMBERS" as Permission,
    },
    {
        title: "Events",
        href: "/events",
        icon: Calendar,
        permission: "VIEW_EVENTS" as Permission,
    },
    {
        title: "Departments",
        href: "/departments",
        icon: Building2,
        permission: "VIEW_DEPARTMENTS" as Permission,
    },
    {
        title: "Family Groups",
        href: "/fsg",
        icon: Heart,
        permission: "VIEW_FSG" as Permission,
    },
    {
        title: "Users",
        href: "/settings/users",
        icon: UserCog,
        permission: "MANAGE_USERS" as Permission,
    },
];

export function Sidebar() {
    const pathname = usePathname();
    const { user } = useAuth();

    // Don't render sidebar if no user (login page)
    if (!user) return null;

    return (
        <div className="hidden border-r bg-card md:block w-64 flex-col h-screen sticky top-0">
            <div className="p-6 border-b flex items-center justify-center">
                <h1 className="text-xl font-bold bg-gradient-to-r from-sky-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
                    GloryBound
                </h1>
            </div>
            <div className="flex-1 py-8 flex flex-col gap-3 px-4">
                {sidebarItems
                    .filter((item) => hasPermission(user, item.permission))
                    .map((item) => (
                        <SidebarItem key={item.href} item={item} isActive={pathname === item.href || pathname.startsWith(item.href + "/")} />
                    ))}
            </div>
            <div className="p-4 border-t">
                <form action={logout}>
                    <Button
                        type="submit"
                        variant="ghost"
                        className="w-full justify-start text-muted-foreground hover:text-destructive"
                    >
                        <LogOut className="mr-2 h-4 w-4" />
                        Sign Out
                    </Button>
                </form>
            </div>
        </div>
    );
}

function SidebarItem({ item, isActive }: { item: typeof sidebarItems[0]; isActive: boolean }) {
    return (
        <Button
            asChild
            variant={isActive ? "secondary" : "ghost"}
            className={cn(
                "w-full justify-start transition-all",
                isActive && "bg-gradient-to-r from-sky-500/20 to-cyan-500/20 text-white border border-sky-500/30"
            )}
        >
            <Link href={item.href}>
                <item.icon className={cn("mr-2 h-4 w-4", isActive ? "text-sky-400" : "text-muted-foreground")} />
                {item.title}
            </Link>
        </Button>
    );
}
