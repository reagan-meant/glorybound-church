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
import { deleteDepartment } from "@/actions/departments";

interface DepartmentData {
    id: string;
    name: string;
}

interface DeleteDepartmentDialogProps {
    department: DepartmentData;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function DeleteDepartmentDialog({ department, open, onOpenChange }: DeleteDepartmentDialogProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleDelete() {
        setIsLoading(true);
        setError(null);
        const res = await deleteDepartment(department.id);
        setIsLoading(false);
        if (res.success) {
            onOpenChange(false);
        } else {
            setError(res.error || "Failed to delete department");
        }
    }

    return (
        <Dialog open={open} onOpenChange={(isOpen) => { onOpenChange(isOpen); if (!isOpen) setError(null); }}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <div className="flex items-center gap-2">
                        <AlertTriangle className="h-5 w-5 text-destructive" />
                        <DialogTitle>Delete Department</DialogTitle>
                    </div>
                    <DialogDescription className="pt-2">
                        Are you sure you want to delete <span className="font-semibold">{department.name}</span>?
                        All terms and member assignments will be permanently removed. This action cannot be undone.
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
