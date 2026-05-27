# Contributing to Netflix AI

Thank you for considering contributing to Netflix AI! This document provides guidelines and instructions for contributing.

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm 9+ installed
- A TMDB API account ([get one here](https://www.themoviedb.org/settings/api))
- A Firebase project ([create one here](https://console.firebase.google.com))
- (Optional) An OpenAI API key for GPT Search feature

### Setup

1. **Fork and clone the repository:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/Netflix-Ai.git
   cd Netflix-Ai
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment file:**
   ```bash
   cp .env.example .env
   ```
   Fill in your API keys in the `.env` file.

4. **Start development server:**
   ```bash
   npm run dev
   ```

5. **Run tests:**
   ```bash
   npm run test
   ```

## Development Workflow

### Branch Naming

- `feature/` - New features (e.g., `feature/user-profiles`)
- `fix/` - Bug fixes (e.g., `fix/login-redirect`)
- `refactor/` - Code refactoring (e.g., `refactor/hooks-optimization`)
- `docs/` - Documentation changes (e.g., `docs/api-readme`)

### Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add user profile page
fix: resolve login redirect loop
refactor: optimize movie list rendering
docs: update README with setup instructions
test: add unit tests for validate utility
style: fix spacing in header component
```

### Pull Request Process

1. Create a feature branch from `main`
2. Make your changes with clear, focused commits
3. Ensure all tests pass (`npm run test`)
4. Ensure the build succeeds (`npm run build`)
5. Run the linter (`npm run lint`)
6. Create a PR with a clear description of changes

## Code Standards

### TypeScript

- All new files must be TypeScript (`.ts` / `.tsx`)
- Use proper type definitions — avoid `any` where possible
- Export types from `src/types/` for shared interfaces

### Component Guidelines

- Use `React.FC` for functional components
- Use `React.memo()` for presentational components
- Add `displayName` to all memoized components
- Define prop interfaces above the component

### Styling

- Use Tailwind CSS utility classes
- Follow mobile-first responsive design
- Add `aria-label` to all interactive elements
- Support keyboard navigation

### Testing

- Write tests for all new utilities and Redux slices
- Write component tests for new UI components
- Keep tests in `src/test/` directory
- Mock external dependencies (Firebase, API calls)

## Project Structure

```
src/
├── components/     # React components (.tsx)
├── hooks/          # Custom hooks (.ts)
├── types/          # TypeScript type definitions
├── utils/          # Redux slices, constants, configs (.ts)
├── test/           # Test files
├── App.tsx         # Root component
├── main.tsx        # Entry point
└── index.css       # Global styles
```

## Questions?

Open an issue or reach out to the maintainers.
