import { redirect } from "next/navigation";
import { getCurrentUser } from "@/modules/auth/lib/session";
import { getFSGs } from "@/actions/fsg";
import { FSGCard } from "@/modules/fsg/components/fsg-card";
import { AddFSGDialog } from "@/modules/fsg/components/add-fsg-dialog";
import { hasPermission } from "@/modules/core/rbac";

export default async function FSGPage() {
    const user = await getCurrentUser();
    if (!user) {
        redirect("/login");
    }

    const fsgs = await getFSGs();
    const canManage = hasPermission(user, "MANAGE_FSG");

    return (
        <div className="p-8">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold">Family Support Groups</h1>
                    <p className="text-muted-foreground">
                        Manage church family support groups and their members
                    </p>
                </div>
                {canManage && <AddFSGDialog />}
            </div>

            {fsgs.length === 0 ? (
                <div className="text-center py-16">
                    <p className="text-muted-foreground mb-4">No Family Support Groups created yet.</p>
                    {canManage && (
                        <p className="text-sm text-muted-foreground">
                            Click "Add Group" to create your first Family Support Group.
                        </p>
                    )}
                </div>
            ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {fsgs.map((fsg) => (
                        <FSGCard
                            key={fsg.id}
                            fsg={fsg}
                            canManage={canManage}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
