import { JobList } from "@/components/jobs/JobList";
import { MOCK_JOBS } from "@/lib/store";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Plus } from "lucide-react";

export default function JobsPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">My Job Listings</h1>
                <Button asChild>
                    <Link href="/jobs/add">
                        <Plus className="mr-2 h-4 w-4" /> Add Job
                    </Link>
                </Button>
            </div>
            <JobList jobs={MOCK_JOBS} />
        </div>
    );
}
