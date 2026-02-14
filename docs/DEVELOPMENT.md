# 🛠️ Development Guide

Complete guide for developers contributing to or extending the AI Travel Assistant.

---

## Table of Contents

- [Development Setup](#development-setup)
- [Code Style & Standards](#code-style--standards)
- [Project Conventions](#project-conventions)
- [Adding New Features](#adding-new-features)
- [Testing](#testing)
- [Debugging](#debugging)
- [Common Development Tasks](#common-development-tasks)
- [Performance Tips](#performance-tips)
- [Contributing](#contributing)
- [Release Process](#release-process)

---

## Development Setup

### Prerequisites

- Node.js >= 18.x
- npm >= 9.x
- Git
- Code editor (VS Code recommended)
- Browser with developer tools (Chrome/Edge recommended for debugging)

### Initial Setup

```bash
# Clone repository
git clone <repository-url>
cd TravelAssistant

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local  # Or create manually

# Add your API key to .env.local
echo "API_KEY=your_api_key_here" > .env.local

# Start development server
npm run dev
```

### Recommended VS Code Extensions

```json
{
  "recommendations": [
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode",
    "ms-vscode.vscode-typescript-next",
    "bradlc.vscode-tailwindcss",
    "usernamehw.errorlens",
    "gruntfuggly.todo-tree"
  ]
}
```

### Environment Variables

```env
# .env.local

# Required
API_KEY=your_google_api_key

# Optional (for development)
VITE_DEBUG_MODE=true
VITE_LOG_LEVEL=verbose
```

---

## Code Style & Standards

### TypeScript Guidelines

**✅ Do**:
```typescript
// Use explicit types for function parameters
function calculateRoute(origin: string, destination: string): Promise<RouteResponse> {
  // ...
}

// Use interfaces for object shapes
interface MapMarker {
  position: { lat: number; lng: number; altitude: number };
  label: string;
  showLabel: boolean;
}

// Use type unions for fixed options
type TravelMode = 'DRIVE' | 'WALK' | 'BICYCLE' | 'TRANSIT' | 'TWO_WHEELER';

// Use async/await over promises
async function fetchData() {
  const result = await api.call();
  return result;
}
```

**❌ Don't**:
```typescript
// Don't use 'any'
function processData(data: any) { // Bad

// Don't skip return types
function getData() { // Missing return type

// Don't use var
var x = 10; // Use const or let

// Don't ignore errors
try {
  await riskyOperation();
} catch (e) {
  // Empty catch - bad!
}
```

### React Guidelines

**Component Structure**:
```tsx
// 1. Imports
import React, { useState, useEffect } from 'react';
import { useMapStore } from '@/lib/state';
import { Map3D } from './map-3d';

// 2. Type definitions
interface MyComponentProps {
  title: string;
  onAction: () => void;
}

// 3. Component definition
export function MyComponent({ title, onAction }: MyComponentProps) {
  // 4. Hooks (always at top, never conditional)
  const [count, setCount] = useState(0);
  const markers = useMapStore(state => state.markers);

  // 5. Effects
  useEffect(() => {
    // Side effects here
  }, [/* dependencies */]);

  // 6. Event handlers
  const handleClick = () => {
    setCount(count + 1);
    onAction();
  };

  // 7. Render
  return (
    <div>
      <h1>{title}</h1>
      <button onClick={handleClick}>Count: {count}</button>
    </div>
  );
}
```

**Hooks Rules**:
```typescript
// ✅ Do: Use hooks at top level
function Component() {
  const [state, setState] = useState(0);
  useEffect(() => { /* ... */ }, []);

  if (condition) {
    // Don't call hooks here
  }
}

// ✅ Do: Specify all dependencies
useEffect(() => {
  doSomething(value);
}, [value]); // Include value

// ❌ Don't: Ignore dependency warnings
useEffect(() => {
  doSomething(value);
}, []); // Missing dependency - bad!
```

### Naming Conventions

```typescript
// Components: PascalCase
export function StreamingConsole() {}

// Functions: camelCase
function calculateDistance() {}

// Constants: UPPER_SNAKE_CASE
const API_KEY = process.env.API_KEY;
const MAX_RETRIES = 3;

// Interfaces/Types: PascalCase
interface RouteRequest {}
type ToolContext = {};

// Files:
// - Components: PascalCase (StreamingConsole.tsx)
// - Utilities: kebab-case (audio-recorder.ts)
// - Hooks: kebab-case with 'use-' prefix (use-live-api.ts)
```

### File Organization

**Component Files**:
```
components/
├── streaming-console/
│   ├── StreamingConsole.tsx      # Main component
│   ├── stream-console.css        # Component styles
│   ├── types.ts                  # Type definitions (if complex)
│   └── utils.ts                  # Helper functions (if needed)
```

**Utility Files**:
```
lib/
├── routes-api.ts                 # Route calculation
├── maps-grounding.ts             # Maps grounding
├── audio/
│   ├── audio-recorder.ts         # Microphone capture
│   └── audio-streamer.ts         # Audio playback
```

---

## Project Conventions

### State Management

**Zustand Store Pattern**:
```typescript
// lib/state.ts

export const useMyStore = create<MyStore>((set, get) => ({
  // State
  count: 0,
  items: [],

  // Actions (mutations)
  increment: () => set(state => ({ count: state.count + 1 })),
  addItem: (item) => set(state => ({ items: [...state.items, item] })),

  // Computed values (if needed)
  getTotal: () => {
    const state = get();
    return state.items.reduce((sum, item) => sum + item.value, 0);
  },
}));
```

**Using Stores in Components**:
```typescript
// Subscribe to specific values
function Component() {
  const count = useMyStore(state => state.count);
  const increment = useMyStore(state => state.increment);
  // ...
}

// Or select multiple values
function Component() {
  const { count, items, increment } = useMyStore(state => ({
    count: state.count,
    items: state.items,
    increment: state.increment,
  }));
  // ...
}
```

### Tool Development Pattern

**1. Define Tool Schema** (`lib/tools/itinerary-planner.ts`):
```typescript
export const itineraryPlannerTools: FunctionCall[] = [
  // ... existing tools
  {
    name: 'myNewTool',
    description: 'Clear description of what the tool does...',
    parameters: {
      type: 'OBJECT',
      properties: {
        param1: {
          type: 'STRING',
          description: 'What param1 is for',
        },
        param2: {
          type: 'NUMBER',
          description: 'What param2 is for',
        },
      },
      required: ['param1'],
    },
    isEnabled: true,
    scheduling: FunctionResponseScheduling.INTERRUPT,
  },
];
```

**2. Implement Tool** (`lib/tools/tool-registry.ts`):
```typescript
const myNewTool: ToolImplementation = async (args, context) => {
  // 1. Extract and validate arguments
  const { param1, param2 = defaultValue } = args;

  if (!param1) {
    return 'Error: param1 is required';
  }

  // 2. Perform operation
  try {
    const result = await someAsyncOperation(param1, param2);

    // 3. Update map state if needed
    const markers = createMarkersFromResult(result);
    useMapStore.getState().setMarkers(markers);

    // 4. Log system message if needed
    useLogStore.getState().addTurn({
      role: 'system',
      text: 'Operation completed successfully',
      isFinal: true,
    });

    // 5. Return result to AI
    return formatResponse(result);
  } catch (error) {
    console.error('Tool execution error:', error);
    return `Error: ${error.message}`;
  }
};

// 3. Register tool
export const toolRegistry: Record<string, ToolImplementation> = {
  // ... existing tools
  myNewTool,
};
```

### API Integration Pattern

**Creating New API Integrations**:
```typescript
// lib/my-api.ts

export interface MyAPIRequest {
  query: string;
  options?: MyAPIOptions;
}

export interface MyAPIResponse {
  success: boolean;
  data?: MyData;
  error?: string;
}

export async function callMyAPI(request: MyAPIRequest): Promise<MyAPIResponse> {
  const apiKey = process.env.API_KEY;

  if (!apiKey) {
    return { success: false, error: 'API key not configured' };
  }

  try {
    const url = `https://api.example.com/endpoint?key=${apiKey}`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }

    const data = await response.json();
    return { success: true, data };
  } catch (error) {
    console.error('API call failed:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}
```

---

## Adding New Features

### Creating a New Persona

**1. Define Prompt** (`lib/constants.ts`):
```typescript
export const MY_NEW_PERSONA_PROMPT = `
### **Persona & Goal**
You are [Name], a [role description]. Your goal is to [primary objective].

Your tone is **[adjectives describing tone]**.

### **Guiding Principles**
* **Principle 1:** Description
* **Principle 2:** Description

### **Core Expertise**
* Area 1: Details
* Area 2: Details

### **Tool Usage**
* Use \`mapsGrounding\` for [when]
* Use \`calculateRoute\` for [when]

### **Conversational Flow**
**1. Opening:**
* Greet user
* Introduce yourself

**2. Main Interaction:**
* [Key behaviors]

**3. Closing:**
* [How to wrap up]
`;
```

**2. Register Persona** (`lib/state.ts`):
```typescript
export const MY_NEW_PERSONA = 'My Persona Name';

export const personas: Record<string, { prompt: string; voice: string }> = {
  // ... existing personas
  [MY_NEW_PERSONA]: {
    prompt: MY_NEW_PERSONA_PROMPT,
    voice: 'Kore', // Choose from AVAILABLE_VOICES
  },
};
```

**3. Test**:
- Start app
- Open Settings sidebar
- Select your new persona from dropdown
- Connect and interact

### Adding a New UI Component

**Example: Adding a new sidebar panel**

```tsx
// components/MyPanel.tsx

import React from 'react';
import './my-panel.css';

interface MyPanelProps {
  title: string;
  onClose: () => void;
}

export function MyPanel({ title, onClose }: MyPanelProps) {
  return (
    <div className="my-panel">
      <div className="my-panel-header">
        <h3>{title}</h3>
        <button onClick={onClose}>Close</button>
      </div>
      <div className="my-panel-content">
        {/* Panel content */}
      </div>
    </div>
  );
}
```

```css
/* components/my-panel.css */

.my-panel {
  position: fixed;
  right: 20px;
  top: 20px;
  width: 300px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.my-panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  border-bottom: 1px solid #e5e7eb;
}
```

```tsx
// App.tsx - Add to layout

import { MyPanel } from './components/MyPanel';

function AppComponent() {
  const [showPanel, setShowPanel] = useState(false);

  return (
    <div className="App">
      {/* Existing components */}
      {showPanel && (
        <MyPanel
          title="My Panel"
          onClose={() => setShowPanel(false)}
        />
      )}
    </div>
  );
}
```

---

## Testing

### Manual Testing Checklist

**Before Committing**:
- [ ] Build succeeds (`npm run build`)
- [ ] No TypeScript errors (`npm run type-check` if available)
- [ ] No console errors in browser
- [ ] All features work in Chrome
- [ ] All features work in Firefox
- [ ] Mobile responsive (check devtools mobile view)

**Feature Testing**:
- [ ] Persona switching works
- [ ] Voice conversation works
- [ ] Route calculation works
- [ ] Place search works
- [ ] Map markers display correctly
- [ ] Camera animations smooth
- [ ] Audio clear (no crackling)

### Unit Testing (Future)

```typescript
// __tests__/routes-api.test.ts

import { calculateRoute } from '@/lib/routes-api';

describe('calculateRoute', () => {
  it('should calculate route between two locations', async () => {
    const result = await calculateRoute({
      origin: 'Delhi',
      destination: 'Agra',
      travelMode: 'DRIVE',
    });

    expect(result.success).toBe(true);
    expect(result.distance).toBeDefined();
    expect(result.duration).toBeDefined();
  });

  it('should handle invalid locations gracefully', async () => {
    const result = await calculateRoute({
      origin: 'InvalidLocation123',
      destination: 'Agra',
      travelMode: 'DRIVE',
    });

    expect(result.success).toBe(false);
    expect(result.error).toBeDefined();
  });
});
```

---

## Debugging

### Browser DevTools

**Console Debugging**:
```typescript
// Add debug logs
console.log('[RouteAPI] Calculating route:', { origin, destination });
console.error('[RouteAPI] Error:', error);

// Use console.table for objects
console.table(markers);

// Use console.group for organization
console.group('Route Calculation');
console.log('Request:', request);
console.log('Response:', response);
console.groupEnd();
```

**Network Debugging**:
1. Open DevTools → Network tab
2. Filter by "Fetch/XHR"
3. Check failed requests (red)
4. Click request → Preview/Response tabs
5. Look for error messages

**React DevTools**:
1. Install React DevTools extension
2. Open DevTools → Components tab
3. Select component
4. Inspect props, state, hooks
5. Use Profiler to find performance issues

### Common Issues & Solutions

**Issue: "API key not valid"**
```typescript
// Debug: Check API key is loaded
console.log('API_KEY:', process.env.API_KEY?.substring(0, 10) + '...');

// Check: Is .env.local in project root?
// Check: Did you restart dev server after adding .env.local?
```

**Issue: "Cannot read property 'lat' of undefined"**
```typescript
// Debug: Add null checks
if (!location || !location.lat || !location.lng) {
  console.error('Invalid location:', location);
  return;
}

// Or use optional chaining
const lat = location?.lat ?? 0;
```

**Issue: "State not updating"**
```typescript
// Debug: Check if state setter is called
useEffect(() => {
  console.log('Markers changed:', markers);
}, [markers]);

// Check: Are you mutating state directly? (bad)
markers.push(newMarker); // Don't do this!

// Fix: Create new array
setMarkers([...markers, newMarker]); // Correct
```

### Source Maps

TypeScript source maps are enabled by default in development. You can see original TypeScript code in browser DevTools, not transpiled JavaScript.

---

## Common Development Tasks

### Adding a New Voice

**1. Check Available Voices** (`lib/constants.ts`):
```typescript
export const AVAILABLE_VOICES_FULL: VoiceOption[] = [
  // ... 30 voices available
  { name: 'Kore', description: 'Firm, Middle pitch' },
  // ...
];
```

**2. Assign to Persona** (`lib/state.ts`):
```typescript
[MY_PERSONA]: {
  prompt: MY_PERSONA_PROMPT,
  voice: 'Kore', // Change this
},
```

### Changing Default Map Location

**Edit** `App.tsx` (lines 43-53):
```typescript
const INITIAL_VIEW_PROPS = {
  center: {
    lat: 18.9220,  // Gateway of India
    lng: 72.8347,
    altitude: 1000
  },
  range: 3000,
  heading: 0,
  tilt: 30,
  roll: 0
};
```

### Adding New Travel Mode

**1. Add to Type** (`lib/routes-api.ts`):
```typescript
type TravelMode = 'DRIVE' | 'WALK' | 'BICYCLE' | 'TRANSIT' | 'TWO_WHEELER' | 'FLIGHT';
```

**2. Update Tool Definition** (`lib/tools/itinerary-planner.ts`):
```typescript
travelMode: {
  type: 'STRING',
  enum: ['DRIVE', 'WALK', 'BICYCLE', 'TRANSIT', 'TWO_WHEELER', 'FLIGHT'],
},
```

**3. Handle in Implementation** (`lib/routes-api.ts`):
```typescript
const modeMap = {
  DRIVE: 'driving',
  WALK: 'walking',
  BICYCLE: 'bicycling',
  TRANSIT: 'transit',
  TWO_WHEELER: 'driving', // Approximation
  FLIGHT: 'driving', // Or handle specially
};
```

### Exporting Conversation Logs

Already implemented! Click "Export Logs" in sidebar.

**Format**:
```json
{
  "configuration": {
    "model": "gemini-2.5-flash-native-audio-preview-09-2025",
    "systemPrompt": "..."
  },
  "tools": [...],
  "conversation": [
    {
      "timestamp": "2024-01-15T10:30:00.000Z",
      "role": "user",
      "text": "Hello",
      "isFinal": true
    },
    // ...
  ]
}
```

---

## Performance Tips

### React Performance

**1. Avoid Unnecessary Re-renders**:
```typescript
// ✅ Subscribe to specific state
const markers = useMapStore(state => state.markers);

// ❌ Subscribe to entire store
const store = useMapStore(); // Re-renders on ANY state change
```

**2. Memoize Expensive Calculations**:
```typescript
const expensiveValue = useMemo(() => {
  return computeExpensiveValue(data);
}, [data]);
```

**3. Use useCallback for Functions**:
```typescript
const handleClick = useCallback(() => {
  doSomething(value);
}, [value]);
```

### Map Performance

**1. Batch Marker Updates**:
```typescript
// ✅ Good: Update all at once
useMapStore.getState().setMarkers([marker1, marker2, marker3]);

// ❌ Bad: Multiple updates
setMarkers([marker1]);
setMarkers([marker1, marker2]);
setMarkers([marker1, marker2, marker3]);
```

**2. Debounce User Input**:
```typescript
const debouncedSearch = useMemo(
  () => debounce((query: string) => {
    performSearch(query);
  }, 300),
  []
);
```

### Bundle Size

**Check Bundle Size**:
```bash
npm run build
# Look for warning about large chunks
```

**Analyze Bundle**:
```bash
npm install --save-dev rollup-plugin-visualizer
# Add to vite.config.ts
# Run build and open stats.html
```

---

## Contributing

### Pull Request Process

1. **Fork & Clone**
   ```bash
   git clone https://github.com/your-username/TravelAssistant.git
   cd TravelAssistant
   git remote add upstream https://github.com/original/TravelAssistant.git
   ```

2. **Create Feature Branch**
   ```bash
   git checkout -b feature/my-feature
   ```

3. **Make Changes**
   - Follow code style guidelines
   - Add comments for complex logic
   - Test thoroughly

4. **Commit**
   ```bash
   git add .
   git commit -m "feat: add new feature description"
   ```

   **Commit Message Format**:
   - `feat:` new feature
   - `fix:` bug fix
   - `docs:` documentation
   - `style:` formatting
   - `refactor:` code restructuring
   - `test:` adding tests
   - `chore:` maintenance

5. **Push & PR**
   ```bash
   git push origin feature/my-feature
   ```
   - Create PR on GitHub
   - Fill out PR template
   - Link related issues

6. **Code Review**
   - Address reviewer comments
   - Push updates to same branch
   - PR updates automatically

### Code Review Checklist

**Reviewer Should Check**:
- [ ] Code follows style guidelines
- [ ] No console.log left in (unless intentional)
- [ ] TypeScript types are correct
- [ ] No new ESLint warnings
- [ ] Changes are well-tested
- [ ] Documentation updated if needed
- [ ] No security vulnerabilities introduced
- [ ] Performance impact considered

---

## Release Process

### Version Numbering

Follow Semantic Versioning (semver):
- **MAJOR** (1.0.0): Breaking changes
- **MINOR** (0.1.0): New features (backward compatible)
- **PATCH** (0.0.1): Bug fixes

### Release Steps

1. **Update Version** (`package.json`):
   ```json
   {
     "version": "1.2.3"
   }
   ```

2. **Update CHANGELOG.md**:
   ```markdown
   ## [1.2.3] - 2024-01-15

   ### Added
   - New persona: Adventure Guide
   - Offline mode support

   ### Fixed
   - Route calculation for long distances
   - Audio crackling issue
   ```

3. **Create Release Branch**:
   ```bash
   git checkout -b release/v1.2.3
   git commit -am "chore: prepare v1.2.3 release"
   git push origin release/v1.2.3
   ```

4. **Merge to Main**:
   - Create PR: release/v1.2.3 → main
   - Get approval
   - Merge

5. **Tag Release**:
   ```bash
   git checkout main
   git pull
   git tag -a v1.2.3 -m "Release v1.2.3"
   git push origin v1.2.3
   ```

6. **Deploy** (if applicable):
   ```bash
   npm run build
   # Deploy dist/ folder
   ```

---

## Additional Resources

- **TypeScript Docs**: https://www.typescriptlang.org/docs/
- **React Docs**: https://react.dev/
- **Vite Docs**: https://vitejs.dev/
- **Zustand Docs**: https://docs.pmnd.rs/zustand
- **Gemini API**: https://ai.google.dev/docs
- **Google Maps Platform**: https://developers.google.com/maps

---

**Questions?** Open an issue or start a discussion on GitHub!
