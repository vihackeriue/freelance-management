"use client"

import { getJobStatusDistribution } from "@/lib/calculations";
import { MOCK_JOBS } from "@/lib/store";
import { JobStatsChart } from "@/components/charts/JobStatsChart";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Activity } from "lucide-react";

export default function JobStatsPage() {
    const jobDistribution = getJobStatusDistribution(MOCK_JOBS);
    const totalJobsThisMonth = MOCK_JOBS.filter(job => {
        const jobDate = new Date(job.createdAt);
        const now = new Date();
        return jobDate.getMonth() === now.getMonth() && jobDate.getFullYear() === now.getFullYear();
    }).length;

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Market Statistics</h1>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                            New Jobs (This Month)
                        </CardTitle>
                        <Activity className="h-4 w-4 text-blue-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{totalJobsThisMonth}</div>
                        <p className="text-xs text-muted-foreground pt-1">
                            Active projects in pipeline
                        </p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-1">
                <Card>
                    <CardHeader>
                        <CardTitle>Job Status Distribution</CardTitle>
                        <CardDescription>Breakdown of current freelance projects by status</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <JobStatsChart data={jobDistribution} />
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
