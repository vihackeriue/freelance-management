import Link from "next/link";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Job } from "@/lib/types";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, DollarSign } from "lucide-react";

interface JobCardProps {
    job: Job;
}

const statusColors: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
    NOT_STARTED: "secondary",
    IN_PROGRESS: "default",
    COMPLETED: "default", // or a success color if customized
    PAID: "outline",
    COMPLAINTS: "destructive",
    OVERDUE: "destructive",
};

export function JobCard({ job }: JobCardProps) {
    return (
        <Link href={`/jobs/${job.id}`}>
            <Card className="h-full transition-all hover:bg-muted/50 hover:shadow-md cursor-pointer group">
                <div className="aspect-video w-full overflow-hidden rounded-t-lg">
                    <img
                        src={job.image}
                        alt={job.title}
                        className="h-full w-full object-cover transition-transform group-hover:scale-105"
                    />
                </div>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <Badge variant={statusColors[job.status]}>{job.status.replace('_', ' ')}</Badge>
                        <span className="text-sm text-muted-foreground flex items-center">
                            <Clock className="mr-1 h-3 w-3" />
                            {formatDate(job.deadline)}
                        </span>
                    </div>
                    <CardTitle className="line-clamp-1">{job.title}</CardTitle>
                    <CardDescription className="line-clamp-2">{job.description}</CardDescription>
                </CardHeader>
                <CardContent>
                    {/* Additional content if needed */}
                </CardContent>
                <CardFooter className="flex items-center text-lg font-bold">
                    <DollarSign className="mr-1 h-4 w-4 text-green-500" />
                    {formatCurrency(job.salary)}
                </CardFooter>
            </Card>
        </Link>
    );
}
