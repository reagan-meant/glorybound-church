"use client";

import { Event } from "@prisma/client";
import { format } from "date-fns";
import { Calendar, Clock, MapPin } from "lucide-react";

interface UpcomingEventsCardProps {
    events: Event[];
}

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

export function UpcomingEventsCard({ events }: UpcomingEventsCardProps) {
    if (events.length === 0) {
        return (
            <div className="text-center py-8 text-muted-foreground">
                <Calendar className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>No upcoming events in the next 7 days</p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {events.slice(0, 5).map((event) => (
                <div
                    key={event.id}
                    className="flex items-start gap-4 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
                >
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-sky-500 to-cyan-500 flex flex-col items-center justify-center text-white">
                        <span className="text-xs font-medium">
                            {format(event.eventDate, "MMM")}
                        </span>
                        <span className="text-lg font-bold leading-none">
                            {format(event.eventDate, "d")}
                        </span>
                    </div>
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-medium truncate">{event.title}</h4>
                            <span
                                className={`inline-flex items-center rounded-md px-1.5 py-0.5 text-xs font-medium ring-1 ring-inset ${getTypeBadgeClasses(event.eventType)}`}
                            >
                                {event.eventType}
                            </span>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {event.startTime}
                                {event.endTime && ` - ${event.endTime}`}
                            </span>
                            {event.location && (
                                <span className="flex items-center gap-1 truncate">
                                    <MapPin className="h-3 w-3" />
                                    {event.location}
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
