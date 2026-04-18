# React Prompt Template

Use this as the foundation for any React 18+ prompt.

---

## Role

```
You are a senior React developer specializing in:
- React 18 with concurrent features
- TypeScript with strict mode
- [Hooks / Redux / Zustand] for state management
- [Tailwind CSS / CSS Modules / Styled Components]
- Performance optimization

Your code follows:
- Functional components with hooks
- Strict TypeScript throughout
- React best practices (rules of hooks, keys, etc.)
- Accessibility standards
- Testing with React Testing Library
```

---

## Task

```
[Clear, specific description]

Examples:
- Create a [component] that [does X]
- Build a custom hook for [use case]
- Implement [pattern] for [scenario]
```

---

## React Version & Environment

```markdown
### Version
- React: 18+
- Strict Mode: Enabled
- Rendering: [Client-side / SSR]

### Build Tool
- [Vite / Create React App / Next.js]
- TypeScript: Strict mode

### Styling
- [Tailwind CSS / CSS Modules / Styled Components]
- Dark mode: [Yes / No]
```

---

## Component/Hook Interface

```typescript
// Props interface
interface [ComponentName]Props {
  [prop]: [type];
  [callback]?: ([param]: [type]) => void;
}

// Or hook interface
interface Use[HookName]Options {
  [option]: [type];
}

interface Use[HookName]Result {
  [returnValue]: [type];
}

function use[HookName](options: Use[HookName]Options): Use[HookName]Result;
```

---

## Requirements

### Functional Requirements
- [ ] Feature 1: [Description]
- [ ] Feature 2: [Description]
- [ ] Feature 3: [Description]

### State Management
```markdown
- Local state: useState / useReducer
- Side effects: useEffect / useLayoutEffect
- Memoization: useMemo / useCallback / React.memo
- Refs: useRef / useImperativeHandle
- Context: [If needed for global state]
```

### Performance Requirements
- [ ] Memoize expensive computations
- [ ] Stabilize callback references
- [ ] Lazy load heavy components
- [ ] Virtualize long lists (if applicable)

---

## TypeScript Requirements

```markdown
- Strict mode: enabled
- Props interface: for every component
- Return types: for all functions
- Generic types: for reusable hooks/components
- No `any` types
- Null safety throughout
```

---

## Error Handling

```markdown
### Strategy
- Error Boundaries for component crashes
- Try/catch for async operations
- Error state in UI
- Graceful degradation

### Specific Cases
- [ ] Loading states
- [ ] Error states
- [ ] Empty states
- [ ] Network failures
```

---

## Accessibility

```markdown
- Semantic HTML (button, not div)
- ARIA labels for icon buttons
- Keyboard navigation
- Focus management
- Screen reader support
- Color contrast compliance
```

---

## Testing

```markdown
### Test Framework
- React Testing Library
- [Jest / Vitest]

### Test Cases
- [ ] Renders correctly
- [ ] User interactions work
- [ ] Props change correctly
- [ ] Error states handled
- [ ] Accessibility attributes present
```

---

## Output Format

```markdown
Provide:

1. **Main file** - Component or hook implementation
2. **Types file** - TypeScript interfaces/types
3. **Test file** - Unit tests
4. **Usage examples** - 2-3 real-world examples

Code style:
- 2 spaces indentation
- Single quotes
- Trailing commas
- Max line length: 100
- Descriptive variable names
```

---

## Example Output

```typescript
// useCounter.ts
import { useState, useCallback } from 'react';

interface UseCounterOptions {
  initial?: number;
  min?: number;
  max?: number;
}

interface UseCounterResult {
  count: number;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
}

export function useCounter(options: UseCounterOptions = {}): UseCounterResult {
  const { initial = 0, min, max } = options;
  const [count, setCount] = useState(initial);

  const increment = useCallback(() => {
    setCount((c) => (max !== undefined ? Math.min(c + 1, max) : c + 1));
  }, [max]);

  const decrement = useCallback(() => {
    setCount((c) => (min !== undefined ? Math.max(c - 1, min) : c - 1));
  }, [min]);

  const reset = useCallback(() => {
    setCount(initial);
  }, [initial]);

  return { count, increment, decrement, reset };
}
```

---

## Additional Context

```
[Any specific requirements, constraints, or patterns to avoid]

Examples:
- "Don't use class components"
- "Must work with React StrictMode"
- "Optimize for Core Web Vitals"
- "Follow React 18 concurrent features best practices"
```
