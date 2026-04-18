# React AI Prompts

> Production-ready prompts for modern React 18+ development with AI assistance.

[![React](https://img.shields.io/badge/React-18+-61DAFB.svg)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.0+-646CFF.svg)](https://vitejs.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

## 🎯 Purpose

This library provides:
- **Custom hooks** — Reusable, well-tested hook patterns
- **State management** — Context, Redux Toolkit, Zustand patterns
- **Performance optimization** — Memoization, virtualization, code splitting
- **Form handling** — React Hook Form, validation, multi-step forms
- **Component patterns** — Compound components, render props, HOCs
- **Testing strategies** — Unit tests, integration tests, testing library

---

## 📁 Structure

```
react-ai-prompts/
├── prompts/                    # Prompts by category
│   ├── hooks/                 # Custom hooks (useFetch, useLocalStorage, etc.)
│   ├── state-management/      # Context, Redux, Zustand patterns
│   ├── performance/           # Optimization techniques
│   ├── forms/                 # Form handling and validation
│   ├── testing/               # Testing patterns and utilities
│   └── component-patterns/    # Advanced component architectures
├── examples/                   # Complete working projects
│   ├── task-manager/          # Full CRUD with hooks
│   ├── ecommerce-cart/        # Shopping cart with context
│   └── search-filter/         # Real-time search with debounce
├── guides/                     # Best practices
└── templates/                  # Reusable prompt templates
```

---

## 🚀 Quick Start

### Using a Prompt

1. Browse `prompts/` for your need
2. Copy the prompt content
3. Paste into ChatGPT, Claude, or your local LLM
4. Fill in `[VARIABLES]`
5. Iterate on output

### Running Examples

```bash
# Clone the repo
git clone https://github.com/techsocialnetwork/react-ai-prompts.git
cd react-ai-prompts

# Run an example
cd examples/task-manager
npm install
npm run dev
```

---

## 📚 Categories

| Category | Prompts | Example Use |
|----------|---------|-------------|
| **Hooks** | useFetch, useLocalStorage, useDebounce | "Create a hook for API calls with caching" |
| **State Management** | Context, Redux Toolkit, Zustand | "Build a global cart state" |
| **Performance** | Memoization, virtualization, lazy loading | "Optimize a large list render" |
| **Forms** | React Hook Form, validation, multi-step | "Create a wizard form with validation" |
| **Testing** | Unit tests, integration, mocking | "Write tests for a custom hook" |
| **Component Patterns** | Compound components, slots, HOCs | "Build a reusable modal system" |

---

## 🏗️ React 18+ Specifics

### Always Specify

```markdown
## React Version
- React: 18+
- Rendering: [Client-side / SSR / RSC]
- Strict Mode: [Enabled / Disabled]
```

### Concurrent Features

```markdown
## Concurrent Features
- Transitions: [useTransition for non-urgent updates]
- Suspense: [Data fetching with Suspense boundaries]
- Deferred values: [useDeferredValue for search/filter]
```

### Hooks to Emphasize

```markdown
## Preferred Hooks
- State: useState, useReducer
- Effects: useEffect, useLayoutEffect
- Memoization: useMemo, useCallback, React.memo
- Refs: useRef, useImperativeHandle
- Context: useContext
- Performance: useTransition, useDeferredValue, useId
```

---

## 💡 Example Workflow

**Goal:** Build a data fetching hook

1. **Use prompt:** `prompts/hooks/use-fetch.md`
2. **Get:** Complete useFetch with caching, error handling
3. **Test:** Use `prompts/testing/hook-tests.md`
4. **Optimize:** Add `prompts/performance/request-deduping.md`
5. **Document:** Create usage examples

---

## 🎓 Learning Path

1. **Start:** Read `guides/react-prompting-best-practices.md`
2. **Understand:** Hooks rules and patterns
3. **Practice:** Run `examples/task-manager/` and modify it
4. **Build:** Use prompts to create your own hooks
5. **Test:** Follow testing prompts for coverage

---

## 📊 Stats

- **Prompts:** 6 categories, growing
- **Examples:** 3 complete projects
- **Best For:** React 18+ with TypeScript
- **Last Updated:** April 2026

---

## 🔗 Related

- [Next.js Prompts](https://github.com/techsocialnetwork/nextjs-ai-prompts)
- [JavaScript Prompts](https://github.com/techsocialnetwork/js-ai-prompts)
- [Python Prompt Library](https://github.com/techsocialnetwork/ai-prompt-engineering-library)

---

**Status:** 🚧 Active development

*Part of the AI learning portfolio*
