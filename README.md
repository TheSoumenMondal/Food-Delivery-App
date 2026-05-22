# Food Delivery App

Expo React Native food delivery UI with onboarding and four main tabs.

## Tech stack

- Expo SDK 56
- Expo Router (Stack + Tabs)
- TypeScript
- `@expo/vector-icons`

## Run locally

```bash
bun install
bun start
```

## Navigation

```text
Get Started (index)  →  replace  →  Bottom Tabs
                                      ├── Home
                                      ├── Search
                                      ├── Orders
                                      └── Profile
```

## Project structure

```text
src/
  app/
    index.tsx           # Get Started onboarding
    (tabs)/             # Home, Search, Orders, Profile
  components/home/      # Home UI sections
  screens/
    onboarding/
    home/
    tabs/
  data/
  constants/
```

## Assumptions

- Mock onboarding — no login or auth persistence
- Food images load from Unsplash (network required)
