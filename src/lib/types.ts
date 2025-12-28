export type JobStatus = 
  | 'NOT_STARTED'
  | 'IN_PROGRESS'
  | 'COMPLETED'
  | 'PAID'
  | 'COMPLAINTS'
  | 'OVERDUE';

export interface Job {
  id: string;
  image: string;
  title: string;
  description: string;
  salary: number;
  deadline: string; // ISO date string
  status: JobStatus;
  createdAt: string;
}
