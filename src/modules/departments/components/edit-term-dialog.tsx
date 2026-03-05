"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
import { updateTerm, DepartmentTerm } from "@/actions/departments";

interface EditTermDialogProps {
    term: DepartmentTerm;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

function formatDateForInput(date: Date | null): string {
    if (!date) return "";
    const d = new Date(date);
    return d.toISOString().split('T')[0];
}

export function EditTermDialog({ term, open, onOpenChange }: EditTermDialogProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [useCustomDates, setUseCustomDates] = useState(!!term.startDate || !!term.endDate);

    useEffect(() => {
        setUseCustomDates(!!term.startDate || !!term.endDate);
    }, [term]);

    async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setIsLoading(true);
        setError(null);

        const formData = new FormData(event.currentTarget);
        const name = formData.get("name") as string;
        const yearStr = formData.get("year") as string;
        const startDate = formData.get("startDate") as string;
        const endDate = formData.get("endDate") as string;
        const isCurrent = formData.get("isCurrent") === "on";

        const res = await updateTerm({
            id: term.id,
            name,
            year: yearStr ? parseInt(yearStr) : undefined,
            startDate: useCustomDates && startDate ? startDate : undefined,
            endDate: useCustomDates && endDate ? endDate : undefined,
            isCurrent,
        });

        setIsLoading(false);
        if (res.success) {
            onOpenChange(false);
            setError(null);
        } else {
            setError(res.error || "Failed to update term");
        }
    }

    return (
        <Dialog open={open} onOpenChange={(isOpen) => { onOpenChange(isOpen); if (!isOpen) setError(null); }}>
            <DialogContent className="sm:max-w-[425px]">
                <form onSubmit={onSubmit}>
                    <DialogHeader>
                        <DialogTitle>Edit Term</DialogTitle>
                        <DialogDescription>
                            Update the term details.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        {error && (
                            <div className="bg-destructive/15 text-destructive text-sm p-3 rounded-md">
                                {error}
                            </div>
                        )}
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="name" className="text-right">
                                Name
                            </Label>
                            <Input
                                id="name"
                                name="name"
                                defaultValue={term.name}
                                className="col-span-3"
                                required
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="year" className="text-right">
                                Year
                            </Label>
                            <Input
                                id="year"
                                name="year"
                                type="number"
                                defaultValue={term.year || ""}
                                className="col-span-3"
                                min="1900"
                                max="2100"
                            />
                        </div>

                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label className="text-right text-sm">
                                Custom Dates
                            </Label>
                            <div className="col-span-3 flex items-center">
                                <input
                                    type="checkbox"
                                    id="useCustomDates"
                                    checked={useCustomDates}
                                    onChange={(e) => setUseCustomDates(e.target.checked)}
                                    className="h-4 w-4 rounded border-input"
                                />
                                <label htmlFor="useCustomDates" className="ml-2 text-sm text-muted-foreground">
                                    Specify start and end dates
                                </label>
                            </div>
                        </div>

                        {useCustomDates && (
                            <>
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="startDate" className="text-right">
                                        Start Date
                                    </Label>
                                    <Input
                                        id="startDate"
                                        name="startDate"
                                        type="date"
                                        defaultValue={formatDateForInput(term.startDate)}
                                        className="col-span-3"
                                    />
                                </div>
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="endDate" className="text-right">
                                        End Date
                                    </Label>
                                    <Input
                                        id="endDate"
                                        name="endDate"
                                        type="date"
                                        defaultValue={formatDateForInput(term.endDate)}
                                        className="col-span-3"
                                    />
                                </div>
                            </>
                        )}

                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label className="text-right text-sm">
                                Current
                            </Label>
                            <div className="col-span-3 flex items-center">
                                <input
                                    type="checkbox"
                                    id="isCurrent"
                                    name="isCurrent"
                                    defaultChecked={term.isCurrent}
                                    className="h-4 w-4 rounded border-input"
                                />
                                <label htmlFor="isCurrent" className="ml-2 text-sm text-muted-foreground">
                                    Set as current active term
                                </label>
                            </div>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                            Cancel
                        </Button>
                        <Button type="submit" disabled={isLoading}>
                            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Save Changes
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
