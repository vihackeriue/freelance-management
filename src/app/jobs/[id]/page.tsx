import { MOCK_JOBS } from "@/lib/store";
import { JobStatusToggle } from "@/components/jobs/JobStatusToggle";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatCurrency, formatDate } from "@/lib/utils";
import { ArrowLeft, Calendar, Clock, DollarSign } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

interface JobDetailsPageProps {
    params: Promise<{
        id: string;
    }>;
}

export function generateStaticParams() {
    return MOCK_JOBS.map((job) => ({
        id: job.id,
    }));
}

export default async function JobDetailsPage(props: JobDetailsPageProps) {
    const params = await props.params;
    const job = MOCK_JOBS.find((j) => j.id === params.id);

    if (!job) {
        notFound();
    }

    return (
        <div className="space-y-6">
            <Link href="/jobs">
                <Button variant="ghost" className="pl-0 gap-2 mb-4">
                    <ArrowLeft className="h-4 w-4" /> Back to Listings
                </Button>
            </Link>

            <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-6">
                    <div className="aspect-video w-full overflow-hidden rounded-lg border bg-muted">
                        <img
                            src={job.image}
                            alt={job.title}
                            className="h-full w-full object-cover"
                        />
                    </div>
                </div>

                <div className="space-y-6">
                    <div>
                        <h1 className="text-3xl font-bold">{job.title}</h1>
                        <div className="mt-2 flex items-center space-x-2 text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            <span>Created: {formatDate(job.createdAt)}</span>
                        </div>
                    </div>

                    <Separator />

                    <div className="grid grid-cols-2 gap-4">
                        <Card>
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground">
                                    Salary
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold flex items-center">
                                    <DollarSign className="h-5 w-5 mr-1 text-green-500" />
                                    {formatCurrency(job.salary)}
                                </div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground">
                                    Deadline
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold flex items-center">
                                    <Clock className="h-5 w-5 mr-1 text-orange-500" />
                                    {formatDate(job.deadline)}
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="space-y-2">
                        <h3 className="font-semibold leading-none tracking-tight">Status</h3>
                        <JobStatusToggle currentStatus={job.status} />
                    </div>

                    <div className="space-y-2">
                        <h3 className="font-semibold leading-none tracking-tight">Description</h3>
                        <p className="text-muted-foreground leading-relaxed">
                            {job.description}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
