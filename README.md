# Netflix AI 🎬🤖

A full-featured Netflix clone with AI-powered movie recommendations, built with React, TypeScript, Redux Toolkit, and Firebase.

## Features

- **Authentication** — Email/password sign up & sign in via Firebase Auth
- **AI-Powered Search** — GPT-powered movie recommendations using OpenAI API
- **Movie Browsing** — Now Playing, Trending, Popular, Top Rated, and Upcoming categories
- **Movie Details** — Full movie info with cast, trailers, genres, and similar movies
- **Text Search** — Debounced search with real-time TMDB results
- **Watchlist** — Save movies to your personal watchlist (persisted in Firestore)
- **Responsive Design** — Fully responsive from mobile (320px) to desktop (1536px+)
- **Accessibility** — WCAG-compliant with keyboard navigation, ARIA labels, and screen reader support

## Tech Stack

| Category | Technology |
|----------|-----------|
| **Frontend** | React 18, TypeScript |
| **State Management** | Redux Toolkit |
| **Routing** | React Router v7 |
| **Styling** | Tailwind CSS |
| **Authentication** | Firebase Auth |
| **Database** | Cloud Firestore |
| **AI** | OpenAI GPT-3.5 |
| **Movie Data** | TMDB API |
| **Build Tool** | Vite |
| **Testing** | Vitest + React Testing Library |
| **CI/CD** | GitHub Actions |
| **Hosting** | Firebase Hosting |

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    React Application                      │
├─────────────────────────────────────────────────────────┤
│  Components (TSX)  │  Hooks (TS)  │  Redux Store (TS)   │
├─────────────────────────────────────────────────────────┤
│      React Router      │      Error Boundary             │
├─────────────────────────────────────────────────────────┤
│  Firebase Auth  │  Firestore  │  TMDB API  │  OpenAI   │
└─────────────────────────────────────────────────────────┘
```

### Key Architecture Decisions

- **Code Splitting** — Lazy loaded routes with React.lazy + Suspense
- **Protected Routes** — Auth-gated pages with ProtectedRoute component
- **Custom Hooks** — Data fetching hooks with built-in memoization (skip fetch if data exists)
- **Performance** — React.memo, useMemo, lazy loading images, chunked vendor bundles
- **Error Handling** — ErrorBoundary at app and route level, try/catch in all async operations

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
# Clone the repository
git clone https://github.com/riteshyaaa/Netflix-Ai.git
cd Netflix-Ai

# Install dependencies
npm install

# Copy environment file
cp .env.example .env
# Fill in your API keys (see .env.example for required variables)

# Start development server
npm run dev
```

### Environment Variables

| Variable | Description | Where to get it |
|----------|-------------|-----------------|
| `VITE_TMDB_TOKEN` | TMDB API Bearer token | [TMDB Settings](https://www.themoviedb.org/settings/api) |
| `VITE_FIREBASE_API_KEY` | Firebase API key | [Firebase Console](https://console.firebase.google.com) |
| `VITE_FIREBASE_AUTH_DOMAIN` | Firebase Auth domain | Firebase Console |
| `VITE_FIREBASE_PROJECT_ID` | Firebase project ID | Firebase Console |
| `VITE_FIREBASE_STORAGE_BUCKET` | Firebase storage bucket | Firebase Console |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Firebase messaging sender ID | Firebase Console |
| `VITE_FIREBASE_APP_ID` | Firebase app ID | Firebase Console |
| `VITE_FIREBASE_MEASUREMENT_ID` | Firebase measurement ID | Firebase Console |
| `VITE_OPENAI_API_KEY` | OpenAI API key | [OpenAI Platform](https://platform.openai.com/api-keys) |

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run test` | Run tests (single run) |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Run tests with coverage report |
| `npm run lint` | Run ESLint |

## Project Structure

```
Netflix-Ai/
├── .github/workflows/     # CI/CD pipeline
├── src/
│   ├── components/        # React components (.tsx)
│   │   ├── Body.tsx           # Router configuration
│   │   ├── Browse.tsx         # Main browse page
│   │   ├── Header.tsx         # Navigation with mobile menu
│   │   ├── Login.tsx          # Authentication form
│   │   ├── MovieCard.tsx      # Individual movie card
│   │   ├── MovieDetails.tsx   # Full movie detail page
│   │   ├── MovieList.tsx      # Horizontal scrolling list
│   │   ├── SearchPage.tsx     # Text-based search
│   │   ├── WatchlistPage.tsx  # User's saved movies
│   │   ├── GptSearchBar.tsx   # AI search input
│   │   ├── ErrorBoundary.tsx  # Error catching
│   │   ├── ProtectedRoute.tsx # Auth guard
│   │   └── Shimmer.tsx        # Loading skeletons
│   ├── hooks/             # Custom React hooks (.ts)
│   │   ├── useNowPlayingMovies.ts
│   │   ├── usePopularMovies.ts
│   │   ├── useTrendingMovies.ts
│   │   ├── useTopRatedMovies.ts
│   │   ├── useUpcomingMovies.ts
│   │   ├── useMovieTrailer.ts
│   │   ├── useSearchMovies.ts
│   │   └── useWatchlist.ts
│   ├── utils/             # Redux store & utilities (.ts)
│   │   ├── appStore.ts        # Redux store configuration
│   │   ├── moviesSlice.ts     # Movie state management
│   │   ├── userSlice.ts       # Auth state management
│   │   ├── gptSlice.ts        # GPT search state
│   │   ├── watchlistSlice.ts  # Watchlist state
│   │   ├── configLanguage.ts  # Language preference
│   │   ├── constants.ts       # App constants & API config
│   │   ├── firebase.ts        # Firebase initialization
│   │   ├── openai.ts          # OpenAI client
│   │   └── validate.ts        # Form validation
│   ├── types/             # TypeScript type definitions
│   │   └── movie.ts           # Movie, User, API types
│   ├── test/              # Test files
│   │   ├── validate.test.ts
│   │   ├── slices.test.ts
│   │   └── components.test.tsx
│   ├── App.tsx            # Root component
│   ├── main.tsx           # Entry point
│   └── index.css          # Global styles & Tailwind
├── .env.example           # Environment variable template
├── .gitignore             # Git ignore rules
├── index.html             # HTML entry point
├── package.json           # Dependencies & scripts
├── tailwind.config.js     # Tailwind configuration
├── tsconfig.json          # TypeScript configuration
├── vite.config.js         # Vite build configuration
└── CONTRIBUTING.md        # Contribution guidelines
```

## Testing

```bash
# Run all tests
npm run test

# Run with coverage
npm run test:coverage

# Run in watch mode during development
npm run test:watch
```

**Test coverage:**
- 57 tests across 3 test suites
- Unit tests for validation logic and Redux slices
- Component tests with React Testing Library
- Proper mocking of Firebase and external APIs

## Deployment

The project is configured for Firebase Hosting:

```bash
# Build the project
npm run build

# Deploy to Firebase
firebase deploy
```

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

## License

This project is for educational/portfolio purposes. Movie data provided by [TMDB](https://www.themoviedb.org/).
