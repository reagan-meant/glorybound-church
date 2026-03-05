import { redirect } from "next/navigation";
import { getCurrentUser } from "@/modules/auth/lib/session";
import { getMemberById } from "@/actions/clerk";
import { MemberDetailCard } from "@/modules/clerk/components/member-detail-card";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, UserX } from "lucide-react";
import Link from "next/link";

interface MemberDetailPageProps {
    params: Promise<{ id: string }>;
}

export default async function MemberDetailPage({ params }: MemberDetailPageProps) {
    const user = await getCurrentUser();
    if (!user) {
        redirect("/login");
    }

    const { id } = await params;
    const member = await getMemberById(id);

    if (!member) {
        return (
            <div className="p-8">
                <div className="mb-6">
                    <Button asChild variant="ghost" className="text-muted-foreground hover:text-foreground">
                        <Link href="/clerk">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back to Members
                        </Link>
                    </Button>
                </div>
                <Card>
                    <CardContent className="flex flex-col items-center justify-center py-16">
                        <UserX className="h-16 w-16 text-muted-foreground mb-4" />
                        <h2 className="text-xl font-semibold mb-2">Member Not Found</h2>
                        <p className="text-muted-foreground mb-6">
                            The member you're looking for doesn't exist or has been removed.
                        </p>
                        <Button asChild>
                            <Link href="/clerk">Return to Member List</Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="p-8">
            <MemberDetailCard member={member} />
        </div>
    );
}
