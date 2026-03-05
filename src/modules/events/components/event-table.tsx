"use client";

import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Search, Filter, ChevronDown } from "lucide-react";
import { format } from "date-fns";
import { Event } from "@prisma/client";
import { EventRowActions } from "./event-row-actions";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface EventTableProps {
    events: Event[];
}

const TYPE_OPTIONS = [
    { value: "ALL", label: "All Types" },
    { value: "SERVICE", label: "Service" },
    { value: "MEETING", label: "Meeting" },
    { value: "FELLOWSHIP", label: "Fellowship" },
    { value: "WORKSHOP", label: "Workshop" },
    { value: "EVANGELISM", label: "Evangelism" },
    { value: "OTHER", label: "Other" },
];

const STATUS_OPTIONS = [
    { value: "ALL", label: "All Statuses" },
    { value: "SCHEDULED", label: "Scheduled" },
    { value: "CANCELLED", label: "Cancelled" },
    { value: "COMPLETED", label: "Completed" },
];

export function EventTable({ events }: EventTableProps) {
    const [searchQuery, setSearchQuery] = useState("");
    const [typeFilter, setTypeFilter] = useState("ALL");
    const [statusFilter, setStatusFilter] = useState("ALL");

    const filteredEvents = useMemo(() => {
        return events.filter((event) => {
            const searchLower = searchQuery.toLowerCase();
            const matchesSearch =
                searchQuery === "" ||
                event.title.toLowerCase().includes(searchLower) ||
                (event.description?.toLowerCase().includes(searchLower) ?? false) ||
                (event.location?.toLowerCase().includes(searchLower) ?? false);

            const matchesType = typeFilter === "ALL" || event.eventType === typeFilter;
            const matchesStatus = statusFilter === "ALL" || event.status === statusFilter;

            return matchesSearch && matchesType && matchesStatus;
        });
    }, [events, searchQuery, typeFilter, statusFilter]);

    const getTypeBadgeClasses = (type: string) => {
        switch (type) {
            case "SERVICE":
                return "bg-sky-500/15 text-sky-400 ring-sky-500/30";
            case "MEETING":
                return "bg-violet-500/15 text-violet-400 ring-violet-500/30";
            case "FELLOWSHIP":
                return "bg-pink-500/15 text-pink-400 ring-pink-500/30";
            case "WORKSHOP":
                return "bg-amber-500/15 text-amber-400 ring-amber-500/30";
            case "EVANGELISM":
                return "bg-emerald-500/15 text-emerald-400 ring-emerald-500/30";
            default:
                return "bg-slate-500/15 text-slate-400 ring-slate-500/30";
        }
    };

    const getStatusBadgeClasses = (status: string) => {
        switch (status) {
            case "SCHEDULED":
                return "bg-emerald-500/15 text-emerald-400 ring-emerald-500/30";
            case "CANCELLED":
                return "bg-rose-500/15 text-rose-400 ring-rose-500/30";
            case "COMPLETED":
                return "bg-slate-500/15 text-slate-400 ring-slate-500/30";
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
                            {TYPE_OPTIONS.find((t) => t.value === typeFilter)?.label}
                            <ChevronDown className="ml-2 h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        {TYPE_OPTIONS.map((option) => (
                            <DropdownMenuItem
                                key={option.value}
                                onClick={() => setTypeFilter(option.value)}
                                className={typeFilter === option.value ? "bg-accent" : ""}
                            >
                                {option.label}
                            </DropdownMenuItem>
                        ))}
                    </DropdownMenuContent>
                </DropdownMenu>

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
                        placeholder="Search events..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            <div className="text-sm text-muted-foreground mb-2">
                Showing {filteredEvents.length} of {events.length} events
            </div>

            <div className="rounded-md border">
                <table className="w-full text-sm text-left">
                    <thead className="bg-secondary/50 text-muted-foreground">
                        <tr>
                            <th className="h-10 px-4 font-medium align-middle">Title</th>
                            <th className="h-10 px-4 font-medium align-middle">Type</th>
                            <th className="h-10 px-4 font-medium align-middle">Status</th>
                            <th className="h-10 px-4 font-medium align-middle">Date</th>
                            <th className="h-10 px-4 font-medium align-middle">Time</th>
                            <th className="h-10 px-4 font-medium align-middle">Location</th>
                            <th className="h-10 px-4 font-medium align-middle">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredEvents.length === 0 ? (
                            <tr>
                                <td colSpan={7} className="p-8 text-center text-muted-foreground">
                                    No events found matching your criteria.
                                </td>
                            </tr>
                        ) : (
                            filteredEvents.map((event) => (
                                <tr
                                    key={event.id}
                                    className="border-b transition-colors hover:bg-muted/50"
                                >
                                    <td className="p-4 align-middle font-medium">
                                        {event.title}
                                    </td>
                                    <td className="p-4 align-middle">
                                        <span
                                            className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${getTypeBadgeClasses(event.eventType)}`}
                                        >
                                            {event.eventType}
                                        </span>
                                    </td>
                                    <td className="p-4 align-middle">
                                        <span
                                            className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${getStatusBadgeClasses(event.status)}`}
                                        >
                                            {event.status}
                                        </span>
                                    </td>
                                    <td className="p-4 align-middle text-muted-foreground">
                                        {format(event.eventDate, "MMM d, yyyy")}
                                    </td>
                                    <td className="p-4 align-middle text-muted-foreground">
                                        {event.startTime}
                                        {event.endTime && ` - ${event.endTime}`}
                                    </td>
                                    <td className="p-4 align-middle text-muted-foreground">
                                        {event.location || "-"}
                                    </td>
                                    <td className="p-4 align-middle">
                                        <EventRowActions event={event} />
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
