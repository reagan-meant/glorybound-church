import { redirect } from "next/navigation";
import { getCurrentUser } from "@/modules/auth/lib/session";
import { getUsers } from "@/actions/users";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { UserTable } from "@/modules/users/components/user-table";
import { AddUserDialog } from "@/modules/users/components/add-user-dialog";
import { hasPermission } from "@/modules/core/rbac";

export default async function UsersPage() {
    const user = await getCurrentUser();
    if (!user) {
        redirect("/login");
    }

    if (!hasPermission(user, "MANAGE_USERS")) {
        redirect("/");
    }

    const users = await getUsers();

    return (
        <div className="p-8">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold">User Management</h1>
                    <p className="text-muted-foreground">
                        Manage system users and their access levels
                    </p>
                </div>
                <AddUserDialog />
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>System Users</CardTitle>
                    <CardDescription>
                        Users who can access the church management system
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <UserTable users={users} currentUserId={user.id} />
                </CardContent>
            </Card>
        </div>
    );
}
