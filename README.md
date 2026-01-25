# React Practice Suite

A comprehensive React coding practice platform built with Next.js 14, TypeScript, and Material-UI. Practice real-world interview challenges with an integrated code editor, test runner, and instant feedback system.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **UI Library:** Material-UI (MUI)
- **Code Editor:** Monaco Editor (VS Code editor)
- **Styling:** CSS Modules + MUI Theme
- **Package Manager:** pnpm

## Quick Start

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Open browser
http://localhost:3000
```

## Implemented Challenge Sets

### 1. React Interview Essentials (10 challenges)
The most common React coding challenges for frontend interviews covering state management, data fetching, forms, and modern React patterns.

[View detailed descriptions →](src/data/coding-challenges/react-interview-essentials/README.md)

**Categories:**
- State & CRUD (To-Do list, Modal dialogs)
- List Operations (Search filter, Sorting)
- Data Fetching (API calls, Debouncing)
- Forms & Validation
- Advanced Patterns (Context API, Custom Hooks)
- Refactoring & Debugging

### 2. API Response Data Manipulation (8 challenges)
Master data transformation, aggregation, sorting, enrichment, and error handling patterns for API responses.

[View detailed descriptions →](src/data/coding-challenges/api-manipulation/README.md)

**Categories:**
- Transform (Normalization, Data structures)
- Aggregate (Grouping, Calculations)
- Sort + Paginate (Cursor-based pagination)
- Enrich (Data joins, Relations)
- Format (i18n, Currency, Dates)
- Errors/Edges (Error handling, Fallbacks)
- Async Sequencing (Dependent fetches)
- React Timing (useEffect, Dependencies)

## Project Structure

```
├── src/
│   ├── app/
│   │   └── dashboard/
│   │       ├── coding-practice/        # Challenge browser & editor UI
│   │       └── practice-sessions/      # Practice session tracking
│   ├── components/
│   │   └── dashboard/
│   │       └── coding-practice/        # ChallengeEditor, TestResults
│   ├── data/
│   │   └── coding-challenges/          # Challenge implementations
│   │       ├── react-interview-essentials/  # 10 React interview challenges
│   │       └── api-manipulation/            # 8 API manipulation challenges
│   └── types/
│       └── coding-challenge.ts         # TypeScript types
└── public/
    └── data/
        └── coding-challenges/          # Challenge metadata JSON
            ├── react-interview-essentials.json
            └── api-manipulation.json
```

## Features

- **Interactive Code Editor:** Monaco-powered editor with syntax highlighting and IntelliSense
- **Test Runner:** Built-in test execution with instant feedback
- **Challenge Browser:** Browse challenges by topic and difficulty
- **Progress Tracking:** Track completed challenges and practice sessions
- **TypeScript Support:** Full TypeScript integration with type checking

## Adding New Challenges

1. Create challenge implementation in `src/data/coding-challenges/{topic}/{challenge-id}.ts`
2. Add challenge metadata to `public/data/coding-challenges/{topic}.json`
3. Include starter code, solution, and test cases
4. Update topic README with challenge description

## License

Licensed under MIT
