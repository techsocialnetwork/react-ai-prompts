import { useMemo } from 'react';
import { Task, TaskStats } from '../types/task';

/**
 * Calculate task statistics
 * @param tasks - Array of tasks
 * @returns TaskStats object with computed values
 */
export function useTaskStats(tasks: Task[]): TaskStats {
  return useMemo(() => {
    return tasks.reduce(
      (stats, task) => ({
        total: stats.total + 1,
        active: stats.active + (task.completed ? 0 : 1),
        completed: stats.completed + (task.completed ? 1 : 0),
        highPriority: stats.highPriority + (task.priority === 'high' && !task.completed ? 1 : 0),
      }),
      { total: 0, active: 0, completed: 0, highPriority: 0 }
    );
  }, [tasks]);
}
