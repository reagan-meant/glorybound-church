"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { AlertTriangle, Loader2 } from "lucide-react";
import { deleteFSG, FSGWithMembers } from "@/actions/fsg";

interface DeleteFSGDialogProps {
    fsg: FSGWithMembers;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function DeleteFSGDialog({ fsg, open, onOpenChange }: DeleteFSGDialogProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleDelete() {
        setIsLoading(true);
        setError(null);
        const res = await deleteFSG(fsg.id);
        setIsLoading(false);
        if (res.success) {
            onOpenChange(false);
        } else {
            setError(res.error || "Failed to delete group");
        }
    }

    return (
        <Dialog open={open} onOpenChange={(isOpen) => { onOpenChange(isOpen); if (!isOpen) setError(null); }}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <div className="flex items-center gap-2">
                        <AlertTriangle className="h-5 w-5 text-destructive" />
                        <DialogTitle>Delete Family Support Group</DialogTitle>
                    </div>
                    <DialogDescription className="pt-2">
                        Are you sure you want to delete <span className="font-semibold">{fsg.name}</span>?
                        All {fsg.members.length} members will be unassigned from this group. This action cannot be undone.
                    </DialogDescription>
                </DialogHeader>
                {error && (
                    <div className="bg-destructive/15 text-destructive text-sm p-3 rounded-md">
                        {error}
                    </div>
                )}
                <DialogFooter className="gap-2 sm:gap-0">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => onOpenChange(false)}
                        disabled={isLoading}
                    >
                        Cancel
                    </Button>
                    <Button
                        type="button"
                        variant="destructive"
                        onClick={handleDelete}
                        disabled={isLoading}
                    >
                        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Delete
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
