"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2, Crown, Users, UserPlus, MoreHorizontal, UserMinus } from "lucide-react";
import { FSGWithMembers } from "@/actions/fsg";
import { EditFSGDialog } from "./edit-fsg-dialog";
import { DeleteFSGDialog } from "./delete-fsg-dialog";
import { AddMemberToFSGDialog } from "./add-member-to-fsg-dialog";
import { removeMemberFromFSG, setFSGLeader } from "@/actions/fsg";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface FSGCardProps {
    fsg: FSGWithMembers;
    canManage: boolean;
}

export function FSGCard({ fsg, canManage }: FSGCardProps) {
    const [editOpen, setEditOpen] = useState(false);
    const [deleteOpen, setDeleteOpen] = useState(false);
    const [addMemberOpen, setAddMemberOpen] = useState(false);

    const handleRemoveMember = async (memberId: string) => {
        if (confirm("Are you sure you want to remove this member from the group?")) {
            await removeMemberFromFSG(memberId);
        }
    };

    const handleSetLeader = async (memberId: string) => {
        await setFSGLeader({ fsgId: fsg.id, memberId });
    };

    const handleRemoveLeader = async () => {
        await setFSGLeader({ fsgId: fsg.id, memberId: null });
    };

    // Filter out the leader from regular members list
    const regularMembers = fsg.members.filter(m => m.id !== fsg.leaderId);

    return (
        <>
            <Card>
                <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                        <div>
                            <CardTitle className="flex items-center gap-2">
                                <Users className="h-5 w-5 text-emerald-400" />
                                {fsg.name}
                            </CardTitle>
                            {fsg.description && (
                                <CardDescription className="mt-1">
                                    {fsg.description}
                                </CardDescription>
                            )}
                        </div>
                        {canManage && (
                            <div className="flex gap-1">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8"
                                    onClick={() => setEditOpen(true)}
                                >
                                    <Pencil className="h-4 w-4" />
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-destructive hover:text-destructive"
                                    onClick={() => setDeleteOpen(true)}
                                >
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        )}
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {/* Leader */}
                        <div>
                            <h4 className="text-sm font-medium text-amber-400 mb-2">Leader</h4>
                            {fsg.leader ? (
                                <div className="flex items-center justify-between p-2 rounded-lg bg-secondary/30">
                                    <div className="flex items-center gap-2">
                                        <Crown className="h-4 w-4 text-amber-400" />
                                        <span className="font-medium">{fsg.leader.firstName} {fsg.leader.lastName}</span>
                                    </div>
                                    {canManage && (
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" className="h-8 w-8 p-0">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem onClick={handleRemoveLeader}>
                                                    <UserMinus className="mr-2 h-4 w-4" />
                                                    Remove as Leader
                                                </DropdownMenuItem>
                                                <DropdownMenuSeparator />
                                                <DropdownMenuItem
                                                    onClick={() => handleRemoveMember(fsg.leader!.id)}
                                                    className="text-destructive focus:text-destructive"
                                                >
                                                    <UserMinus className="mr-2 h-4 w-4" />
                                                    Remove from Group
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    )}
                                </div>
                            ) : (
                                <p className="text-sm text-muted-foreground p-2">
                                    No leader assigned
                                </p>
                            )}
                        </div>

                        {/* Members */}
                        <div>
                            <h4 className="text-sm font-medium text-muted-foreground mb-2">
                                Members ({regularMembers.length})
                            </h4>
                            {regularMembers.length > 0 ? (
                                <div className="space-y-2">
                                    {regularMembers.map((member) => (
                                        <div key={member.id} className="flex items-center justify-between p-2 rounded-lg bg-secondary/30">
                                            <span className="text-sm">{member.firstName} {member.lastName}</span>
                                            {canManage && (
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button variant="ghost" className="h-8 w-8 p-0">
                                                            <MoreHorizontal className="h-4 w-4" />
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuItem onClick={() => handleSetLeader(member.id)}>
                                                            <Crown className="mr-2 h-4 w-4" />
                                                            Make Leader
                                                        </DropdownMenuItem>
                                                        <DropdownMenuSeparator />
                                                        <DropdownMenuItem
                                                            onClick={() => handleRemoveMember(member.id)}
                                                            className="text-destructive focus:text-destructive"
                                                        >
                                                            <UserMinus className="mr-2 h-4 w-4" />
                                                            Remove from Group
                                                        </DropdownMenuItem>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-sm text-muted-foreground text-center py-2">
                                    No members yet
                                </p>
                            )}
                        </div>

                        {canManage && (
                            <div className="pt-2">
                                <Button variant="outline" size="sm" onClick={() => setAddMemberOpen(true)}>
                                    <UserPlus className="mr-2 h-4 w-4" />
                                    Add Member
                                </Button>
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>

            <EditFSGDialog
                fsg={fsg}
                open={editOpen}
                onOpenChange={setEditOpen}
            />
            <DeleteFSGDialog
                fsg={fsg}
                open={deleteOpen}
                onOpenChange={setDeleteOpen}
            />
            <AddMemberToFSGDialog
                fsgId={fsg.id}
                fsgName={fsg.name}
                open={addMemberOpen}
                onOpenChange={setAddMemberOpen}
            />
        </>
    );
}
