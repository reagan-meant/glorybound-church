"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Member } from "@prisma/client";
import { format } from "date-fns";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Pencil, Trash2, User, Mail, Phone, MapPin, Calendar, Heart } from "lucide-react";
import { EditMemberDialog } from "./edit-member-dialog";
import { DeleteMemberDialog } from "./delete-member-dialog";

interface MemberDetailCardProps {
    member: Member;
}

const getStatusBadgeClasses = (status: string) => {
    switch (status) {
        case "ACTIVE":
            return "bg-emerald-500/15 text-emerald-400 ring-emerald-500/30";
        case "TRANSFERRED_OUT":
        case "TRANSFERRED_IN":
            return "bg-amber-500/15 text-amber-400 ring-amber-500/30";
        case "DECEASED":
            return "bg-rose-500/15 text-rose-400 ring-rose-500/30";
        default:
            return "bg-slate-500/15 text-slate-400 ring-slate-500/30";
    }
};

const getMaritalStatusBadgeClasses = (status: string) => {
    switch (status) {
        case "MARRIED":
            return "bg-pink-500/15 text-pink-400 ring-pink-500/30";
        case "SINGLE":
            return "bg-sky-500/15 text-sky-400 ring-sky-500/30";
        case "WIDOWED":
            return "bg-violet-500/15 text-violet-400 ring-violet-500/30";
        case "DIVORCED":
            return "bg-orange-500/15 text-orange-400 ring-orange-500/30";
        default:
            return "bg-slate-500/15 text-slate-400 ring-slate-500/30";
    }
};

export function MemberDetailCard({ member }: MemberDetailCardProps) {
    const router = useRouter();
    const [editOpen, setEditOpen] = useState(false);
    const [deleteOpen, setDeleteOpen] = useState(false);

    return (
        <>
            <div className="mb-6">
                <Button
                    variant="ghost"
                    onClick={() => router.push("/clerk")}
                    className="text-muted-foreground hover:text-foreground"
                >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Members
                </Button>
            </div>

            <Card>
                <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                        <div className="flex items-center gap-4">
                            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-cyan-500">
                                <User className="h-8 w-8 text-white" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold">
                                    {member.firstName} {member.lastName}
                                </h1>
                                <div className="flex gap-2 mt-2">
                                    <span
                                        className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${getStatusBadgeClasses(member.status)}`}
                                    >
                                        {member.status.replace("_", " ")}
                                    </span>
                                    <span
                                        className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${getMaritalStatusBadgeClasses(member.maritalStatus)}`}
                                    >
                                        {member.maritalStatus}
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <Button variant="outline" size="sm" onClick={() => setEditOpen(true)}>
                                <Pencil className="mr-2 h-4 w-4" />
                                Edit
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                className="text-destructive hover:text-destructive"
                                onClick={() => setDeleteOpen(true)}
                            >
                                <Trash2 className="mr-2 h-4 w-4" />
                                Delete
                            </Button>
                        </div>
                    </div>
                </CardHeader>

                <CardContent>
                    <div className="grid gap-8 md:grid-cols-2">
                        <div>
                            <h3 className="text-lg font-semibold mb-4 text-sky-400">Contact Information</h3>
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <Mail className="h-5 w-5 text-muted-foreground" />
                                    <div>
                                        <p className="text-sm text-muted-foreground">Email</p>
                                        <p className="font-medium">
                                            {member.email || <span className="text-muted-foreground">Not provided</span>}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Phone className="h-5 w-5 text-muted-foreground" />
                                    <div>
                                        <p className="text-sm text-muted-foreground">Phone</p>
                                        <p className="font-medium">
                                            {member.phone || <span className="text-muted-foreground">Not provided</span>}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <MapPin className="h-5 w-5 text-muted-foreground" />
                                    <div>
                                        <p className="text-sm text-muted-foreground">Address</p>
                                        <p className="font-medium">
                                            {member.address || <span className="text-muted-foreground">Not provided</span>}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold mb-4 text-cyan-400">Church Information</h3>
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <Calendar className="h-5 w-5 text-muted-foreground" />
                                    <div>
                                        <p className="text-sm text-muted-foreground">Joined Date</p>
                                        <p className="font-medium">{format(member.joinedDate, "MMMM d, yyyy")}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Calendar className="h-5 w-5 text-muted-foreground" />
                                    <div>
                                        <p className="text-sm text-muted-foreground">Baptism Date</p>
                                        <p className="font-medium">
                                            {member.baptismDate ? (
                                                format(member.baptismDate, "MMMM d, yyyy")
                                            ) : (
                                                <span className="text-muted-foreground">Not recorded</span>
                                            )}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Heart className="h-5 w-5 text-muted-foreground" />
                                    <div>
                                        <p className="text-sm text-muted-foreground">Profession of Faith</p>
                                        <p className="font-medium">
                                            {member.professionOfFaith ? "Yes" : "No"}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 pt-6 border-t">
                        <p className="text-sm text-muted-foreground">
                            Member since {format(member.createdAt, "MMMM d, yyyy")} · Last updated {format(member.updatedAt, "MMMM d, yyyy")}
                        </p>
                    </div>
                </CardContent>
            </Card>

            <EditMemberDialog member={member} open={editOpen} onOpenChange={setEditOpen} />
            <DeleteMemberDialog
                member={member}
                open={deleteOpen}
                onOpenChange={setDeleteOpen}
                onDeleted={() => router.push("/clerk")}
            />
        </>
    );
}
