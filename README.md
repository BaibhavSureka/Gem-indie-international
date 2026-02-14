# 🗺️ AI Travel Assistant

> **An intelligent, voice-powered travel companion for exploring India and Southeast Asia**

A sophisticated React-based travel application that combines **Gemini Live API** for natural voice conversations with **Google Maps Platform** for immersive 3D visualization. Features multiple AI personas specialized in local guidance, spiritual tourism, and cultural heritage.

![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)
![React](https://img.shields.io/badge/react-18.3.1-61dafb.svg)
![TypeScript](https://img.shields.io/badge/typescript-5.7.3-3178c6.svg)

---

## 📋 Table of Contents

- [Features](#-features)
- [Demo](#-demo)
- [Prerequisites](#-prerequisites)
- [Quick Start](#-quick-start)
- [AI Personas](#-ai-personas)
- [Architecture](#-architecture)
- [Documentation](#-documentation)
- [Usage Examples](#-usage-examples)
- [Configuration](#-configuration)
- [Troubleshooting](#-troubleshooting)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

### 🎙️ **Voice-Powered Conversations**
- **Real-time audio streaming** with Gemini Live API
- **Bidirectional conversation** - speak naturally, get spoken responses
- **Multi-language support** - Auto-detects and responds in user's language
- **Live transcription** - See what you and the AI are saying in real-time

### 🧠 **Four Specialized AI Personas**
1. **Prakash, the Local Travel Guide** 🚕
   - Practical transportation and accommodation advice
   - Budget-conscious recommendations
   - Street-smart tips and scam warnings

2. **Ananda, the Spiritual Guide** 🕉️
   - Temple etiquette and ritual guidance
   - Sanskrit mantras and spiritual teachings
   - Sacred site significance and pilgrimage routes

3. **Professor Meera Sharma, the Cultural Historian** 🏛️
   - Architectural analysis and historical context
   - UNESCO heritage site deep-dives
   - Festival origins and cultural traditions

4. **ClueMaster Cory, the Scavenger Hunt Creator** 🎯
   - Interactive location-based games
   - Creative riddles and clues
   - Fun exploration challenges

### 🛣️ **Intelligent Route Planning**
- **Multi-stop itineraries** with waypoint optimization
- **Multiple travel modes**: Drive, Walk, Bicycle, Transit, Two-Wheeler
- **AI-powered recommendations** - Context-aware travel tips from active persona
- **Visual route display** - 3D map visualization with start/end markers
- **Accurate distance & duration** - Real-time calculations via Google Directions API

### 🗺️ **Photorealistic 3D Maps**
- **Immersive 3D visualization** of locations using Google Maps 3D
- **Smooth camera animations** - Fly-to transitions and auto-framing
- **Interactive markers** - Labeled points of interest
- **Satellite imagery** - See real-world terrain and buildings
- **Default view**: Gateway of India, Mumbai

### 🔍 **Grounding with Google Maps**
- **Real-time place data** - Current hours, ratings, reviews
- **Smart place discovery** - AI finds relevant locations
- **Rich place details** - Photos, addresses, contact info
- **Context-aware responses** - Answers grounded in actual map data

---

## 🎬 Demo

**Live App**: Once running, access at `http://localhost:3000`

**Key Interactions**:
```
User: "What's the best way to travel from Delhi to Agra?"
Prakash: [Calculates route, provides train vs car comparison, budget tips]

User: "Tell me about the spiritual significance of Varanasi"
Ananda: [Explains Kashi's importance, shares Sanskrit verses, temple guidance]

User: "Show me the route from Taj Mahal to Red Fort with a stop at Humayun's Tomb"
App: [Displays 3D route with 3 markers, AI provides historical context]
```

---

## 📦 Prerequisites

Before you begin, ensure you have:

- **Node.js** >= 18.x ([Download](https://nodejs.org/))
- **npm** >= 9.x (comes with Node.js)
- **Google Cloud Account** with billing enabled
- **API Keys** from Google Cloud Console

### Required Google Cloud APIs

You must enable these APIs in your Google Cloud project:

1. **Gemini API** (Generative Language API)
2. **Google Maps JavaScript API**
3. **Geocoding API**
4. **Places API (New)**
5. **Directions API**
6. **Maps Elevation API**
7. **Maps Grounding API**

📚 **See [API_SETUP.md](./docs/API_SETUP.md) for detailed setup instructions**

---

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd TravelAssistant
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure API Keys

Create a `.env.local` file in the project root:

```env
API_KEY=your_google_api_key_here
```

**Also update** `App.tsx` (line 253) with your API key:

```typescript
<APIProvider
  version={'alpha'}
  apiKey={'YOUR_API_KEY_HERE'}  // Replace this
  solutionChannel={"gmp_aistudio_itineraryapplet_v1.0.0"}>
  <AppComponent />
</APIProvider>
```

> ⚠️ **Important**: Never commit API keys to version control. Add `.env.local` to `.gitignore`.

### 4. Start Development Server

```bash
npm run dev
```

The app will be available at **http://localhost:3000**

### 5. Build for Production

```bash
npm run build
npm run preview  # Preview production build
```

---

## 🎭 AI Personas

Switch between personas to get different perspectives on your travel queries:

### 🚕 Prakash - Local Travel Guide
**Voice**: Charon (Informative, Lower pitch)
**Best for**: Practical travel planning, budget advice, transportation

**Example queries**:
- "How much does a train from Delhi to Agra cost?"
- "What's a safe area to stay in Mumbai?"
- "Are there any common tourist scams I should know about?"

### 🕉️ Ananda - Spiritual Guide
**Voice**: Despina (Smooth, Middle pitch)
**Best for**: Temple visits, religious ceremonies, spiritual context

**Example queries**:
- "What's the proper way to visit the Golden Temple?"
- "Teach me a Sanskrit prayer for safe travels"
- "When is the best time to visit Vaishno Devi?"

### 🏛️ Professor Meera Sharma - Cultural Historian
**Voice**: Aoede (Breezy, Middle pitch)
**Best for**: Historical sites, architecture, cultural education

**Example queries**:
- "Explain the architectural style of the Taj Mahal"
- "What dynasty built the Red Fort?"
- "Tell me about the history of Hampi"

### 🎯 ClueMaster Cory - Scavenger Hunt
**Voice**: Puck (Upbeat, Middle pitch)
**Best for**: Fun exploration, games, riddles

**Example queries**:
- "Create a scavenger hunt in Jaipur"
- "Give me a riddle about a famous Mumbai landmark"

📚 **See [PERSONAS.md](./docs/PERSONAS.md) for detailed persona documentation**

---

## 🏗️ Architecture

### Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18.3 + TypeScript 5.7 |
| **State Management** | Zustand 5.0 |
| **AI Integration** | Gemini Live API, @google/genai SDK |
| **Maps** | Google Maps Platform (3D, Places, Directions) |
| **Audio** | Web Audio API + AudioWorklets |
| **Build Tool** | Vite 6.4 |
| **Styling** | CSS3 with CSS Variables |

### Project Structure

```
TravelAssistant/
├── components/           # React UI components
│   ├── map-3d/          # 3D Map wrapper components
│   ├── streaming-console/# Conversation UI
│   ├── Sidebar.tsx      # Settings and controls
│   └── ControlTray.tsx  # Mic/audio controls
├── contexts/            # React contexts
│   └── LiveAPIContext.tsx
├── hooks/               # Custom React hooks
│   └── use-live-api.ts  # Gemini Live integration
├── lib/                 # Core libraries
│   ├── constants.ts     # Persona prompts, configs
│   ├── state.ts         # Zustand stores
│   ├── routes-api.ts    # Route calculation utilities
│   ├── maps-grounding.ts# Maps grounding helper
│   ├── map-controller.ts# Map interaction abstraction
│   ├── tools/           # AI function calling tools
│   │   ├── itinerary-planner.ts
│   │   └── tool-registry.ts
│   └── audio/           # Audio processing
├── docs/                # Documentation
├── App.tsx             # Main app component
└── index.tsx           # Entry point
```

📚 **See [ARCHITECTURE.md](./docs/ARCHITECTURE.md) for detailed architecture documentation**

---

## 📖 Documentation

Comprehensive documentation is available in the `/docs` folder:

- **[API_SETUP.md](./docs/API_SETUP.md)** - Google Cloud API configuration
- **[PERSONAS.md](./docs/PERSONAS.md)** - Detailed persona guide
- **[ARCHITECTURE.md](./docs/ARCHITECTURE.md)** - System architecture deep-dive
- **[DEVELOPMENT.md](./docs/DEVELOPMENT.md)** - Developer guide and contributing

---

## 💡 Usage Examples

### Route Planning

```typescript
// User asks via voice or text:
"What's the distance from Taj Mahal to Red Fort?"

// The AI will:
1. Call the calculateRoute tool
2. Fetch distance (233 km) and duration (4h 15m)
3. Generate persona-specific recommendations
4. Display route on 3D map with markers
5. Respond with travel tips
```

### Multi-Stop Itinerary

```typescript
// User asks:
"Plan a route from Mumbai Gateway to Taj Hotel via Marine Drive"

// The AI will:
1. Calculate optimized multi-stop route
2. Place 3 markers on map
3. Frame camera to show entire route
4. Provide recommendations for each stop
```

### Place Discovery

```typescript
// User asks:
"Find vegetarian restaurants near Connaught Place"

// The AI will:
1. Use mapsGrounding tool
2. Search Google Maps for relevant places
3. Display top 3 results with ratings/reviews
4. Place markers on map
5. Suggest follow-up questions
```

---

## ⚙️ Configuration

### Environment Variables

```env
# .env.local
API_KEY=your_google_api_key
```

### Persona Configuration

Edit `lib/constants.ts` to customize persona prompts:

```typescript
export const LOCAL_TRAVEL_GUIDE_PROMPT = `
### **Persona & Goal**
You are Prakash, a local travel guide...
[Customize personality, tone, knowledge domains]
`;
```

### Default Map Location

Edit `App.tsx` (lines 43-53):

```typescript
const INITIAL_VIEW_PROPS = {
  center: {
    lat: 18.9220,  // Latitude
    lng: 72.8347,  // Longitude
    altitude: 1000
  },
  range: 3000,
  heading: 0,
  tilt: 30,
  roll: 0
};
```

### Travel Modes

Supported modes in `calculateRoute` tool:
- `DRIVE` - Car/taxi
- `WALK` - Walking directions
- `BICYCLE` - Cycling routes
- `TRANSIT` - Public transportation
- `TWO_WHEELER` - Scooter/motorcycle

---

## 🐛 Troubleshooting

### Common Issues

**Map not loading**
- Verify API key in both `.env.local` and `App.tsx`
- Check that Maps JavaScript API is enabled in Google Cloud Console
- Clear browser cache and reload

**Audio not working**
- Grant microphone permissions in browser
- Check browser console for audio errors
- Ensure HTTPS (or localhost for dev)

**Route calculation fails**
- Verify Directions API is enabled
- Check API key has no restrictions blocking Directions API
- Ensure origin/destination are valid locations

**Build errors**
```bash
# Clear node modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

**Quota exceeded errors**
- Check API quota limits in Google Cloud Console
- Consider setting up quota alerts
- Upgrade to paid tier if needed

---

## 🤝 Contributing

We welcome contributions! Please see [DEVELOPMENT.md](./docs/DEVELOPMENT.md) for:

- Code style guidelines
- Testing procedures
- Pull request process
- Development workflow

### Quick Contribution Guide

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the Apache License 2.0 - see the [LICENSE](LICENSE) file for details.

```
Copyright 2024 Google LLC

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
```

---

## ⚠️ Important Notes

**Sample Application Disclaimer**

This sample app is for illustration only. It uses both Gemini (including Grounding with Google Maps) and Google Maps Platform services. It is your responsibility to review the relevant Terms of Service applicable to your region, and you must confirm that your integration will comply with those terms. This sample app may show products or functionality that are not available in your region under the Terms of Service for that region.

**API Key Security**

- Never commit API keys to version control
- Use environment variables for sensitive data
- Restrict API keys to specific services in Google Cloud Console
- Monitor API usage regularly

**Production Readiness**

This is a demo/sample application. Before deploying to production:
- Implement proper authentication
- Add rate limiting
- Set up monitoring and logging
- Review and harden security
- Add comprehensive error handling

---

## 🌟 Acknowledgments

- **Google Maps Platform** for 3D Maps and grounding capabilities
- **Google Gemini** for advanced AI conversation
- **React Google Maps** (@vis.gl/react-google-maps) for React integration
- **Zustand** for elegant state management

---

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/your-repo/issues)
- **Discussions**: [GitHub Discussions](https://github.com/your-repo/discussions)
- **Google Maps Platform**: [Support Portal](https://developers.google.com/maps/support)
- **Gemini API**: [Documentation](https://ai.google.dev/docs)

---

**Built with ❤️ for travelers exploring India and Southeast Asia**
