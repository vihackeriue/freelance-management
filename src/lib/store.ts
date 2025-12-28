import { Job } from './types';

const today = new Date();
const addDays = (date: Date, days: number) => {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result.toISOString();
};

export const MOCK_JOBS: Job[] = [
    {
        id: '1',
        image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
        title: 'E-commerce Redesign',
        description: 'Complete overhaul of the product page and checkout flow for a major retail client.',
        salary: 5000,
        deadline: addDays(today, 14),
        status: 'IN_PROGRESS',
        createdAt: addDays(today, -5),
    },
    {
        id: '2',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
        title: 'Financial Dashboard',
        description: 'Implement a React-based dashboard for visualizing stock market trends.',
        salary: 8500,
        deadline: addDays(today, 30),
        status: 'NOT_STARTED',
        createdAt: addDays(today, -2),
    },
    {
        id: '3',
        image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
        title: 'Portfolio Website',
        description: 'Minimalist portfolio for a photographer with gallery integration.',
        salary: 2000,
        deadline: addDays(today, -5),
        status: 'OVERDUE',
        createdAt: addDays(today, -20),
    },
    {
        id: '4',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
        title: 'Mobile App API',
        description: 'REST API development for a fitness tracking application.',
        salary: 4000,
        deadline: addDays(today, 10),
        status: 'COMPLETED',
        createdAt: addDays(today, -15),
    },
    {
        id: '5',
        image: 'https://images.unsplash.com/photo-1555421689-491722925294?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
        title: 'Blog Migration',
        description: 'Migrate wordpress blog to Next.js with Markdown support.',
        salary: 1500,
        deadline: addDays(today, 3),
        status: 'PAID',
        createdAt: addDays(today, -25),
    },
    {
        id: '6',
        image: 'https://images.unsplash.com/photo-1555421689-491722925294?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
        title: 'Legacy Code Refactor',
        description: 'Refactor angular codebase to React.',
        salary: 6000,
        deadline: addDays(today, 45),
        status: 'COMPLAINTS',
        createdAt: addDays(today, -60),
    },
];
