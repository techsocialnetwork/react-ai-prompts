# Task Manager - AI Prompt

This React 18 task manager was built using the following prompt:

---

## The Prompt

```markdown
## Role
You are a senior React developer specializing in:
- React 18 with hooks
- TypeScript with strict types
- State management patterns
- Performance optimization

## Task
Create a complete task manager application.

## Features
1. Add new tasks with title and priority
2. Mark tasks as complete/incomplete
3. Edit task title inline
4. Delete tasks
5. Filter: All / Active / Completed
6. Sort by priority and date
7. Persist to localStorage
8. Dark mode toggle

## Tech Stack
- React 18 with Vite
- TypeScript (strict mode)
- Tailwind CSS
- Lucide React icons
- date-fns for dates

## File Structure
src/
├── components/
│   ├── TaskList.tsx
│   ├── TaskItem.tsx
│   ├── TaskForm.tsx
│   ├── TaskFilter.tsx
│   └── ThemeToggle.tsx
├── hooks/
│   ├── useLocalStorage.ts
│   └── useTaskStats.ts
├── types/
│   └── task.ts
├── utils/
│   └── helpers.ts
├── App.tsx
├── main.tsx
└── index.css

## State Management
- useState for local UI state
- useReducer for task operations
- Context for theme (dark/light)
- localStorage for persistence

## Component Details

### TaskList
- Renders filtered/sorted tasks
- Empty state when no tasks
- Stats display

### TaskItem
- Checkbox for completion
- Inline edit on double-click
- Delete button
- Priority badge
- Date display

### TaskForm
- Input for task title
- Priority selector (low/medium/high)
- Add button
- Form validation

### TaskFilter
- All/Active/Completed buttons
- Active count display
- Clear completed button

## TypeScript Types

```typescript
interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  createdAt: Date;
}

type TaskAction =
  | { type: 'ADD'; payload: Omit<Task, 'id' | 'createdAt'> }
  | { type: 'TOGGLE'; payload: string }
  | { type: 'EDIT'; payload: { id: string; title: string } }
  | { type: 'DELETE'; payload: string }
  | { type: 'CLEAR_COMPLETED' };
```

## Styling
- Tailwind CSS
- Responsive design
- Dark mode with CSS variables
- Smooth transitions
- Focus visible states

## Performance
- React.memo for TaskItem
- useMemo for filtered tasks
- useCallback for event handlers
- Lazy load components if needed

## Accessibility
- Semantic HTML
- ARIA labels
- Keyboard navigation
- Focus management
- Screen reader support

## Output
Complete Vite + React project with all files.
Include package.json with dependencies.
```

---

## What the AI Generated

This directory contains a complete working task manager:
- `src/components/` - React components
- `src/hooks/` - Custom hooks
- `src/types/` - TypeScript types
- `src/utils/` - Helper functions
- Standard Vite project files

## Key Patterns Demonstrated

### 1. useReducer for Complex State
```typescript
function taskReducer(state: Task[], action: TaskAction): Task[] {
  switch (action.type) {
    case 'ADD':
      return [...state, { ...action.payload, id: generateId(), createdAt: new Date() }];
    case 'TOGGLE':
      return state.map(task =>
        task.id === action.payload ? { ...task, completed: !task.completed } : task
      );
    // ...
  }
}
```

### 2. Custom Hook with localStorage
```typescript
function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : initialValue;
  });
  
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  
  return [value, setValue] as const;
}
```

### 3. Compound Filter Pattern
```typescript
const filteredTasks = useMemo(() => {
  return tasks
    .filter(task => {
      if (filter === 'active') return !task.completed;
      if (filter === 'completed') return task.completed;
      return true;
    })
    .sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);
}, [tasks, filter]);
```

## Running the App

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Modifications Made

The AI-generated code required minimal tweaks:
- Adjusted some Tailwind classes
- Added error boundary
- Fixed date-fns import

Overall quality: **Excellent** - production-ready with minimal edits.

---

## Meta

- **Model Used:** Claude 3.5 Sonnet
- **Success Rate:** 90%
- **Time Saved:** ~3-4 hours vs writing from scratch
- **Best For:** CRUD apps, dashboards, productivity tools
