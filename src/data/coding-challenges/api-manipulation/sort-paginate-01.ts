import type { ChallengeConfig } from "@/types/coding-challenge";

export const challengeConfig: ChallengeConfig = {
	id: "sort-paginate-01",
	title: "Cursor-Based Pagination",
	description: "Implement stable sorting and cursor-based pagination for efficient list navigation.",
	difficulty: "hard",
	initialCode: `import React, { useState } from 'react';

interface Item {
  id: number;
  name: string;
  score: number;
}

const items: Item[] = [
  { id: 1, name: 'Alpha', score: 85 },
  { id: 2, name: 'Beta', score: 92 },
  { id: 3, name: 'Gamma', score: 78 },
  { id: 4, name: 'Delta', score: 95 },
  { id: 5, name: 'Epsilon', score: 88 },
  { id: 6, name: 'Zeta', score: 91 },
];

function paginateItems(
  items: Item[],
  cursor: number | null,
  pageSize: number
): { items: Item[]; nextCursor: number | null } {
  // TODO: Sort items by score (descending), then by id for stability
  // TODO: If cursor is provided, start after that id
  // TODO: Return pageSize items and the next cursor (last item's id or null)
  return { items: [], nextCursor: null };
}

export default function App() {
  const [cursor, setCursor] = useState<number | null>(null);
  const pageSize = 3;
  
  const { items: page, nextCursor } = paginateItems(items, cursor, pageSize);
  
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Paginated Items (Page Size: {pageSize})</h2>
      <div style={{ marginBottom: '20px' }}>
        {page.map((item) => (
          <div key={item.id} style={{ padding: '10px', border: '1px solid #ddd', marginBottom: '5px' }}>
            <strong>{item.name}</strong> - Score: {item.score}
          </div>
        ))}
      </div>
      <div>
        <button 
          onClick={() => setCursor(null)}
          disabled={cursor === null}
          style={{ marginRight: '10px', padding: '8px 16px' }}
        >
          First Page
        </button>
        <button 
          onClick={() => setCursor(nextCursor)}
          disabled={!nextCursor}
          style={{ padding: '8px 16px' }}
        >
          Next Page
        </button>
      </div>
    </div>
  );
}`,
	solution: `import React, { useState } from 'react';

interface Item {
  id: number;
  name: string;
  score: number;
}

const items: Item[] = [
  { id: 1, name: 'Alpha', score: 85 },
  { id: 2, name: 'Beta', score: 92 },
  { id: 3, name: 'Gamma', score: 78 },
  { id: 4, name: 'Delta', score: 95 },
  { id: 5, name: 'Epsilon', score: 88 },
  { id: 6, name: 'Zeta', score: 91 },
];

function paginateItems(
  items: Item[],
  cursor: number | null,
  pageSize: number
): { items: Item[]; nextCursor: number | null } {
  // Stable sort: score desc, then id asc
  const sorted = [...items].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.id - b.id;
  });
  
  // Find start index
  let startIndex = 0;
  if (cursor !== null) {
    startIndex = sorted.findIndex(item => item.id === cursor) + 1;
  }
  
  // Get page
  const page = sorted.slice(startIndex, startIndex + pageSize);
  const nextCursor = page.length === pageSize ? page[page.length - 1].id : null;
  
  return { items: page, nextCursor };
}

export default function App() {
  const [cursor, setCursor] = useState<number | null>(null);
  const pageSize = 3;
  
  const { items: page, nextCursor } = paginateItems(items, cursor, pageSize);
  
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Paginated Items (Page Size: {pageSize})</h2>
      <div style={{ marginBottom: '20px' }}>
        {page.map((item) => (
          <div key={item.id} style={{ padding: '10px', border: '1px solid #ddd', marginBottom: '5px' }}>
            <strong>{item.name}</strong> - Score: {item.score}
          </div>
        ))}
      </div>
      <div>
        <button 
          onClick={() => setCursor(null)}
          disabled={cursor === null}
          style={{ marginRight: '10px', padding: '8px 16px' }}
        >
          First Page
        </button>
        <button 
          onClick={() => setCursor(nextCursor)}
          disabled={!nextCursor}
          style={{ padding: '8px 16px' }}
        >
          Next Page
        </button>
      </div>
    </div>
  );
}`,
	testCases: [
		{
			description: "Should sort items by score descending",
			expected: [95, 92, 91],
		},
		{
			description: "Should return correct page size",
			expected: 3,
		},
		{
			description: "Should provide next cursor when more items exist",
			expected: true,
		},
	],
	hints: [
		"Sort by score descending first, then by id ascending for stability",
		"Use findIndex to locate the cursor position in the sorted array",
		"Return nextCursor only if there are more items after the current page",
	],
};

