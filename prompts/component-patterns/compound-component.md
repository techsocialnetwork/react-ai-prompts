# Compound Component Pattern

**Use Case:** Build flexible, composable components with implicit state sharing.

**Best For:** Tabs, accordions, modals, dropdowns, form sections

---

## The Prompt

```markdown
## Role
You are a senior React developer specializing in:
- Advanced component patterns
- Compound components
- Context API
- TypeScript with strict types

## Task
Create a Tabs component using the compound component pattern.

## Component API

### Usage Example
```tsx
<Tabs defaultValue="account">
  <Tabs.List>
    <Tabs.Trigger value="account">Account</Tabs.Trigger>
    <Tabs.Trigger value="password">Password</Tabs.Trigger>
    <Tabs.Trigger value="settings">Settings</Tabs.Trigger>
  </Tabs.List>
  
  <Tabs.Content value="account">
    <AccountSettings />
  </Tabs.Content>
  <Tabs.Content value="password">
    <PasswordSettings />
  </Tabs.Content>
  <Tabs.Content value="settings">
    <GeneralSettings />
  </Tabs.Content>
</Tabs>
```

## Component Structure

### Tabs (Root)
- Manages active tab state
- Provides context to children
- Props: defaultValue, value (controlled), onValueChange

### Tabs.List
- Container for tab triggers
- Handles keyboard navigation (arrow keys)
- ARIA role="tablist"

### Tabs.Trigger
- Clickable tab button
- ARIA role="tab"
- aria-selected state
- Keyboard: Enter/Space to activate

### Tabs.Content
- Tab panel content
- ARIA role="tabpanel"
- Hidden when not active
- Lazy render option

## Requirements

### State Management
- Uncontrolled: defaultValue prop
- Controlled: value + onValueChange props
- Internal state with useState

### Context
```typescript
interface TabsContextValue {
  value: string;
  onValueChange: (value: string) => void;
}
```

### Accessibility
- ARIA tabs pattern
- Keyboard navigation
- Focus management
- Screen reader announcements

### TypeScript
- Compound component types
- Props interfaces for each sub-component
- Ref forwarding support

## Output Format

### 1. Tabs.tsx
Complete compound component with:
- Tabs (root with context)
- Tabs.List
- Tabs.Trigger
- Tabs.Content
- Type definitions
- Forward refs

### 2. Tabs.test.tsx
Tests covering:
- Tab switching
- Keyboard navigation
- Controlled/uncontrolled modes
- Accessibility attributes

### 3. Usage Examples
- Basic usage
- Controlled mode
- With lazy loading

## Code Style
- Compound components as static properties
- Context for state sharing
- Memoization for performance
- Strict TypeScript
```

---

## Example Output Structure

```typescript
// Tabs.tsx
import React, { createContext, useContext, useState, useCallback } from 'react';

interface TabsContextValue {
  value: string;
  onValueChange: (value: string) => void;
}

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabs() {
  const context = useContext(TabsContext);
  if (!context) {
    throw new Error('Tabs components must be used within <Tabs>');
  }
  return context;
}

// Root component
interface TabsProps {
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  children: React.ReactNode;
}

function Tabs({ defaultValue, value, onValueChange, children }: TabsProps) {
  // Implementation...
}

// Sub-components
Tabs.List = function TabsList({ children }: { children: React.ReactNode }) {
  // Implementation...
};

Tabs.Trigger = React.forwardRef<HTMLButtonElement, TabsTriggerProps>(
  function TabsTrigger({ value, children, ...props }, ref) {
    // Implementation...
  }
);

Tabs.Content = function TabsContent({ value, children }: TabsContentProps) {
  // Implementation...
};

export { Tabs };
```

---

## Variations

### With Animations
```markdown
Additional requirements:
- Framer Motion for tab transitions
- Sliding indicator
- Fade in/out content
```

### Vertical Tabs
```markdown
Additional requirements:
- orientation: 'horizontal' | 'vertical'
- Different keyboard navigation
- Different ARIA orientation
```

---

## Meta

- **Created:** 2026-04-18
- **Model Tested:** GPT-4, Claude 3.5 Sonnet
- **Success Rate:** ~90%
- **Best For:** Complex UI components, design systems
- **Struggles With:** Very complex nested compounds
- **Tips:**
  - Request error for use outside provider
  - Ask for ref forwarding
  - Specify keyboard navigation behavior
