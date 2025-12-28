"use client"

import { useState, useMemo } from "react";
import { Job, JobStatus } from "@/lib/types";
import { JobCard } from "./JobCard";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";

interface JobListProps {
    jobs: Job[];
}

export function JobList({ jobs }: JobListProps) {
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState<string>("ALL");
    const [deadlineDays, setDeadlineDays] = useState<number[] | undefined>(undefined);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 6;

    // Filter Logic
    const filteredJobs = useMemo(() => {
        return jobs.filter((job) => {
            const matchesSearch = job.title.toLowerCase().includes(search.toLowerCase()) ||
                job.description.toLowerCase().includes(search.toLowerCase());
            const matchesStatus = statusFilter === "ALL" || job.status === statusFilter;

            let matchesDeadline = true;
            if (deadlineDays) {
                const daysUntilDeadline = Math.ceil((new Date(job.deadline).getTime() - new Date().getTime()) / (1000 * 3600 * 24));
                matchesDeadline = daysUntilDeadline <= deadlineDays[0];
            }

            return matchesSearch && matchesStatus && matchesDeadline;
        });
    }, [jobs, search, statusFilter, deadlineDays]);

    // Pagination Logic
    const totalPages = Math.ceil(filteredJobs.length / itemsPerPage);
    const paginatedJobs = filteredJobs.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    // Revenue Calculation (Real-time update)
    const expectedProfit = useMemo(() => {
        return filteredJobs.reduce((sum, job) => sum + job.salary, 0);
    }, [filteredJobs]);

    return (
        <div className="space-y-6">
            {/* Filters Section */}
            <div className="grid gap-4 rounded-lg border p-4 shadow-sm md:grid-cols-4">
                <div className="md:col-span-2">
                    <Label htmlFor="search">Search</Label>
                    <Input
                        id="search"
                        placeholder="Search jobs..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <div>
                    <Label htmlFor="status">Status</Label>
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                        <SelectTrigger id="status">
                            <SelectValue placeholder="Filter by status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="ALL">All Statuses</SelectItem>
                            <SelectItem value="NOT_STARTED">Not Started</SelectItem>
                            <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
                            <SelectItem value="COMPLETED">Completed</SelectItem>
                            <SelectItem value="PAID">Paid</SelectItem>
                            <SelectItem value="COMPLAINTS">Complaints</SelectItem>
                            <SelectItem value="OVERDUE">Overdue</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div>
                    <div className="flex justify-between">
                        <Label>Deadline (within {deadlineDays ? deadlineDays[0] : 'Any'} days)</Label>
                    </div>
                    <Slider
                        defaultValue={[365]}
                        max={365}
                        step={1}
                        className="mt-2"
                        onValueChange={(val) => setDeadlineDays(val)}
                    />
                </div>
            </div>

            {/* Stats Summary */}
            <div className="flex items-center justify-between rounded-md bg-muted/50 p-4">
                <div className="text-sm font-medium text-muted-foreground">Showing {filteredJobs.length} jobs</div>
                <div className="text-lg font-bold text-primary">
                    Expected Profit: {formatCurrency(expectedProfit)}
                </div>
            </div>

            {/* Job Grid */}
            {paginatedJobs.length > 0 ? (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {paginatedJobs.map((job) => (
                        <JobCard key={job.id} job={job} />
                    ))}
                </div>
            ) : (
                <div className="py-12 text-center text-muted-foreground">
                    No jobs found matching your filters.
                </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex justify-center space-x-2">
                    <Button
                        variant="outline"
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage(p => p - 1)}
                    >
                        Previous
                    </Button>
                    <div className="flex items-center text-sm font-medium">
                        Page {currentPage} of {totalPages}
                    </div>
                    <Button
                        variant="outline"
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage(p => p + 1)}
                    >
                        Next
                    </Button>
                </div>
            )}
        </div>
    );
}
