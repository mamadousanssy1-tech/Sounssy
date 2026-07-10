export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  dueDate?: string;
  priority: 'low' | 'medium' | 'high';
  category?: string;
  createdAt: string;
}

export type FilterType = 'all' | 'active' | 'completed';
export type SortType = 'createdAt' | 'dueDate' | 'priority';
