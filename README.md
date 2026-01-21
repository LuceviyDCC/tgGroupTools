# TG Group Finder (Expo Router)

Two-tab native app for discovering Telegram groups: browse by category or ask the chat assistant for recommendations. The app uses Expo Router, TypeScript, local mock data, and a local recommendation engine with a clean extension point for a real AI API.

## Features

- Groups tab: search + category filters + Telegram deep links.
- Chat tab: conversational UI + structured recommendations + tap to open.
- Local recommender: keyword matching with weighted scoring.
- AI placeholder: configurable endpoint via environment variables.

## Project structure

```
app/
  (tabs)/
    groups.tsx
    chat.tsx
    _layout.tsx
  _layout.tsx
components/
  GroupCard.tsx
  CategoryChips.tsx
  ChatMessageBubble.tsx
  RecommendedGroupList.tsx
data/
  groups.ts
services/
  tgLinking.ts
  recommend.ts
  ai.ts
types/
  index.ts
```

## Run locally

1. Install dependencies

   ```bash
   npm install
   ```

2. Start Expo

   ```bash
   npx expo start
   ```

## Optional AI endpoint

Set an endpoint if you want to replace the local recommender:

```
EXPO_PUBLIC_AI_ENDPOINT=https://your-api.example.com/recommend
EXPO_PUBLIC_AI_API_KEY=your_api_key
```

Do not ship real keys in the client. Use a backend proxy for production.
