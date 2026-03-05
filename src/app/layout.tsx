import "./globals.css";
import AppLayout from "@/components/layout/app-layout";
import { type Metadata } from "next";
import { getCurrentUser } from "@/modules/auth/lib/session";
import { AuthProvider } from "@/modules/auth/context/auth-context";

export const metadata: Metadata = {
    title: "GloryBound",
    description: "Church management system for Seventh-day Adventist churches",
};

export default async function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const user = await getCurrentUser();

    return (
        <html lang="en" className="dark">
            <body>
                <AuthProvider user={user}>
                    <AppLayout>{children}</AppLayout>
                </AuthProvider>
            </body>
        </html>
    );
}
