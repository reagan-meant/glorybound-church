import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getMembers } from "@/actions/clerk";
import { AddMemberDialog } from "@/modules/clerk/components/add-member-dialog";
import { RecordTransferDialog } from "@/modules/clerk/components/record-transfer-dialog";
import { MemberTable } from "@/modules/clerk/components/member-table";
import { getCurrentUser } from "@/modules/auth/lib/session";
import { redirect } from "next/navigation";

export default async function ClerkPage() {
    const user = await getCurrentUser();
    if (!user) {
        redirect('/login');
    }

    const members = await getMembers();

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Clerk's Office</h1>
                    <p className="text-muted-foreground mt-2">
                        Manage church membership, transfers, and records.
                    </p>
                </div>
                <div className="flex gap-2">
                    <RecordTransferDialog members={members} />
                    <AddMemberDialog />
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Membership Registry</CardTitle>
                    <CardDescription>
                        A list of all registered church members.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <MemberTable members={members} />
                </CardContent>
            </Card>
        </div>
    );
}
