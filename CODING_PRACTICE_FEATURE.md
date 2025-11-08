# Coding Practice Feature

## Overview

The Coding Practice feature provides an interactive learning environment where users can solve coding challenges with a live code editor, instant feedback, and test validation. Built with Sandpack (CodeSandbox's editor) and integrated into the existing React Practice Suite.

## Architecture

### 3-Level Navigation Structure

```
1. Topics Table (/dashboard/coding-practice)
   └─> 2. Challenges Table (/dashboard/coding-practice/[topicId])
       └─> 3. Challenge Page (/dashboard/coding-practice/[topicId]/[challengeId])
```

### File Structure

```
src/
├── types/
│   └── coding-challenge.ts              # TypeScript definitions
├── app/dashboard/coding-practice/
│   ├── page.tsx                         # Topics table (parent)
│   └── [topicId]/
│       ├── page.tsx                     # Challenges table (child)
│       └── [challengeId]/
│           └── page.tsx                 # Challenge interactive page
├── components/dashboard/coding-practice/
│   ├── ChallengeEditor.tsx              # Sandpack wrapper with localStorage
│   ├── TestResults.tsx                  # Test results display component
│   └── ChallengeLayout.tsx              # Challenge page layout wrapper
└── data/coding-challenges/
    └── [topicId]/
        └── [challengeId].ts             # Individual challenge configs

public/data/coding-challenges/
└── [topicId].json                       # Topic metadata & challenge list
```

## Key Features

### 1. Live Code Editor (Sandpack)
- Real-time TypeScript/React code editing
- Live preview with instant updates
- Syntax highlighting and error detection
- Split view: code editor + preview pane

### 2. Test Validation System
- "Run Tests" button executes test cases
- Visual pass/fail indicators with detailed feedback
- Shows expected vs actual values on failures
- Success celebration when all tests pass

### 3. Progress Persistence
- Code changes saved to `localStorage` automatically
- Key format: `coding-challenge:{challengeId}`
- Survives page refreshes and navigation
- "Reset Challenge" button clears saved state

### 4. Category System
- Each topic has predefined categories
- Filter challenges by category
- Sort by difficulty, category, or default order
- Visual chips for category and difficulty

### 5. Hints System
- Collapsible hints section
- Progressive guidance without spoiling solutions
- 2-3 hints per challenge

## Current Topics & Categories

### API Response Data Manipulation

**Categories:**
1. **Transform** - map/filter/reduce, shape conversion, normalization (byId, ids)
2. **Aggregate** - groupBy, counts, totals, date buckets
3. **Sort + Paginate** - stable comparators, cursor/page patterns
4. **Enrich** - join related datasets by ID; handle missing relations
5. **Format** - currency/time/duration; i18n-aware formatting
6. **Errors/Edges** - empty responses, partial data, bad status; graceful UI states
7. **Async Sequencing** - dependent fetches, racing vs queuing, caching stub
8. **React Timing** - render vs effect, micro/macro tasks, dependency management

**Seed Challenges:**
- `transform-01` - Normalize User List (medium)
- `aggregate-01` - Group Transactions by Date (medium)
- `sort-paginate-01` - Cursor-Based Pagination (hard)
- `enrich-01` - Join Users with Posts (medium)
- `format-01` - Format Prices and Dates (easy)
- `errors-01` - Handle API Errors Gracefully (medium)
- `async-01` - Sequential Dependent Fetches (hard)
- `react-timing-01` - Fix Infinite Render Loop (medium)

## Technical Implementation

### Dependencies Added
```json
{
  "@codesandbox/sandpack-react": "^2.13.0"
}
```

### Navigation Integration
- Added to `src/paths.ts`: `codingPractice: "/dashboard/coding-practice"`
- Added to `src/components/dashboard/layout/config.ts` with "code" icon
- Added `CodeIcon` import to `nav-icons.tsx`

### Type Definitions

```typescript
// src/types/coding-challenge.ts
export type ChallengeCategory = {
  id: string;
  title: string;
  description: string; // Used by AI agents to generate more challenges
};

export type CodingChallenge = {
  id: string;
  title: string;
  categoryId: string;
  difficulty: "easy" | "medium" | "hard";
  description: string;
  tags?: string[];
};

export type ChallengeConfig = {
  id: string;
  title: string;
  description: string;
  difficulty: "easy" | "medium" | "hard";
  initialCode: string;      // Broken code with TODO comments
  solution: string;          // Working solution
  testCases: TestCase[];     // Validation tests
  hints?: string[];          // Progressive hints
};
```

## Changes Made

### Modified Files (4)
1. `src/paths.ts` - Added `codingPractice` path
2. `src/components/dashboard/layout/config.ts` - Added nav item
3. `src/components/dashboard/layout/nav-icons.tsx` - Added Code icon
4. `package.json` - Added Sandpack dependency

### Created Files (19)
- 1 type definition file
- 3 page components
- 3 reusable components
- 1 topic metadata JSON
- 8 challenge configuration files
- Updated package.json

## Installation & Setup

```bash
# Install dependencies (this project uses pnpm)
pnpm install

# Start development server
pnpm dev

# Navigate to: http://localhost:3000/dashboard/coding-practice
```

## Usage Guide

### For Users
1. Navigate to **Dashboard → Coding Practice**
2. Select a topic from the Topics table
3. Choose a challenge from the Challenges table
4. Complete the TODO comments in the code editor
5. Click "Run Tests" to validate your solution
6. Use "Show Hints" if you get stuck
7. Click "Reset Challenge" to start over

### For Developers

#### Adding a New Challenge to an Existing Topic

1. **Create the challenge file:**
   ```bash
   # Example: Adding a new transform challenge
   touch src/data/coding-challenges/api-manipulation/transform-02.ts
   ```

2. **Define the challenge config:**
   ```typescript
   import type { ChallengeConfig } from "@/types/coding-challenge";

   export const challengeConfig: ChallengeConfig = {
     id: "transform-02",
     title: "Your Challenge Title",
     description: "Brief description of what the user needs to accomplish",
     difficulty: "medium",
     initialCode: `import React from 'react';

   // TODO: Complete the implementation
   function yourFunction() {
     return null;
   }

   export default function App() {
     return <div>Your UI</div>;
   }`,
     solution: `// Your working solution`,
     testCases: [
       {
         description: "Should do X",
         expected: "expected value",
       },
     ],
     hints: [
       "Hint 1: Consider using Array.map()",
       "Hint 2: Remember to handle edge cases",
     ],
   };
   ```

3. **Update the topic JSON:**
   ```json
   // public/data/coding-challenges/api-manipulation.json
   {
     "challenges": [
       // ... existing challenges
       {
         "id": "transform-02",
         "title": "Your Challenge Title",
         "categoryId": "transform",
         "difficulty": "medium",
         "description": "Brief description",
         "tags": ["array", "map", "transform"]
       }
     ]
   }
   ```

4. **Update totalChallenges count** in the topic JSON and topics array in `page.tsx`

#### Adding a New Topic

1. **Create topic directory:**
   ```bash
   mkdir -p src/data/coding-challenges/new-topic
   mkdir -p public/data/coding-challenges
   ```

2. **Create topic metadata JSON:**
   ```json
   // public/data/coding-challenges/new-topic.json
   {
     "id": "new-topic",
     "title": "Your Topic Title",
     "description": "Topic description",
     "totalChallenges": 0,
     "categories": [
       {
         "id": "category-1",
         "title": "Category Name",
         "description": "Detailed description for AI agents"
       }
     ],
     "challenges": []
   }
   ```

3. **Add topic to topics array:**
   ```typescript
   // src/app/dashboard/coding-practice/page.tsx
   const topics: CodingTopic[] = [
     // ... existing topics
     {
       id: "new-topic",
       title: "Your Topic Title",
       description: "Topic description",
       totalChallenges: 0,
       categories: [],
       challenges: [],
     },
   ];
   ```

4. **Create challenges** following the "Adding a New Challenge" steps above

## Best Practices

### Challenge Design
- **Keep it focused**: One concept per challenge
- **Use TODO comments**: Guide users to the exact lines that need work
- **Provide context**: Include realistic data and scenarios
- **Test thoroughly**: Include edge cases in test cases
- **Progressive difficulty**: Start easy, build complexity

### Code Quality
- **Reuse components**: Leverage existing MUI components
- **Type everything**: Full TypeScript coverage
- **Keep it DRY**: Centralize shared logic
- **Minimal boilerplate**: Challenges should be 50-150 lines max

### Test Cases
- **Be specific**: Clear descriptions of what's being tested
- **Cover edge cases**: Empty arrays, null values, missing data
- **Provide feedback**: Include expected vs actual values
- **3-5 tests**: Enough to validate without overwhelming

### Hints
- **Progressive disclosure**: Start general, get specific
- **Don't spoil**: Guide thinking, don't give answers
- **Link concepts**: Reference relevant APIs or patterns
- **2-3 hints max**: Keep it concise

## Troubleshooting

### Challenge not loading
- Check file path matches: `src/data/coding-challenges/[topicId]/[challengeId].ts`
- Verify challenge is listed in topic JSON
- Check browser console for import errors

### Tests not running
- Ensure `testCases` array is defined in challenge config
- Check that test descriptions are unique
- Verify test logic in challenge page component

### Code not persisting
- Check localStorage key format: `coding-challenge:{challengeId}`
- Verify browser allows localStorage
- Check for localStorage quota errors

### Sandpack errors
- Ensure React/TypeScript syntax is valid
- Check that all imports are available
- Verify Sandpack version compatibility

## Future Enhancements

### Potential Features
- [ ] Solution reveal button (show working code)
- [ ] Progress tracking across challenges
- [ ] Leaderboard/completion stats
- [ ] Code diff view (compare user code to solution)
- [ ] Export/share solutions
- [ ] AI-powered hints based on user's code
- [ ] Multi-file challenges (components, utils, tests)
- [ ] Custom test runner with better validation
- [ ] Video explanations for challenges
- [ ] Community-submitted challenges

### Scalability Considerations
- Consider database for challenges (currently file-based)
- Add challenge versioning for updates
- Implement challenge difficulty ratings from users
- Add analytics for completion rates
- Consider CDN for Sandpack assets

---

## 🤖 AI Agent Instructions: Creating New Challenges

### Prompt Template for AI Agents

When asked to create a new coding challenge, follow this template:

```
Create a new coding challenge for the [TOPIC] topic in the [CATEGORY] category.

