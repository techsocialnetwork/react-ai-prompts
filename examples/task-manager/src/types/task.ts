export type Priority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: Priority;
  createdAt: string; // ISO date string
}

export type TaskFilter = 'all' | 'active' | 'completed';

export type TaskAction =
  | { type: 'ADD'; payload: { title: string; priority: Priority } }
  | { type: 'TOGGLE'; payload: string }
  | { type: 'EDIT'; payload: { id: string; title: string } }
  | { type: 'DELETE'; payload: string }
  | { type: 'CLEAR_COMPLETED' };

export interface TaskStats {
  total: number;
  active: number;
  completed: number;
  highPriority: number;
}
