import { calculateTotalRevenue, calculateMonthlyRevenue, getRevenueByMonth, getJobStatusDistribution } from "@/lib/calculations";
import { Job } from "@/lib/types";

// Mock data
const mockJobs: Job[] = [
    {
        id: '1',
        title: 'Job 1',
        description: '',
        image: '',
        status: 'COMPLETED',
        salary: 1000,
        deadline: new Date().toISOString(),
        createdAt: '2023-10-15T12:00:00Z'
    },
    {
        id: '2',
        title: 'Job 2',
        description: '',
        image: '',
        status: 'PAID',
        salary: 2000,
        deadline: new Date().toISOString(),
        createdAt: '2023-10-20T12:00:00Z'
    },
    {
        id: '3',
        title: 'Job 3',
        description: '',
        image: '',
        status: 'IN_PROGRESS',
        salary: 500,
        deadline: new Date().toISOString(),
        createdAt: '2023-11-05T12:00:00Z'
    }
];

describe('Calculation Logic', () => {
    test('calculateTotalRevenue sums all salaries', () => {
        expect(calculateTotalRevenue(mockJobs)).toBe(3500);
    });

    test('calculateMonthlyRevenue filters by month', () => {
        const octRevenue = calculateMonthlyRevenue(mockJobs, new Date('2023-10-01T00:00:00Z'));
        expect(octRevenue).toBe(3000);

        const novRevenue = calculateMonthlyRevenue(mockJobs, new Date('2023-11-01T00:00:00Z'));
        expect(novRevenue).toBe(500);
    });

    test('getRevenueByMonth groups correctly', () => {
        const result = getRevenueByMonth(mockJobs);
        console.log(result);
        expect(result).toEqual(expect.arrayContaining([
            { name: 'Oct 2023', total: 3000 },
            { name: 'Nov 2023', total: 500 }
        ]));
    });

    test('getJobStatusDistribution counts statuses', () => {
        const result = getJobStatusDistribution(mockJobs);
        expect(result).toEqual(expect.arrayContaining([
            { name: 'COMPLETED', value: 1 },
            { name: 'PAID', value: 1 },
            { name: 'IN_PROGRESS', value: 1 }
        ]));
    });
});
