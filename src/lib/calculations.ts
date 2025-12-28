import { Job } from "./types";

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function calculateTotalRevenue(jobs: Job[]): number {
    return jobs.reduce((total, job) => total + job.salary, 0);
}

export function calculateMonthlyRevenue(jobs: Job[], date: Date = new Date()): number {
    const targetMonth = date.getUTCMonth();
    const targetYear = date.getUTCFullYear();

    return jobs.reduce((total, job) => {
        const jobDate = new Date(job.createdAt);
        if (jobDate.getUTCMonth() === targetMonth && jobDate.getUTCFullYear() === targetYear) {
            return total + job.salary;
        }
        return total;
    }, 0);
}

export function getRevenueByMonth(jobs: Job[]) {
    const revenueMap = new Map<string, number>();

    jobs.forEach(job => {
        const date = new Date(job.createdAt);
        const month = MONTHS[date.getUTCMonth()];
        const year = date.getUTCFullYear();
        const key = `${month} ${year}`;

        const current = revenueMap.get(key) || 0;
        revenueMap.set(key, current + job.salary);
    });

    return Array.from(revenueMap.entries()).map(([name, total]) => ({
        name,
        total
    })).reverse();
}

export function getJobStatusDistribution(jobs: Job[]) {
    const distribution = new Map<string, number>();

    jobs.forEach(job => {
        const count = distribution.get(job.status) || 0;
        distribution.set(job.status, count + 1);
    });

    return Array.from(distribution.entries()).map(([status, count]) => ({
        name: status.replace('_', ' '),
        value: count
    }));
}
