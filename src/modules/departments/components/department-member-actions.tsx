"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { MoreHorizontal, UserMinus, Crown, User, Loader2 } from "lucide-react";
import { updateDepartmentMemberRole, removeMemberFromTerm } from "@/actions/departments";

interface DepartmentMemberActionsProps {
    departmentMemberId: string;
    memberName: string;
    currentRole: string;
}

export function DepartmentMemberActions({ departmentMemberId, memberName, currentRole }: DepartmentMemberActionsProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [removeDialogOpen, setRemoveDialogOpen] = useState(false);

    async function handleRoleChange(newRole: string) {
        if (newRole === currentRole) return;
        setIsLoading(true);
        await updateDepartmentMemberRole({
            departmentMemberId,
            role: newRole,
        });
        setIsLoading(false);
    }

    async function handleRemove() {
        setIsLoading(true);
        const res = await removeMemberFromTerm(departmentMemberId);
        setIsLoading(false);
        if (res.success) {
            setRemoveDialogOpen(false);
        }
    }

    return (
        <>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0" disabled={isLoading}>
                        <span className="sr-only">Open menu</span>
                        {isLoading ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                            <MoreHorizontal className="h-4 w-4" />
                        )}
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuItem
                        onClick={() => handleRoleChange("HEAD")}
                        disabled={currentRole === "HEAD"}
                    >
                        <Crown className="mr-2 h-4 w-4" />
                        Make Head
                    </DropdownMenuItem>
                    <DropdownMenuItem
                        onClick={() => handleRoleChange("ASSISTANT")}
                        disabled={currentRole === "ASSISTANT"}
                    >
                        <User className="mr-2 h-4 w-4" />
                        Make Assistant
                    </DropdownMenuItem>
                    <DropdownMenuItem
                        onClick={() => handleRoleChange("MEMBER")}
                        disabled={currentRole === "MEMBER"}
                    >
                        <User className="mr-2 h-4 w-4" />
                        Make Member
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                        onClick={() => setRemoveDialogOpen(true)}
                        className="text-destructive focus:text-destructive"
                    >
                        <UserMinus className="mr-2 h-4 w-4" />
                        Remove
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>

            <Dialog open={removeDialogOpen} onOpenChange={setRemoveDialogOpen}>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Remove Member</DialogTitle>
                        <DialogDescription>
                            Are you sure you want to remove <span className="font-semibold">{memberName}</span> from this term?
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="gap-2 sm:gap-0">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setRemoveDialogOpen(false)}
                            disabled={isLoading}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="button"
                            variant="destructive"
                            onClick={handleRemove}
                            disabled={isLoading}
                        >
                            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Remove
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}
