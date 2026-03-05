"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Loader2 } from "lucide-react";
import { addMemberToFSG, getAvailableMembersForFSG } from "@/actions/fsg";

interface AddMemberToFSGDialogProps {
    fsgId: string;
    fsgName: string;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function AddMemberToFSGDialog({ fsgId, fsgName, open, onOpenChange }: AddMemberToFSGDialogProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [availableMembers, setAvailableMembers] = useState<{ id: string; firstName: string; lastName: string }[]>([]);
    const [loadingMembers, setLoadingMembers] = useState(false);

    useEffect(() => {
        if (open) {
            setLoadingMembers(true);
            getAvailableMembersForFSG().then((members) => {
                setAvailableMembers(members);
                setLoadingMembers(false);
            });
        }
    }, [open]);

    async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setIsLoading(true);
        setError(null);

        const formData = new FormData(event.currentTarget);
        const memberId = formData.get("memberId") as string;

        if (!memberId) {
            setError("Please select a member");
            setIsLoading(false);
            return;
        }

        const res = await addMemberToFSG({
            fsgId,
            memberId,
        });

        setIsLoading(false);
        if (res.success) {
            onOpenChange(false);
            setError(null);
        } else {
            setError(res.error || "Failed to add member");
        }
    }

    return (
        <Dialog open={open} onOpenChange={(isOpen) => { onOpenChange(isOpen); if (!isOpen) setError(null); }}>
            <DialogContent className="sm:max-w-[425px]">
                <form onSubmit={onSubmit}>
                    <DialogHeader>
                        <DialogTitle>Add Member to {fsgName}</DialogTitle>
                        <DialogDescription>
                            Select a member to add to this Family Support Group.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        {error && (
                            <div className="bg-destructive/15 text-destructive text-sm p-3 rounded-md">
                                {error}
                            </div>
                        )}
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="memberId" className="text-right">
                                Member
                            </Label>
                            <select
                                id="memberId"
                                name="memberId"
                                className="col-span-3 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                required
                            >
                                <option value="">
                                    {loadingMembers ? "Loading..." : "Select a member"}
                                </option>
                                {availableMembers.map((member) => (
                                    <option key={member.id} value={member.id}>
                                        {member.firstName} {member.lastName}
                                    </option>
                                ))}
                            </select>
                        </div>
                        {availableMembers.length === 0 && !loadingMembers && (
                            <p className="text-sm text-muted-foreground text-center">
                                All active members are already assigned to a group.
                            </p>
                        )}
                    </div>
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                            Cancel
                        </Button>
                        <Button type="submit" disabled={isLoading || availableMembers.length === 0}>
                            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Add to Group
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