Requirements:
1. Challenge ID: [category]-[number] (e.g., "transform-03")
2. Difficulty: [easy/medium/hard]
3. Title: Clear, action-oriented (e.g., "Flatten Nested Array")
4. Description: One sentence explaining the goal
5. Initial code: Include TODO comments at exact implementation points
6. Solution: Working, production-quality code
7. Test cases: 3-5 tests covering happy path and edge cases
8. Hints: 2-3 progressive hints without spoiling the solution
9. Tags: 2-4 relevant tags for searchability

Category descriptions (use these to inform challenge design):
- Transform: Apply map/filter/reduce operations; convert data shapes; normalize to byId/ids patterns for efficient lookups
- Aggregate: Group data by keys, calculate counts and totals, create date-based buckets for time-series analysis
- Sort + Paginate: Implement stable sorting with custom comparators, cursor-based and page-based pagination patterns
- Enrich: Join related datasets by ID references, handle missing relations gracefully, denormalize nested data
- Format: Format currency with locale support, handle time/duration display, implement i18n-aware formatting
- Errors/Edges: Handle empty responses, partial data, bad status codes; implement graceful UI states and fallbacks
- Async Sequencing: Manage dependent fetches, implement racing vs queuing strategies, add basic caching mechanisms
- React Timing: Understand render vs effect timing, handle micro/macro tasks, avoid infinite loops and race conditions

