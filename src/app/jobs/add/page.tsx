import { JobForm } from "@/components/forms/JobForm";
import { Separator } from "@/components/ui/separator";

export default function AddJobPage() {
    return (
        <div className="space-y-6 max-w-2xl mx-auto">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Add New Job</h1>
                <p className="text-muted-foreground">
                    Create a new freelance job entry.
                </p>
            </div>
            <Separator />
            <JobForm />
        </div>
    );
}
