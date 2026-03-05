"use client";

import { Sidebar } from "@/components/layout/sidebar";
import { useAuth } from "@/modules/auth/context/auth-context";

export default function AppLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { user } = useAuth();

    // For login page (no user), render without sidebar/header
    if (!user) {
        return <>{children}</>;
    }

    const initials = user.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);

    return (
        <div className="flex min-h-screen bg-background text-foreground font-sans">
            <Sidebar />
            <main className="flex-1 flex flex-col min-h-0 overflow-y-auto">
                <header className="h-16 border-b bg-card item-center flex justify-between px-8 items-center shrink-0">
                    <h2 className="text-lg font-semibold">Welcome, {user.name}</h2>
                    <div className="flex items-center gap-4">
                        <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">
                            {initials}
                        </div>
                    </div>
                </header>
                <div className="p-8 flex-1">
                    {children}
                </div>
            </main>
        </div>
    );
}
