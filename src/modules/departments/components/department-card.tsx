"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2, Crown, User, Users, Calendar, ChevronDown, Plus, Check } from "lucide-react";
import { DepartmentWithTerms, DepartmentTerm } from "@/actions/departments";
import { EditDepartmentDialog } from "./edit-department-dialog";
import { DeleteDepartmentDialog } from "./delete-department-dialog";
import { AddMemberToTermDialog } from "./add-member-to-term-dialog";
import { DepartmentMemberActions } from "./department-member-actions";
import { AddTermDialog } from "./add-term-dialog";
import { EditTermDialog } from "./edit-term-dialog";
import { setCurrentTerm, deleteTerm } from "@/actions/departments";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface DepartmentCardProps {
    department: DepartmentWithTerms;
    canManage: boolean;
}

export function DepartmentCard({ department, canManage }: DepartmentCardProps) {
    const [editOpen, setEditOpen] = useState(false);
    const [deleteOpen, setDeleteOpen] = useState(false);
    const [addTermOpen, setAddTermOpen] = useState(false);
    const [editTermOpen, setEditTermOpen] = useState(false);
    const [selectedTermId, setSelectedTermId] = useState<string | null>(
        department.terms.find(t => t.isCurrent)?.id || department.terms[0]?.id || null
    );

    const selectedTerm = department.terms.find(t => t.id === selectedTermId);

    const heads = selectedTerm?.members.filter(m => m.role === "HEAD") || [];
    const assistants = selectedTerm?.members.filter(m => m.role === "ASSISTANT") || [];
    const members = selectedTerm?.members.filter(m => m.role === "MEMBER") || [];

    const handleSetCurrentTerm = async (termId: string) => {
        await setCurrentTerm(termId);
    };

    const handleDeleteTerm = async (termId: string) => {
        if (confirm("Are you sure you want to delete this term? All member assignments for this term will be removed.")) {
            await deleteTerm(termId);
            if (selectedTermId === termId) {
                setSelectedTermId(department.terms.find(t => t.id !== termId)?.id || null);
            }
        }
    };

    return (
        <>
            <Card>
                <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                        <div>
                            <CardTitle className="flex items-center gap-2">
                                <Users className="h-5 w-5 text-sky-400" />
                                {department.name}
                            </CardTitle>
                            {department.description && (
                                <CardDescription className="mt-1">
                                    {department.description}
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

                    {/* Term Selector */}
                    <div className="flex items-center gap-2 mt-3">
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" size="sm" className="w-full justify-between">
                                    <div className="flex items-center gap-2">
                                        <Calendar className="h-4 w-4" />
                                        <span>
                                            {selectedTerm?.name || "No terms"}
                                            {selectedTerm?.isCurrent && (
                                                <span className="ml-2 text-xs text-emerald-400">(Current)</span>
                                            )}
                                        </span>
                                    </div>
                                    <ChevronDown className="h-4 w-4 opacity-50" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="start" className="w-56">
                                {department.terms.map((term) => (
                                    <DropdownMenuItem
                                        key={term.id}
                                        onClick={() => setSelectedTermId(term.id)}
                                        className="flex items-center justify-between"
                                    >
                                        <span className="flex items-center gap-2">
                                            {term.name}
                                            {term.isCurrent && (
                                                <span className="text-xs text-emerald-400">(Current)</span>
                                            )}
                                        </span>
                                        {selectedTermId === term.id && (
                                            <Check className="h-4 w-4" />
                                        )}
                                    </DropdownMenuItem>
                                ))}
                                {department.terms.length === 0 && (
                                    <DropdownMenuItem disabled>
                                        No terms created
                                    </DropdownMenuItem>
                                )}
                                {canManage && (
                                    <>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem onClick={() => setAddTermOpen(true)}>
                                            <Plus className="h-4 w-4 mr-2" />
                                            Add New Term
                                        </DropdownMenuItem>
                                    </>
                                )}
                            </DropdownMenuContent>
                        </DropdownMenu>
                        {canManage && selectedTerm && (
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="icon" className="h-8 w-8">
                                        <Pencil className="h-4 w-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    <DropdownMenuItem onClick={() => setEditTermOpen(true)}>
                                        Edit Term
                                    </DropdownMenuItem>
                                    {!selectedTerm.isCurrent && (
                                        <DropdownMenuItem onClick={() => handleSetCurrentTerm(selectedTerm.id)}>
                                            Set as Current
                                        </DropdownMenuItem>
                                    )}
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem
                                        onClick={() => handleDeleteTerm(selectedTerm.id)}
                                        className="text-destructive focus:text-destructive"
                                    >
                                        Delete Term
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        )}
                    </div>
                </CardHeader>
                <CardContent>
                    {selectedTerm ? (
                        <div className="space-y-4">
                            {/* Heads */}
                            {heads.length > 0 && (
                                <div>
                                    <h4 className="text-sm font-medium text-amber-400 mb-2">Head(s)</h4>
                                    <div className="space-y-2">
                                        {heads.map((dm) => (
                                            <div key={dm.id} className="flex items-center justify-between p-2 rounded-lg bg-secondary/30">
                                                <div className="flex items-center gap-2">
                                                    <Crown className="h-4 w-4 text-amber-400" />
                                                    <span className="font-medium">{dm.member.firstName} {dm.member.lastName}</span>
                                                </div>
                                                {canManage && (
                                                    <DepartmentMemberActions
                                                        departmentMemberId={dm.id}
                                                        memberName={`${dm.member.firstName} ${dm.member.lastName}`}
                                                        currentRole={dm.role}
                                                    />
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Assistants */}
                            {assistants.length > 0 && (
                                <div>
                                    <h4 className="text-sm font-medium text-sky-400 mb-2">Assistant(s)</h4>
                                    <div className="space-y-2">
                                        {assistants.map((dm) => (
                                            <div key={dm.id} className="flex items-center justify-between p-2 rounded-lg bg-secondary/30">
                                                <div className="flex items-center gap-2">
                                                    <User className="h-4 w-4 text-sky-400" />
                                                    <span>{dm.member.firstName} {dm.member.lastName}</span>
                                                </div>
                                                {canManage && (
                                                    <DepartmentMemberActions
                                                        departmentMemberId={dm.id}
                                                        memberName={`${dm.member.firstName} ${dm.member.lastName}`}
                                                        currentRole={dm.role}
                                                    />
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Members */}
                            {members.length > 0 && (
                                <div>
                                    <h4 className="text-sm font-medium text-muted-foreground mb-2">Members ({members.length})</h4>
                                    <div className="space-y-2">
                                        {members.map((dm) => (
                                            <div key={dm.id} className="flex items-center justify-between p-2 rounded-lg bg-secondary/30">
                                                <span className="text-sm">{dm.member.firstName} {dm.member.lastName}</span>
                                                {canManage && (
                                                    <DepartmentMemberActions
                                                        departmentMemberId={dm.id}
                                                        memberName={`${dm.member.firstName} ${dm.member.lastName}`}
                                                        currentRole={dm.role}
                                                    />
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {selectedTerm.members.length === 0 && (
                                <p className="text-sm text-muted-foreground text-center py-4">
                                    No members assigned to this term yet.
                                </p>
                            )}

                            {canManage && (
                                <div className="pt-2">
                                    <AddMemberToTermDialog
                                        termId={selectedTerm.id}
                                        departmentName={department.name}
                                        termName={selectedTerm.name}
                                    />
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="text-center py-4">
                            <p className="text-sm text-muted-foreground mb-2">No terms created for this department.</p>
                            {canManage && (
                                <Button variant="outline" size="sm" onClick={() => setAddTermOpen(true)}>
                                    <Plus className="h-4 w-4 mr-2" />
                                    Create First Term
                                </Button>
                            )}
                        </div>
                    )}
                </CardContent>
            </Card>

            <EditDepartmentDialog
                department={department}
                open={editOpen}
                onOpenChange={setEditOpen}
            />
            <DeleteDepartmentDialog
                department={department}
                open={deleteOpen}
                onOpenChange={setDeleteOpen}
            />
            <AddTermDialog
                departmentId={department.id}
                departmentName={department.name}
                open={addTermOpen}
                onOpenChange={setAddTermOpen}
            />
            {selectedTerm && (
                <EditTermDialog
                    term={selectedTerm}
                    open={editTermOpen}
                    onOpenChange={setEditTermOpen}
                />
            )}
        </>
    );
}
