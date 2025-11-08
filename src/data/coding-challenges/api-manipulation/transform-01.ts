import type { ChallengeConfig } from "@/types/coding-challenge";

export const challengeConfig: ChallengeConfig = {
	id: "transform-01",
	title: "Normalize User List",
	description: "Convert an array of users to a normalized structure with byId and ids arrays for efficient lookups.",
	difficulty: "medium",
	initialCode: `import React from 'react';

interface User {
  id: number;
  name: string;
  email: string;
}

interface NormalizedUsers {
  byId: Record<number, User>;
  ids: number[];
}

const users: User[] = [
  { id: 1, name: 'Alice', email: 'alice@example.com' },
  { id: 2, name: 'Bob', email: 'bob@example.com' },
  { id: 3, name: 'Charlie', email: 'charlie@example.com' },
];

function normalizeUsers(users: User[]): NormalizedUsers {
  // TODO: Implement normalization
  // Convert the array to { byId: { 1: {...}, 2: {...} }, ids: [1, 2, 3] }
  return { byId: {}, ids: [] };
}

export default function App() {
  const normalized = normalizeUsers(users);
  
  return (
    <div style={{ padding: '20px', fontFamily: 'monospace' }}>
      <h2>Normalized Users</h2>
      <div>
        <h3>By ID:</h3>
        <pre>{JSON.stringify(normalized.byId, null, 2)}</pre>
      </div>
      <div>
        <h3>IDs:</h3>
        <pre>{JSON.stringify(normalized.ids, null, 2)}</pre>
      </div>
    </div>
  );
}`,
	solution: `import React from 'react';

interface User {
  id: number;
  name: string;
  email: string;
}

interface NormalizedUsers {
  byId: Record<number, User>;
  ids: number[];
}

const users: User[] = [
  { id: 1, name: 'Alice', email: 'alice@example.com' },
  { id: 2, name: 'Bob', email: 'bob@example.com' },
  { id: 3, name: 'Charlie', email: 'charlie@example.com' },
];

function normalizeUsers(users: User[]): NormalizedUsers {
  return users.reduce(
    (acc, user) => {
      acc.byId[user.id] = user;
      acc.ids.push(user.id);
      return acc;
    },
    { byId: {} as Record<number, User>, ids: [] as number[] }
  );
}

export default function App() {
  const normalized = normalizeUsers(users);
  
  return (
    <div style={{ padding: '20px', fontFamily: 'monospace' }}>
      <h2>Normalized Users</h2>
      <div>
        <h3>By ID:</h3>
        <pre>{JSON.stringify(normalized.byId, null, 2)}</pre>
      </div>
      <div>
        <h3>IDs:</h3>
        <pre>{JSON.stringify(normalized.ids, null, 2)}</pre>
      </div>
    </div>
  );
}`,
	testCases: [
		{
			description: "Should create byId object with user IDs as keys",
			expected: { "1": {}, "2": {}, "3": {} },
		},
		{
			description: "Should create ids array with all user IDs",
			expected: [1, 2, 3],
		},
		{
			description: "Should preserve all user properties in byId",
			expected: true,
		},
	],
	hints: [
		"Use Array.reduce() to build both byId and ids in a single pass",
		"Start with an accumulator object: { byId: {}, ids: [] }",
		"For each user, add them to byId using their id as the key, and push their id to the ids array",
	],
};

