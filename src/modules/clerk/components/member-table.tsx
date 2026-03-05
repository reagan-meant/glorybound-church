"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Search, Filter, ChevronDown } from "lucide-react";
import { format } from "date-fns";
import { Member } from "@prisma/client";
import { MemberRowActions } from "./member-row-actions";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface MemberTableProps {
    members: Member[];
}

const STATUS_OPTIONS = [
    { value: "ALL", label: "All Statuses" },
    { value: "ACTIVE", label: "Active" },
    { value: "INACTIVE", label: "Inactive" },
    { value: "TRANSFERRED_OUT", label: "Transferred Out" },
    { value: "TRANSFERRED_IN", label: "Transferred In" },
    { value: "DECEASED", label: "Deceased" },
    { value: "MISSING", label: "Missing" },
];

export function MemberTable({ members }: MemberTableProps) {
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");

    const filteredMembers = useMemo(() => {
        return members.filter((member) => {
            const searchLower = searchQuery.toLowerCase();
            const matchesSearch =
                searchQuery === "" ||
                member.firstName.toLowerCase().includes(searchLower) ||
                member.lastName.toLowerCase().includes(searchLower) ||
                (member.email?.toLowerCase().includes(searchLower) ?? false) ||
                (member.phone?.includes(searchQuery) ?? false);

            const matchesStatus =
                statusFilter === "ALL" || member.status === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [members, searchQuery, statusFilter]);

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

    return (
        <>
            <div className="flex gap-2 mb-4">
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm">
                            <Filter className="mr-2 h-4 w-4" />
                            {STATUS_OPTIONS.find((s) => s.value === statusFilter)?.label}
                            <ChevronDown className="ml-2 h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        {STATUS_OPTIONS.map((option) => (
                            <DropdownMenuItem
                                key={option.value}
                                onClick={() => setStatusFilter(option.value)}
                                className={statusFilter === option.value ? "bg-accent" : ""}
                            >
                                {option.label}
                            </DropdownMenuItem>
                        ))}
                    </DropdownMenuContent>
                </DropdownMenu>

                <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <input
                        className="h-9 w-[200px] rounded-md border border-input bg-transparent pl-9 pr-3 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        placeholder="Search members..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            <div className="text-sm text-muted-foreground mb-2">
                Showing {filteredMembers.length} of {members.length} members
            </div>

            <div className="rounded-md border">
                <table className="w-full text-sm text-left">
                    <thead className="bg-secondary/50 text-muted-foreground">
                        <tr>
                            <th className="h-10 px-4 font-medium align-middle">Name</th>
                            <th className="h-10 px-4 font-medium align-middle">Status</th>
                            <th className="h-10 px-4 font-medium align-middle">Marital Status</th>
                            <th className="h-10 px-4 font-medium align-middle">Phone</th>
                            <th className="h-10 px-4 font-medium align-middle">Joined Date</th>
                            <th className="h-10 px-4 font-medium align-middle">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredMembers.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="p-8 text-center text-muted-foreground">
                                    No members found matching your criteria.
                                </td>
                            </tr>
                        ) : (
                            filteredMembers.map((member) => (
                                <tr
                                    key={member.id}
                                    className="border-b transition-colors hover:bg-muted/50"
                                >
                                    <td className="p-4 align-middle font-medium">
                                        <Link
                                            href={`/clerk/${member.id}`}
                                            className="hover:text-sky-400 transition-colors"
                                        >
                                            {member.firstName} {member.lastName}
                                        </Link>
                                    </td>
                                    <td className="p-4 align-middle">
                                        <span
                                            className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${getStatusBadgeClasses(member.status)}`}
                                        >
                                            {member.status.replace("_", " ")}
                                        </span>
                                    </td>
                                    <td className="p-4 align-middle">
                                        <span
                                            className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${getMaritalStatusBadgeClasses(member.maritalStatus)}`}
                                        >
                                            {member.maritalStatus}
                                        </span>
                                    </td>
                                    <td className="p-4 align-middle text-muted-foreground">
                                        {member.phone || "-"}
                                    </td>
                                    <td className="p-4 align-middle text-muted-foreground">
                                        {format(member.joinedDate, "yyyy-MM-dd")}
                                    </td>
                                    <td className="p-4 align-middle">
                                        <MemberRowActions member={member} />
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </>
    );
}
