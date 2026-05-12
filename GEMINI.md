# Project: Labu (Relationship Game)
This is the main idea for the project.
`@./PLAN.md`

## Stack
- **Frontend:** React Native (Expo) with TypeScript
- **Backend:** Supabase (PostgreSQL + Realtime)
- **Styling:** Tailwind CSS (NativeWind) or Styled Components
- **Animations:** Lottie React Native

## Project Goals
Create a private, shared mobile app for two users (Me and Her) that acts as a "Shared Sanctuary." 

## Core Features to Implement
1. **The Labu Character:** A central 2D Lottie animation that glows.
2. **The Nudge (Realtime):** A button that sends a real-time event via Supabase to make the other person's phone vibrate and show a heart explosion.
3. **The Memory Jar:** A screen to fetch random photos/notes from Supabase Storage.
4. **Distance Meter:** Calculate and display the distance between two users based on lat/lng in the DB.

## Development Rules
- Use Functional Components and Hooks.
- Supabase logic should reside in `/lib/supabase.ts`.
- Use `EXPO_PUBLIC_` prefix for environment variables.
- Keep the UI minimalist, warm, and romantic (Pastels/Darks).

## Critical Commands
- `npx create-expo-app -t expo-template-blank-typescript .` to initialize.
- `npx expo install @supabase/supabase-js @react-native-async-storage/async-storage` for the backend.
- `npx expo start` to run the dev server.
-

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- ALWAYS read graphify-out/GRAPH_REPORT.md before reading any source files, running grep/glob searches, or answering codebase questions. The graph is your primary map of the codebase.
- IF graphify-out/wiki/index.md EXISTS, navigate it instead of reading raw files
- For cross-module "how does X relate to Y" questions, prefer `graphify query "<question>"`, `graphify path "<A>" "<B>"`, or `graphify explain "<concept>"` over grep — these traverse the graph's EXTRACTED + INFERRED edges instead of scanning files
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
