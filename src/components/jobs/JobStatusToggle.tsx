"use client"

import { Job, JobStatus } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface JobStatusToggleProps {
    currentStatus: JobStatus;
    onStatusChange?: (status: JobStatus) => void;
}

const statuses: JobStatus[] = [
    'NOT_STARTED',
    'IN_PROGRESS',
    'COMPLETED',
    'PAID',
    'COMPLAINTS',
    'OVERDUE'
];

export function JobStatusToggle({ currentStatus: initialStatus, onStatusChange }: JobStatusToggleProps) {
    const [status, setStatus] = useState<JobStatus>(initialStatus);

    const handleStatusChange = (newStatus: JobStatus) => {
        setStatus(newStatus);
        if (onStatusChange) {
            onStatusChange(newStatus);
        }
    };

    return (
        <div className="flex flex-wrap gap-2">
            {statuses.map((s) => (
                <Button
                    key={s}
                    variant={status === s ? "default" : "outline"}
                    onClick={() => handleStatusChange(s)}
                    className={cn(
                        "capitalize",
                        status === s && s === 'COMPLAINTS' && "bg-destructive hover:bg-destructive/90",
                        status === s && s === 'OVERDUE' && "bg-destructive hover:bg-destructive/90",
                        status === s && s === 'PAID' && "bg-green-600 hover:bg-green-700", // Paid custom color if needed
                        // Status specific styling can be refined here
                    )}
                >
                    {s.replace('_', ' ').toLowerCase()}
                </Button>
            ))}
        </div>
    );
}
