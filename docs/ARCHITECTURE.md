# 🏗️ System Architecture

Comprehensive technical documentation of the AI Travel Assistant architecture, design patterns, and implementation details.

---

## Table of Contents

- [High-Level Overview](#high-level-overview)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Core Systems](#core-systems)
- [Data Flow](#data-flow)
- [State Management](#state-management)
- [Key Components](#key-components)
- [AI Integration](#ai-integration)
- [Map Integration](#map-integration)
- [Audio System](#audio-system)
- [Design Patterns](#design-patterns)
- [Performance Considerations](#performance-considerations)

---

## High-Level Overview

The AI Travel Assistant is a **React-based Single Page Application (SPA)** that combines:
- **Gemini Live API** for real-time voice conversations
- **Google Maps Platform** for 3D visualization and place data
- **Function calling** for AI-powered tool invocation
- **Zustand** for predictable state management

```
┌─────────────────────────────────────────────────────────────┐
│                        User Interface                        │
│  ┌─────────────┐  ┌──────────────┐  ┌──────────────────┐  │
│  │  Streaming  │  │   Control    │  │  Photorealistic │  │
│  │   Console   │  │     Tray     │  │     3D Map      │  │
│  └─────────────┘  └──────────────┘  └──────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                     State Management                         │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │ Settings │  │ Log Store│  │ UI Store │  │ Map Store│  │
│  │ (Zustand)│  │ (Zustand)│  │ (Zustand)│  │ (Zustand)│  │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘  │
└─────────────────────────────────────────────────────────────┘
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                      Core Services                           │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐ │
│  │   Gemini     │  │    Maps      │  │   Tool Registry  │ │
│  │  Live Client │  │  Controller  │  │  (calculateRoute)│ │
│  │              │  │              │  │  (mapsGrounding) │ │
│  └──────────────┘  └──────────────┘  └──────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                     External APIs                            │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐ │
│  │   Gemini     │  │  Google Maps │  │   Directions    │ │
│  │  Live API    │  │   Platform   │  │      API         │ │
│  └──────────────┘  └──────────────┘  └──────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

---

## Technology Stack

### Frontend Framework
- **React 18.3.1** - Component-based UI library
- **TypeScript 5.7.3** - Type-safe JavaScript superset
- **Vite 6.4.1** - Fast build tool and dev server

### State Management
- **Zustand 5.0.2** - Lightweight state management
  - No boilerplate
  - React hooks-based API
  - Automatic re-renders
  - TypeScript support

### AI & ML
- **@google/genai 0.5.0** - Gemini API SDK
  - Live API support
  - Function calling
  - Streaming responses
  - Multi-modal (text + audio)

### Maps & Location
- **@vis.gl/react-google-maps 2.0.3** - React wrapper for Google Maps
- **Google Maps JavaScript API (alpha)** - 3D Maps support
- **Google Maps Platform APIs**:
  - Places API (New)
  - Geocoding API
  - Directions API
  - Elevation API
  - Maps Grounding API

### Audio Processing
- **Web Audio API** - Browser-native audio processing
- **AudioWorklet** - High-performance audio processing thread
- **MediaRecorder API** - Microphone capture

### Build & Development
- **Vite** - Build tool with HMR
- **ESLint** - Code linting
- **PostCSS** - CSS processing

---

## Project Structure

```
TravelAssistant/
│
├── public/                      # Static assets
│   └── vite.svg
│
├── src/                         # Source code
│   │
│   ├── components/              # React UI components
│   │   ├── map-3d/             # 3D Map components
│   │   │   ├── map-3d.tsx      # Map wrapper
│   │   │   ├── map-3d-types.ts # TypeScript type augmentation
│   │   │   ├── use-map-3d-camera-events.ts
│   │   │   └── utility-hooks.ts
│   │   │
│   │   ├── streaming-console/  # Conversation UI
│   │   │   ├── StreamingConsole.tsx
│   │   │   └── stream-console.css
│   │   │
│   │   ├── popup/              # Info popup
│   │   │   └── PopUp.tsx
│   │   │
│   │   ├── ControlTray.tsx     # Mic/audio controls
│   │   ├── ErrorScreen.tsx     # Error boundaries
│   │   └── Sidebar.tsx         # Settings panel
│   │
│   ├── contexts/               # React Context providers
│   │   └── LiveAPIContext.tsx  # Gemini Live session context
│   │
│   ├── hooks/                  # Custom React hooks
│   │   └── use-live-api.ts     # Gemini Live integration
│   │
│   ├── lib/                    # Core libraries
│   │   ├── audio/              # Audio processing
│   │   │   ├── audio-recorder.ts
│   │   │   ├── audio-streamer.ts
│   │   │   ├── audio-worklet.ts
│   │   │   └── pcm-processor.ts
│   │   │
│   │   ├── tools/              # AI function calling tools
│   │   │   ├── itinerary-planner.ts  # Tool definitions
│   │   │   └── tool-registry.ts      # Tool implementations
│   │   │
│   │   ├── constants.ts        # App constants & persona prompts
│   │   ├── state.ts            # Zustand stores
│   │   ├── routes-api.ts       # Route calculation utilities
│   │   ├── maps-grounding.ts   # Maps grounding helper
│   │   ├── map-controller.ts   # Map abstraction layer
│   │   ├── look-at.ts          # Camera positioning logic
│   │   └── genai-live-client.ts # Gemini Live client wrapper
│   │
│   ├── App.tsx                 # Main application component
│   ├── index.tsx               # Application entry point
│   └── app.css                 # Global styles
│
├── docs/                       # Documentation
│   ├── API_SETUP.md
│   ├── PERSONAS.md
│   ├── ARCHITECTURE.md (this file)
│   └── DEVELOPMENT.md
│
├── .env.local                  # Environment variables (not in git)
├── .gitignore
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## Core Systems

### 1. Voice Conversation System

**Components**:
- `hooks/use-live-api.ts` - Main Gemini Live integration
- `lib/genai-live-client.ts` - WebSocket client wrapper
- `lib/audio/audio-recorder.ts` - Microphone capture
- `lib/audio/audio-streamer.ts` - Audio playback

**Flow**:
```
User speaks → Microphone → AudioRecorder → PCM encoding
                                ↓
                    GenAILiveClient (WebSocket)
                                ↓
                          Gemini Live API
                                ↓
                    AI response (audio + text)
                                ↓
                AudioStreamer → Speaker output
                                &
                StreamingConsole → Text display
```

### 2. Function Calling System

**Components**:
- `lib/tools/itinerary-planner.ts` - Tool definitions (schema)
- `lib/tools/tool-registry.ts` - Tool implementations (logic)

**Available Tools**:
1. **mapsGrounding** - Search places via Maps Grounding API
2. **frameEstablishingShot** - Show city/location on map
3. **frameLocations** - Display multiple locations
4. **calculateRoute** - Calculate routes with AI recommendations

**Flow**:
```
AI decides tool is needed → Sends tool_call event
                                ↓
            onToolCall handler in use-live-api.ts
                                ↓
        Looks up tool in toolRegistry by name
                                ↓
            Executes tool with provided arguments
                                ↓
        Tool updates map state / fetches data
                                ↓
            Returns result to AI
                                ↓
        AI incorporates result into response
```

### 3. Map Visualization System

**Components**:
- `components/map-3d/map-3d.tsx` - React wrapper for `<gmp-map-3d>`
- `lib/map-controller.ts` - Imperative map API
- `lib/look-at.ts` - Camera positioning calculations

**State-Driven Updates**:
```
Tool updates useMapStore → App.tsx useEffect detects change
                                ↓
                    MapController.addMarkers()
                                ↓
            MapController.frameEntities() (auto-frame)
                                ↓
                    Camera animation on map
```

### 4. Route Planning System

**Components**:
- `lib/routes-api.ts` - Google Directions API integration
- `lib/tools/tool-registry.ts` - calculateRoute implementation

**Flow**:
```
User: "Distance from A to B?" → AI calls calculateRoute tool
                                        ↓
                calculateRoute(origin, destination, mode)
                                        ↓
            Google Directions API → route data
                                        ↓
        generateRouteRecommendations(route, persona)
                                        ↓
            Gemini API → AI-generated travel tips
                                        ↓
            Decode polyline + create markers
                                        ↓
        Update map state → Display route + recommendations
```

---

## Data Flow

### Persona Selection Flow

```
User selects persona in Sidebar
        ↓
Sidebar.onChange → useSettings.setPersona(personaName)
        ↓
useSettings updates:
  - systemPrompt = personas[personaName].prompt
  - voice = personas[personaName].voice
  - activePersona = personaName
        ↓
useLiveApi.connect() uses updated systemPrompt
        ↓
AI responds with persona-specific personality
```

### Route Calculation Flow

```
User: "Route from Delhi to Agra"
        ↓
AI recognizes need for calculateRoute tool
        ↓
LiveAPI sends tool_call event:
  {
    name: "calculateRoute",
    args: { origin: "Delhi", destination: "Agra", travelMode: "DRIVE" }
  }
        ↓
onToolCall handler in use-live-api.ts
        ↓
toolRegistry.calculateRoute(args, context)
        ↓
├─ Call Google Directions API
│  └─ Get distance, duration, polyline, bounds
│
├─ Generate AI recommendations
│  └─ Call Gemini with route data + persona prompt
│
├─ Geocode origin/destination
│  └─ Get lat/lng for markers
│
├─ Update map state
│  ├─ useMapStore.setMarkers([start, end])
│  └─ useMapStore.setCameraTarget(bounds)
│
└─ Return formatted response to AI
        ↓
AI incorporates result: "The route is 230km, 4h 15m..."
        ↓
User hears/reads response + sees route on map
```

### Maps Grounding Flow

```
User: "Find restaurants near Gateway of India"
        ↓
AI calls mapsGrounding tool
        ↓
fetchMapsGroundedResponseREST(query)
        ↓
Gemini API with googleMaps tool enabled
        ↓
Returns GenerateContentResponse + groundingMetadata
        ↓
Extract place IDs from groundingChunks
        ↓
For each place ID:
  ├─ Call Places API (new)
  └─ Get location (lat/lng) + displayName
        ↓
Create markers array
        ↓
useMapStore.setMarkers(markers)
        ↓
App.tsx useEffect detects marker change
        ↓
MapController.frameEntities(markers)
        ↓
Map displays markers + auto-frames to show all
```

---

## State Management

### Zustand Stores (`lib/state.ts`)

#### 1. useSettings
**Purpose**: App configuration and user preferences

```typescript
interface SettingsStore {
  systemPrompt: string;           // Active persona prompt
  model: string;                  // Gemini model name
  voice: string;                  // Voice character name
  isEasterEggMode: boolean;       // Easter egg activation
  activePersona: string;          // Current persona name
  setSystemPrompt: (prompt: string) => void;
  setModel: (model: string) => void;
  setVoice: (voice: string) => void;
  setPersona: (persona: string) => void;
  activateEasterEggMode: () => void;
}
```

#### 2. useLogStore
**Purpose**: Conversation history and transcription

```typescript
interface ConversationTurn {
  timestamp: Date;
  role: 'user' | 'agent' | 'system';
  text: string;
  isFinal: boolean;
  toolUseRequest?: LiveServerToolCall;
  toolUseResponse?: LiveClientToolResponse;
  groundingChunks?: GroundingChunk[];
  toolResponse?: GenerateContentResponse;
}

interface LogStore {
  turns: ConversationTurn[];
  isAwaitingFunctionResponse: boolean;
  addTurn: (turn: Omit<ConversationTurn, 'timestamp'>) => void;
  updateLastTurn: (update: Partial<ConversationTurn>) => void;
  mergeIntoLastAgentTurn: (update: Omit<ConversationTurn, 'timestamp' | 'role'>) => void;
  clearTurns: () => void;
  setIsAwaitingFunctionResponse: (isAwaiting: boolean) => void;
}
```

#### 3. useMapStore
**Purpose**: Map entities and camera state

```typescript
interface MapMarker {
  position: { lat: number; lng: number; altitude: number };
  label: string;
  showLabel: boolean;
}

interface MapStore {
  markers: MapMarker[];
  cameraTarget: Map3DCameraProps | null;
  preventAutoFrame: boolean;
  setMarkers: (markers: MapMarker[]) => void;
  clearMarkers: () => void;
  setCameraTarget: (target: Map3DCameraProps | null) => void;
  setPreventAutoFrame: (prevent: boolean) => void;
}
```

#### 4. useUI
**Purpose**: UI component visibility

```typescript
interface UIStore {
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
  showSystemMessages: boolean;
  toggleShowSystemMessages: () => void;
}
```

---

## Key Components

### App.tsx - Main Orchestrator

**Responsibilities**:
- Initialize Google Maps libraries
- Manage map instance reference
- Provide context to all components
- React to map state changes
- Auto-frame markers when added

**Key useEffects**:
```typescript
// Effect 1: Instantiate Geocoder
useEffect(() => {
  if (geocodingLib) {
    setGeocoder(new geocodingLib.Geocoder());
  }
}, [geocodingLib]);

// Effect 2: Instantiate MapController
useEffect(() => {
  if (map && maps3dLib && elevationLib) {
    mapController.current = new MapController({ map, maps3dLib, elevationLib });
  }
}, [map, maps3dLib, elevationLib]);

// Effect 3: Render markers and auto-frame
useEffect(() => {
  if (!mapController.current) return;

  controller.clearMap();
  if (markers.length > 0) {
    controller.addMarkers(markers);
  }

  if (markers.length > 0 && !preventAutoFrame) {
    controller.frameEntities(markers, padding);
  }
}, [markers, padding, preventAutoFrame]);

// Effect 4: Handle camera target changes
useEffect(() => {
  if (cameraTarget && mapController.current) {
    mapController.current.flyTo(cameraTarget);
    setCameraTarget(null);
    useMapStore.getState().setPreventAutoFrame(false);
  }
}, [cameraTarget]);
```

### LiveAPIContext - Session Provider

**Provides to all components**:
- `connected: boolean` - Connection status
- `client: GenAILiveClient | null` - Client instance
- `connect()` - Start session
- `disconnect()` - End session
- `sendText(text: string)` - Send text input
- Map/places/geocoder references

### StreamingConsole - Conversation UI

**Features**:
- Real-time transcription display
- Interim vs final results
- System messages (tool calls, errors)
- Grounding sources display
- Auto-scroll to latest message

### ControlTray - Audio Controls

**Features**:
- Microphone mute/unmute
- Speaker volume control
- Connection status indicator
- Visual audio level meters

---

## AI Integration

### Gemini Live API Architecture

**Connection Lifecycle**:
```
1. connect() → Create WebSocket connection
2. Send setupMessage with config:
   - model: "gemini-2.5-flash-native-audio-preview-09-2025"
   - systemInstruction: Active persona prompt
   - tools: Tool definitions from itinerary-planner.ts
   - voice: Character name from persona
3. Listen for events:
   - setupComplete → Connection ready
   - audio → Incoming audio chunks
   - inputTranscription → User speech text
   - outputTranscription → AI response text
   - toolCall → AI requests tool execution
   - error → Handle errors
4. disconnect() → Close WebSocket
```

### Tool Call Handling

**Tool Definition** (`lib/tools/itinerary-planner.ts`):
```typescript
{
  name: 'calculateRoute',
  description: 'Calculates travel route...',
  parameters: {
    type: 'OBJECT',
    properties: {
      origin: { type: 'STRING', description: '...' },
      destination: { type: 'STRING', description: '...' },
      travelMode: { type: 'STRING', enum: ['DRIVE', 'WALK', ...] },
      waypoints: { type: 'ARRAY', items: { type: 'STRING' } },
      optimizeRoute: { type: 'BOOLEAN' }
    },
    required: ['origin', 'destination']
  },
  isEnabled: true,
  scheduling: FunctionResponseScheduling.INTERRUPT
}
```

**Tool Implementation** (`lib/tools/tool-registry.ts`):
```typescript
const calculateRouteImpl: ToolImplementation = async (args, context) => {
  // 1. Extract arguments
  const { origin, destination, travelMode, waypoints, optimizeRoute } = args;

  // 2. Call external API
  const routeResult = await calcRoute({ origin, destination, travelMode, waypoints, optimizeRoute });

  // 3. Generate AI recommendations
  const { activePersona } = useSettings.getState();
  const personaPrompt = personas[activePersona]?.prompt;
  const recommendations = await generateRouteRecommendations(request, routeResult, personaPrompt);

  // 4. Update map state
  const markers = await geocodeAndCreateMarkers(origin, destination, waypoints);
  useMapStore.getState().setMarkers(markers);
  useMapStore.getState().setCameraTarget(calculateCameraFromBounds(routeResult.bounds));

  // 5. Return formatted response to AI
  return `Route: ${routeResult.distance}, ${routeResult.duration}\n${recommendations}`;
};
```

---

## Map Integration

### Map Controller Pattern

**Purpose**: Decouple map operations from React components

**Interface**:
```typescript
class MapController {
  constructor(config: { map, maps3dLib, elevationLib });

  addMarkers(markers: MapMarker[]): void;
  clearMap(): void;
  flyTo(target: Map3DCameraProps): void;
  frameEntities(entities: Array<{ position }>, padding: number[]): void;
}
```

**Benefits**:
- Single source of truth for map operations
- Easy to test (mock controller)
- Imperative API for declarative React
- Encapsulates Google Maps API complexity

### Camera Positioning Algorithm

**lookAtWithPadding** (`lib/look-at.ts`):

1. **Calculate geographic center** of all entities
2. **Get elevation data** for center point
3. **Calculate bounding box** of all entities
4. **Compute required range** to fit all points
5. **Apply UI padding** (convert screen-space padding to geo-offset)
6. **Rotate offset** based on camera heading
7. **Return camera properties** (center, range, tilt, heading, roll)

---

## Audio System

### Architecture

```
Microphone Input → AudioRecorder → AudioWorklet (PCM Processor)
                                        ↓
                            PCM 16-bit mono 16kHz
                                        ↓
                        GenAILiveClient.sendRealtimeInput()
                                        ↓
                            Gemini Live API
                                        ↓
                        Audio chunks (base64 PCM)
                                        ↓
                            AudioStreamer
                                        ↓
            Web Audio API (AudioContext + AudioBuffer)
                                        ↓
                            Speaker Output
```

### AudioWorklet Advantages

- **Off main thread** - No UI blocking
- **Low latency** - Real-time processing
- **High performance** - Native audio processing

---

## Design Patterns

### 1. Provider Pattern
**Usage**: `LiveAPIContext.tsx`
**Purpose**: Share Gemini session across components without prop drilling

### 2. Custom Hooks
**Usage**: `use-live-api.ts`, `use-map-3d-camera-events.ts`
**Purpose**: Encapsulate complex logic, reusable across components

### 3. Tool Registry Pattern
**Usage**: `tool-registry.ts`
**Purpose**: Dynamic tool dispatch, easy to extend with new tools

### 4. Observer Pattern
**Usage**: Zustand stores
**Purpose**: Components auto-update when state changes

### 5. Factory Pattern
**Usage**: Map marker creation
**Purpose**: Consistent marker object structure

### 6. Singleton Pattern
**Usage**: `MapController` instance in App.tsx
**Purpose**: Single map controller for entire app

---

## Performance Considerations

### 1. Audio Streaming
- **AudioWorklet** for non-blocking audio processing
- **Queue management** prevents buffer underruns
- **Scheduled playback** eliminates audio gaps

### 2. Map Rendering
- **3D map lazy loading** - Only load when needed
- **Marker batching** - Update all markers at once
- **Camera animation** - Smooth transitions vs instant jumps

### 3. State Updates
- **Zustand** - Minimal re-renders (only subscribed components update)
- **useEffect dependencies** - Precise dependency arrays prevent unnecessary runs
- **Memoization** - useMemo for expensive calculations

### 4. API Calls
- **Debouncing** - Implemented in AudioRecorder for speech detection
- **Caching** - Geocoding results could be cached (future enhancement)
- **Batching** - Multiple place details fetched in parallel with Promise.allSettled

### 5. Bundle Size
- **Code splitting** - Dynamic imports for heavy libraries (future enhancement)
- **Tree shaking** - Vite removes unused code
- **Production build** - Minification and compression

---

## Future Enhancements

### Planned Improvements

1. **Offline Support**
   - Service Worker for caching
   - IndexedDB for offline conversation history
   - Cached map tiles

2. **Advanced Route Features**
   - Alternative routes display
   - Traffic layer integration
   - Real-time route updates

3. **Enhanced Personalization**
   - User preferences storage
   - Conversation history across sessions
   - Favorite locations

4. **Performance Optimizations**
   - React.lazy() for code splitting
   - Virtual scrolling for long conversations
   - WebAssembly for audio processing

5. **Testing**
   - Unit tests (Jest + React Testing Library)
   - Integration tests (Playwright)
   - E2E tests for critical flows

---

**For More Information**: See [DEVELOPMENT.md](./DEVELOPMENT.md) for contributing guidelines and [API_SETUP.md](./API_SETUP.md) for API configuration.
