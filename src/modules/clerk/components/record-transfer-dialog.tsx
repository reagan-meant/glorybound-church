"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { ArrowRightLeft, Loader2 } from "lucide-react";
import { updateMemberStatus } from "@/actions/clerk";
import { Member } from "@prisma/client";

interface RecordTransferDialogProps {
    members: Member[];
}

export function RecordTransferDialog({ members }: RecordTransferDialogProps) {
    const [open, setOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [selectedMemberId, setSelectedMemberId] = useState("");
    const [selectedStatus, setSelectedStatus] = useState("TRANSFERRED_OUT");

    async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!selectedMemberId) {
            return;
        }

        setIsLoading(true);

        const res = await updateMemberStatus({
            memberId: selectedMemberId,
            status: selectedStatus,
        });

        setIsLoading(false);
        if (res.success) {
            setOpen(false);
            setSelectedMemberId("");
        }
    }

    // Filter only active members for transfer
    const activeMembers = members.filter(m => m.status === "ACTIVE");

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" className="transition-all hover:scale-105 active:scale-95">
                    <ArrowRightLeft className="mr-2 h-4 w-4" />
                    Record Transfer
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <form onSubmit={onSubmit}>
                    <DialogHeader>
                        <DialogTitle>Record Member Transfer</DialogTitle>
                        <DialogDescription>
                            Select a member to record their transfer status.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="member" className="text-right">
                                Member
                            </Label>
                            <select
                                id="member"
                                name="member"
                                value={selectedMemberId}
                                onChange={(e) => setSelectedMemberId(e.target.value)}
                                className="col-span-3 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                required
                            >
                                <option value="">Select a member...</option>
                                {activeMembers.map((member) => (
                                    <option key={member.id} value={member.id}>
                                        {member.firstName} {member.lastName}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="status" className="text-right">
                                Status
                            </Label>
                            <select
                                id="status"
                                name="status"
                                value={selectedStatus}
                                onChange={(e) => setSelectedStatus(e.target.value)}
                                className="col-span-3 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                required
                            >
                                <option value="TRANSFERRED_OUT">Transferred Out</option>
                                <option value="TRANSFERRED_IN">Transferred In</option>
                                <option value="INACTIVE">Inactive</option>
                                <option value="DECEASED">Deceased</option>
                                <option value="MISSING">Missing</option>
                            </select>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button type="submit" disabled={isLoading || !selectedMemberId}>
                            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Save Transfer
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
