# useFetch Hook

**Use Case:** Data fetching with caching, deduplication, and error handling.

**Best For:** API calls, data synchronization, server state management

---

## The Prompt

```markdown
## Role
You are a senior React developer specializing in:
- Custom hooks architecture
- Data fetching patterns
- Performance optimization
- TypeScript with strict types

## Task
Create a production-ready useFetch hook with caching.

## Hook Interface

```typescript
interface UseFetchOptions<T> {
  url: string;
  options?: RequestInit;
  initialData?: T;
  enabled?: boolean;
  staleTime?: number; // milliseconds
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

## Features

### 1. Caching
- Cache responses by URL (or custom cacheKey)
- Return cached data immediately
- Refetch in background if stale

### 2. Request Deduplication
- Don't make duplicate concurrent requests
- Share promise between components

### 3. Error Handling
- Retry once on network error
- Expose error to UI
- Don't retry on 4xx errors

### 4. Cancellation
- Abort fetch on unmount
- Abort on URL change
- Ignore stale responses (race condition protection)

### 5. Conditional Fetching
- Skip fetch if enabled is false
- Useful for dependent data

## Implementation Requirements

### State Management
```typescript
// Use useRef for cache (persists without causing re-renders)
const cache = useRef<Map<string, CacheEntry<T>>>(new Map());

// Use useState for UI state
const [data, setData] = useState<T | undefined>(initialData);
const [error, setError] = useState<Error | null>(null);
const [isLoading, setIsLoading] = useState(false);
```

### Refetch Logic
- Use useCallback for stable refetch function
- Reset error on new fetch
- Set isStale when refetching with cached data

### Cleanup
- AbortController cleanup in useEffect
- Ignore responses if component unmounted
- Ignore responses if URL changed

## Output Format

### 1. useFetch.ts
Complete hook implementation with:
- Type definitions
- Global cache (module-level or context)
- All features implemented
- JSDoc comments

### 2. useFetch.test.tsx
Unit tests covering:
- Successful fetch
- Error handling
- Caching behavior
- Deduplication
- Cancellation
- Conditional fetching

### 3. Usage Examples
Three real-world patterns:
- Basic data fetching
- Polling with refetch
- Dependent queries

## Code Style
- Functional programming
- Immutable updates
- Descriptive names
- Strict TypeScript
```

---

## Example Output Structure

### useFetch.ts
```typescript
import { useState, useEffect, useRef, useCallback } from 'react';

interface CacheEntry<T> {
  data: T;
  timestamp: number;
  promise?: Promise<T>;
}

interface UseFetchOptions<T> {
  url: string;
  options?: RequestInit;
  initialData?: T;
  enabled?: boolean;
  staleTime?: number;
  cacheKey?: string;
}

interface UseFetchResult<T> {
  data: T | undefined;
  error: Error | null;
  isLoading: boolean;
  isStale: boolean;
  refetch: () => Promise<void>;
}

// Global cache shared across all hook instances
const globalCache = new Map<string, CacheEntry<unknown>>();

export function useFetch<T>({
  url,
  options,
  initialData,
  enabled = true,
  staleTime = 5 * 60 * 1000, // 5 minutes
  cacheKey = url,
}: UseFetchOptions<T>): UseFetchResult<T> {
  // Implementation...
}
```

---

## Variations

### With React Query Features
```markdown
Additional features:
- Background refetch on window focus
- Network status detection
- Optimistic updates helper
- Pagination helpers
```

### With SWR Features
```markdown
Additional features:
- Revalidate on mount
- Revalidate on focus
- Error retry with exponential backoff
- Keep previous data while loading new
```

---

## Meta

- **Created:** 2026-04-18
- **Model Tested:** GPT-4, Claude 3.5 Sonnet
- **Success Rate:** ~90%
- **Best For:** Data fetching, server state
- **Struggles With:** Complex caching strategies (LRU, etc.)
- **Tips:**
  - Request React Testing Library tests
  - Ask for race condition handling
  - Specify cache size limits if needed
