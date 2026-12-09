# Think and Tap — Expo

React Native (Expo) port of the Think and Tap quiz. Runs on web, iOS and Android from one codebase.

```bash
npm install
cp .env.example .env      # point EXPO_PUBLIC_API_BASE at the backend
npm run web               # http://localhost:8081
npm run export:web        # static site in dist/, ready to host
```

## Layout

```
App.tsx           app state + which screen to show, loads the Knowledge fonts
src/screens/      one file per screen: landing-page, instructions, category, question, end, profile
src/ui/atoms     Text, Stack, Space, Button, TextField — indivisible elements
src/ui/modules   Screen, TimerBar, option lists — assembled from atoms
src/game.ts       timer length, tap order and what gets sent on timeout
src/api.ts        backend calls and the shapes of its replies
src/theme.ts      colors and font family names
```

The Vite version in the parent folder is untouched.