Code style:
- TypeScript with explicit types
- React functional components
- Inline styles (no external CSS)
- Self-contained (no external dependencies beyond React)
- 50-150 lines of code
- Clear variable names
- Comments only for TODOs

File structure:
1. Create: src/data/coding-challenges/[topicId]/[challengeId].ts
2. Update: public/data/coding-challenges/[topicId].json (add challenge to array)
3. Update: totalChallenges count in JSON and page.tsx

Example challenge structure:
```typescript
import type { ChallengeConfig } from "@/types/coding-challenge";

export const challengeConfig: ChallengeConfig = {
  id: "category-number",
  title: "Action-Oriented Title",
  description: "One clear sentence about what to accomplish",
  difficulty: "medium",
  initialCode: \`import React from 'react';

// Sample data
const data = [...];

function targetFunction() {
  // TODO: Implement the core logic here
  return null;
}

export default function App() {
  const result = targetFunction();
  
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Challenge Title</h2>
      {/* TODO: Display the result */}
    </div>
  );
}\`,
  solution: \`// Complete working solution\`,
  testCases: [
    {
      description: "Should handle normal case",
      expected: "expected value",
    },
    {
      description: "Should handle edge case (empty input)",
      expected: "fallback value",
    },
    {
      description: "Should handle another scenario",
      expected: true,
    },
  ],
  hints: [
    "Consider using Array.method() for this operation",
    "Remember to handle the edge case when data is empty",
    "The solution can be achieved in 3-5 lines using built-in methods",
  ],
};
```

