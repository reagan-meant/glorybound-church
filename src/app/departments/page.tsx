import { redirect } from "next/navigation";
import { getCurrentUser } from "@/modules/auth/lib/session";
import { getDepartments } from "@/actions/departments";
import { DepartmentCard } from "@/modules/departments/components/department-card";
import { AddDepartmentDialog } from "@/modules/departments/components/add-department-dialog";
import { hasPermission } from "@/modules/core/rbac";

export default async function DepartmentsPage() {
    const user = await getCurrentUser();
    if (!user) {
        redirect("/login");
    }

    const departments = await getDepartments();
    const canManage = hasPermission(user, "MANAGE_DEPARTMENTS");

    return (
        <div className="p-8">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold">Departments</h1>
                    <p className="text-muted-foreground">
                        Manage church departments and their members
                    </p>
                </div>
                {canManage && <AddDepartmentDialog />}
            </div>

            {departments.length === 0 ? (
                <div className="text-center py-16">
                    <p className="text-muted-foreground mb-4">No departments created yet.</p>
                    {canManage && (
                        <p className="text-sm text-muted-foreground">
                            Click "Add Department" to create your first department.
                        </p>
                    )}
                </div>
            ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {departments.map((department) => (
                        <DepartmentCard
                            key={department.id}
                            department={department}
                            canManage={canManage}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
