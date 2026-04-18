# React Prompting Best Practices

> How to get production-quality React 18+ code from AI assistants

---

## 1. Always Specify React Version and Mode

**Bad:**
```
Create a React component.
```

**Good:**
```
Create a React 18 component with Strict Mode enabled.
- Use functional components with hooks
- TypeScript with strict types
- Client-side rendering (Vite app)
```

---

## 2. Be Explicit About State Management

```markdown
## State Management
- Local state: useState for simple values
- Complex state: useReducer for related state
- Global state: [Context / Redux / Zustand]
- Form state: React Hook Form
- Server state: [TanStack Query / SWR / useFetch]
```

---

## 3. Define the Component API

```markdown
## Component Interface
```typescript
interface UserCardProps {
  user: User;
  onEdit?: (user: User) => void;
  onDelete?: (userId: string) => void;
  variant?: 'compact' | 'detailed';
  loading?: boolean;
}
```

## Usage Example
```tsx
<UserCard 
  user={currentUser} 
  onEdit={handleEdit}
  variant="detailed"
/>
```
```

---

## 4. Request Proper TypeScript

```markdown
## TypeScript Requirements
- Strict mode enabled
- Props interface for every component
- Return types for all functions
- Generic types for reusable hooks
- No `any` types
- Null safety throughout
```

---

## 5. Specify Hook Dependencies

```markdown
## Hook Requirements
- useEffect: Include all dependencies in array
- useCallback: Memoize event handlers passed to children
- useMemo: Memoize expensive computations
- Custom hooks: Start with "use", follow rules of hooks
```

---

## 6. Request Error Boundaries

```markdown
## Error Handling
- Error Boundary component for crash isolation
- Try/catch in async operations
- Error state in UI (not just console)
- Graceful degradation
```

---

## 7. Define Loading States

```markdown
## Loading UX
- Skeleton screens for content
- Loading spinners for actions
- Suspense for code splitting
- Progressive loading
```

---

## 8. Request Accessibility

```markdown
## Accessibility
- Semantic HTML (button not div)
- ARIA labels for icon buttons
- Keyboard navigation support
- Focus management
- Color contrast compliance
- Screen reader announcements
```

---

## 9. Specify Performance Optimizations

```markdown
## Performance
- React.memo for pure components
- useMemo for expensive calculations
- useCallback for stable references
- Virtualization for long lists
- Code splitting with React.lazy
```

---

## 10. Request Testing

```markdown
## Testing
- React Testing Library
- Test behavior, not implementation
- Mock external dependencies
- Test user interactions
- Coverage for edge cases
```

---

## Complete Example Prompt

```markdown
## Role
You are a senior React developer specializing in:
- React 18 with concurrent features
- TypeScript with strict mode
- Custom hooks architecture
- Performance optimization

## Task
Create a useFetch hook for data fetching with caching.

## Requirements

### Hook Interface
```typescript
interface UseFetchOptions<T> {
  url: string;
  initialData?: T;
  enabled?: boolean;
  staleTime?: number; // ms
  cacheKey?: string;
}

interface UseFetchResult<T> {
  data: T | undefined;
  error: Error | null;
  isLoading: boolean;
  isStale: boolean;
  refetch: () => Promise<void>;
}

function useFetch<T>(options: UseFetchOptions<T>): UseFetchResult<T>;
```

### Features
1. **Caching**: Cache responses by URL (or cacheKey)
2. **Stale-while-revalidate**: Return cached data, fetch in background
3. **Deduplication**: Don't make duplicate concurrent requests
4. **Error handling**: Retry once on network error
5. **Cancellation**: Abort fetch on unmount or URL change
6. **Type safety**: Generic type parameter for data

### Implementation Details
- Use useRef for cache (persists across renders)
- Use useCallback for refetch function
- Use AbortController for cancellation
- Handle race conditions (ignore stale responses)
- Support conditional fetching (enabled option)

### Output
1. **useFetch.ts** - Complete hook implementation
2. **useFetch.test.ts** - Unit tests with React Testing Library
3. **Usage examples** - 3 real-world usage patterns

### Code Style
- Functional programming patterns
- Immutable updates only
- Descriptive variable names
- JSDoc comments for complex logic
```

---

## Anti-Patterns to Avoid

### Don't: Mix Class and Functional Components
```markdown
❌ Bad: "Create a class component"
✅ Good: "Create a functional component with hooks"
```

### Don't: Forget Cleanup
```markdown
❌ Bad: useEffect without cleanup
✅ Good: "Include cleanup function in useEffect"
```

### Don't: Ignore Dependency Arrays
```markdown
❌ Bad: Empty dependency array when values are used
✅ Good: "Include all used values in dependency array"
```

### Don't: Use Index as Key
```markdown
❌ Bad: key={index}
✅ Good: "Use unique stable IDs as keys"
```

---

## Quick Reference: Prompt Structure

```markdown
## Role
[Expert React developer]

## Task
[Clear description]

## React Version
- React: 18+
- Strict Mode: Enabled

## Component/Hook Interface
[TypeScript types]

## Requirements
- [Feature 1]
- [Feature 2]

## Performance
- [Optimization 1]
- [Optimization 2]

## Testing
- [Test requirement]

## Output
[Format specification]
```
