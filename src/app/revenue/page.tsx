"use client" // Client component for Recharts

import { calculateMonthlyRevenue, getRevenueByMonth } from "@/lib/calculations";
import { MOCK_JOBS } from "@/lib/store";
import { RevenueChart } from "@/components/charts/RevenueChart";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { TrendingUp, TrendingDown } from "lucide-react";

export default function RevenuePage() {
    const currentMonthRevenue = calculateMonthlyRevenue(MOCK_JOBS);
    // Mocking previous month logic for comparison
    const previousMonthRevenue = calculateMonthlyRevenue(MOCK_JOBS, new Date(new Date().setMonth(new Date().getMonth() - 1)));
    const percentageChange = previousMonthRevenue !== 0
        ? ((currentMonthRevenue - previousMonthRevenue) / previousMonthRevenue) * 100
        : 100;

    const chartData = getRevenueByMonth(MOCK_JOBS);

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Revenue Statistics</h1>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                            Total Revenue (This Month)
                        </CardTitle>
                        <TrendingUp className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{formatCurrency(currentMonthRevenue)}</div>
                        <p className="text-xs text-muted-foreground pt-1">
                            {percentageChange >= 0 ? '+' : ''}{percentageChange.toFixed(1)}% from last month
                        </p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-1">
                <Card className="col-span-4">
                    <CardHeader>
                        <CardTitle>Monthly Revenue Overview</CardTitle>
                        <CardDescription>Comparison of revenue against previous months</CardDescription>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <RevenueChart data={chartData} />
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
