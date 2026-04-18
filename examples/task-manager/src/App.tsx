import React, { useReducer, useCallback, useEffect, useState } from 'react';
import { CheckCircle2, ListTodo } from 'lucide-react';
import { Task, TaskAction, TaskFilter } from './types/task';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useTaskStats } from './hooks/useTaskStats';
import { TaskForm } from './components/TaskForm';
import { TaskList } from './components/TaskList';
import { TaskFilter as FilterComponent } from './components/TaskFilter';
import { ThemeToggle } from './components/ThemeToggle';
import { generateId } from './utils/helpers';

function taskReducer(state: Task[], action: TaskAction): Task[] {
  switch (action.type) {
    case 'ADD':
      return [
        ...state,
        {
          id: generateId(),
          title: action.payload.title,
          priority: action.payload.priority,
          completed: false,
          createdAt: new Date().toISOString(),
        },
      ];

    case 'TOGGLE':
      return state.map((task) =>
        task.id === action.payload
          ? { ...task, completed: !task.completed }
          : task
      );

    case 'EDIT':
      return state.map((task) =>
        task.id === action.payload.id
          ? { ...task, title: action.payload.title }
          : task
      );

    case 'DELETE':
      return state.filter((task) => task.id !== action.payload);

    case 'CLEAR_COMPLETED':
      return state.filter((task) => !task.completed);

    default:
      return state;
  }
}

function App() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('tasks', []);
  const [filter, setFilter] = useState<TaskFilter>('all');
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return false;
    return document.documentElement.classList.contains('dark');
  });

  const [taskState, dispatch] = useReducer(taskReducer, tasks);

  // Sync reducer state with localStorage
  useEffect(() => {
    setTasks(taskState);
  }, [taskState, setTasks]);

  // Initialize dark mode
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const stats = useTaskStats(taskState);

  const handleAdd = useCallback((title: string, priority: Task['priority']) => {
    dispatch({ type: 'ADD', payload: { title, priority } });
  }, []);

  const handleToggle = useCallback((id: string) => {
    dispatch({ type: 'TOGGLE', payload: id });
  }, []);

  const handleEdit = useCallback((id: string, title: string) => {
    dispatch({ type: 'EDIT', payload: { id, title } });
  }, []);

  const handleDelete = useCallback((id: string) => {
    dispatch({ type: 'DELETE', payload: id });
  }, []);

  const handleClearCompleted = useCallback(() => {
    dispatch({ type: 'CLEAR_COMPLETED' });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <ListTodo className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Task Manager
            </h1>
          </div>
          <ThemeToggle isDark={isDark} onToggle={() => setIsDark(!isDark)} />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border dark:border-gray-700">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {stats.total}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">Total Tasks</div>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border dark:border-gray-700">
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {stats.active}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">Active</div>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border dark:border-gray-700">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">
              {stats.completed}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">Completed</div>
          </div>
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border dark:border-gray-700">
            <div className="text-2xl font-bold text-red-600 dark:text-red-400">
              {stats.highPriority}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">High Priority</div>
          </div>
        </div>

        {/* Add Task Form */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border dark:border-gray-700 mb-6">
          <TaskForm onAdd={handleAdd} />
        </div>

        {/* Filter */}
        <div className="mb-6">
          <FilterComponent
            currentFilter={filter}
            onFilterChange={setFilter}
            activeCount={stats.active}
            completedCount={stats.completed}
            onClearCompleted={handleClearCompleted}
          />
        </div>

        {/* Task List */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border dark:border-gray-700 p-6">
          <TaskList
            tasks={taskState}
            filter={filter}
            onToggle={handleToggle}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
          <p className="flex items-center justify-center gap-2">
            <CheckCircle2 size={16} />
            Built with React 18 + TypeScript + Tailwind CSS
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
