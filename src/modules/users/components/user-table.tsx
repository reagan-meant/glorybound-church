"use client";

import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Search, Filter, ChevronDown } from "lucide-react";
import { format } from "date-fns";
import { UserRowActions } from "./user-row-actions";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface UserData {
    id: string;
    name: string;
    email: string;
    role: string;
    createdAt: Date;
}

interface UserTableProps {
    users: UserData[];
    currentUserId: string;
}

const ROLE_OPTIONS = [
    { value: "ALL", label: "All Roles" },
    { value: "ADMIN", label: "Admin" },
    { value: "CLERK", label: "Clerk" },
    { value: "MEMBER", label: "Member" },
];

export function UserTable({ users, currentUserId }: UserTableProps) {
    const [searchQuery, setSearchQuery] = useState("");
    const [roleFilter, setRoleFilter] = useState("ALL");

    const filteredUsers = useMemo(() => {
        return users.filter((user) => {
            const searchLower = searchQuery.toLowerCase();
            const matchesSearch =
                searchQuery === "" ||
                user.name.toLowerCase().includes(searchLower) ||
                user.email.toLowerCase().includes(searchLower);

            const matchesRole = roleFilter === "ALL" || user.role === roleFilter;

            return matchesSearch && matchesRole;
        });
    }, [users, searchQuery, roleFilter]);

    const getRoleBadgeClasses = (role: string) => {
        switch (role) {
            case "ADMIN":
                return "bg-rose-500/15 text-rose-400 ring-rose-500/30";
            case "CLERK":
                return "bg-sky-500/15 text-sky-400 ring-sky-500/30";
            case "MEMBER":
                return "bg-emerald-500/15 text-emerald-400 ring-emerald-500/30";
            default:
                return "bg-slate-500/15 text-slate-400 ring-slate-500/30";
        }
    };

    return (
        <>
            <div className="flex gap-2 mb-4 flex-wrap">
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm">
                            <Filter className="mr-2 h-4 w-4" />
                            {ROLE_OPTIONS.find((r) => r.value === roleFilter)?.label}
                            <ChevronDown className="ml-2 h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        {ROLE_OPTIONS.map((option) => (
                            <DropdownMenuItem
                                key={option.value}
                                onClick={() => setRoleFilter(option.value)}
                                className={roleFilter === option.value ? "bg-accent" : ""}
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
                        placeholder="Search users..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            <div className="text-sm text-muted-foreground mb-2">
                Showing {filteredUsers.length} of {users.length} users
            </div>

            <div className="rounded-md border">
                <table className="w-full text-sm text-left">
                    <thead className="bg-secondary/50 text-muted-foreground">
                        <tr>
                            <th className="h-10 px-4 font-medium align-middle">Name</th>
                            <th className="h-10 px-4 font-medium align-middle">Email</th>
                            <th className="h-10 px-4 font-medium align-middle">Role</th>
                            <th className="h-10 px-4 font-medium align-middle">Created</th>
                            <th className="h-10 px-4 font-medium align-middle">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredUsers.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="p-8 text-center text-muted-foreground">
                                    No users found matching your criteria.
                                </td>
                            </tr>
                        ) : (
                            filteredUsers.map((user) => (
                                <tr
                                    key={user.id}
                                    className="border-b transition-colors hover:bg-muted/50"
                                >
                                    <td className="p-4 align-middle font-medium">
                                        {user.name}
                                        {user.id === currentUserId && (
                                            <span className="ml-2 text-xs text-muted-foreground">(you)</span>
                                        )}
                                    </td>
                                    <td className="p-4 align-middle text-muted-foreground">
                                        {user.email}
                                    </td>
                                    <td className="p-4 align-middle">
                                        <span
                                            className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${getRoleBadgeClasses(user.role)}`}
                                        >
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="p-4 align-middle text-muted-foreground">
                                        {format(user.createdAt, "MMM d, yyyy")}
                                    </td>
                                    <td className="p-4 align-middle">
                                        <UserRowActions user={user} currentUserId={currentUserId} />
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