Validation checklist:
- [ ] Challenge ID follows naming convention
- [ ] Initial code has clear TODO comments
- [ ] Solution code works and is well-structured
- [ ] Test cases cover happy path + edge cases
- [ ] Hints are progressive and don't spoil solution
- [ ] Code is self-contained and runs in Sandpack
- [ ] TypeScript types are explicit
- [ ] UI displays results clearly
- [ ] Challenge is added to topic JSON
- [ ] totalChallenges count is updated
```

### Quick Command for AI Agents

```bash
# Generate a new challenge
AI: Create a [difficulty] challenge for [topic] in the [category] category about [concept].
Example: Create a medium challenge for api-manipulation in the transform category about flattening nested arrays.

# Batch generate challenges
AI: Create 3 challenges for [topic] covering [category1], [category2], and [category3].
Example: Create 3 challenges for api-manipulation covering transform, aggregate, and format categories.
```

### Quality Standards for AI-Generated Challenges

1. **Realistic scenarios**: Use real-world data structures (users, products, transactions)
2. **Clear success criteria**: User knows exactly when they've solved it
3. **Incremental complexity**: Build on previous challenges
4. **Educational value**: Teach a specific, useful skill
5. **Engaging**: Interesting problem with satisfying solution
6. **Well-tested**: All test cases pass with solution code
7. **Accessible**: Appropriate for target difficulty level
8. **Professional**: Production-quality code and formatting

---

## Maintenance Notes

- **Package manager**: This project uses **pnpm**, not npm or yarn
- **Sandpack version**: Keep `@codesandbox/sandpack-react` updated for bug fixes
- **React version**: Challenges use React 19.1.0 (ensure compatibility)
- **TypeScript**: Strict mode enabled, all types must be explicit
- **Linting**: Run `pnpm lint` before committing
- **Testing**: Manually test each challenge in browser before deploying

## Support & Resources

- [Sandpack Documentation](https://sandpack.codesandbox.io/)
- [MUI Components](https://mui.com/material-ui/)
- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

**Last Updated**: November 6, 2025  
**Feature Version**: 1.0.0  
**Maintainer**: Development Team

