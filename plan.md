# Implementation Plan - LinguaFixer

LinguaFixer is a multimedia language immersion platform that integrates AI-powered translation, live interpretation, YouTube-based learning, and cultural preservation.

## Scope Summary
- **Universal Multimodal Input:** Text/PDF/Image/Audio/Video processing for translation and summarization.
- **Live Pocket Interpreter:** Real-time audio streaming with speech detection and voice-over translation.
- **AI-Powered YouTube Hub:** Video streaming with dual subtitles and interactive vocabulary lookup.
- **Empathetic AI Tutor:** Post-quiz feedback with 2-sentence syntax breakdowns and a Triple-Context Matrix.
- **Cultural & Heritage Preservation:** Themed UI components and avatar profiles representing diverse cultures (e.g., Swahili, Habesha).
- **Rhythmic Creative Studio:** Gamified vocabulary learning using regional audio loops (Afrobeats/Amapiano) and kinetic typography.
- **Resilient Infrastructure:** Local data ledger for skill tracking and an Offline Emergency Mode (simulated/cached).

## Non-Goals
- Real-time backend AI processing (simulated using local AI models/mocked responses).
- True offline binary downloads (simulated via `localStorage`/Service Workers).
- Live server-side voice streaming (client-side only for this scope).

## Assumptions & Open Questions
- **Assumption:** Multimedia processing (PDF/Image/Video) will be simulated or use browser-native APIs (e.g., SpeechRecognition) where possible.
- **Assumption:** YouTube learning hub will use the YouTube IFrame API.
- **Open Question:** Do we need a specific set of initial languages, or should the UI be generic? (Defaulting to Swahili and Amharic for cultural focus).

## Affected Areas
- **Frontend (React/Vite):** Core UI, navigation, and state management.
- **Components:** Interactive video player, terminal interface, rhythmic canvas, and tutor overlays.
- **Hooks:** Speech recognition, audio playback, and persistence logic.

## Ordered Phases

### Phase 1: Foundation & Navigation
- Set up project routing (Dashboard, Terminal, Live Interpreter, YouTube Hub, Tutor, Creative Studio).
- Implement the "Smart Data Ledger" context to track skills (Reading, Listening, Writing, Speaking).
- **Owner:** frontend_engineer

### Phase 2: Multimodal Input Terminal & UI Identity
- Build the "Universal Multimodal Input Terminal" UI.
- Implement file upload simulation (PDF, Image, Audio) and split-screen translation view.
- Integrate cultural visual themes (Kanga/Habesha Kemis patterns) into the layout.
- **Owner:** frontend_engineer

### Phase 3: Live Pocket Interpreter & YouTube Hub
- Implement `LiveInterpreter` using `window.SpeechRecognition` (if available) or mock streaming.
- Build the `YouTubeLearningHub` with dual-subtitle overlays and video pause-on-click vocabulary extraction.
- **Owner:** frontend_engineer

### Phase 4: AI Tutor & Creative Studio
- Create the "Triple-Context Matrix" component for grammar breakdowns.
- Develop the "Rhythmic Creative Studio" using Web Audio API for loops and CSS/Canvas for kinetic typography.
- **Owner:** frontend_engineer

### Phase 5: Resilient Infrastructure & Polish
- Implement "Offline Emergency Mode" using `localStorage` caching of "Survival Kits".
- Refine animations, accessibility, and cultural avatar profiles.
- **Owner:** quick_fix_engineer

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — Build the core application shell, navigation, and Phase 1-2 features.
2. frontend_engineer — Implement complex Phase 3-4 interactive multimedia features.
3. quick_fix_engineer — Polish UI, handle offline mode logic, and finalize styles.

**Per-agent instructions:**

### 1. frontend_engineer
- **Phases:** 1, 2, 3, 4
- **Scope:** 
    - Create a multi-tab/routed layout for LinguaFixer.
    - Build the Multimodal Input Terminal (upload + split screen).
    - Implement the YouTube Learning Hub (video + dual subtitles).
    - Build the Live Interpreter (microphone toggle + scrolling captions).
    - Create the AI Tutor components (Matrix/Syntax breakdown).
    - Implement the Rhythmic Creative Studio (audio loops + kinetic text).
- **Files:** `src/App.tsx`, `src/components/*`, `src/hooks/*`
- **Depends on:** none
- **Acceptance criteria:** All major capability hubs are accessible and functional with interactive mock data.

### 2. quick_fix_engineer
- **Phases:** 5
- **Scope:**
    - Implement the "Offline Emergency Mode" toggle and local persistence for "Survival Kits".
    - Finalize cultural styling and avatar visuals.
    - Ensure responsive design across all tools.
- **Files:** `src/index.css`, `src/components/ui/*`
- **Depends on:** Phase 4
- **Acceptance criteria:** App works gracefully when simulated "offline", UI is polished and culturally representative.
