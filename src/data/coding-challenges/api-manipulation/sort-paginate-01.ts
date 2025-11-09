import type { ChallengeConfig } from "@/types/coding-challenge";

export const challengeConfig: ChallengeConfig = {
	id: "sort-paginate-01",
	title: "Cursor-Based Pagination",
	description:
		"Implement stable sorting and cursor-based pagination for efficient list navigation. Cursor-based pagination uses a unique identifier (cursor) to mark your position in a dataset, allowing you to fetch the next set of items after that cursor.",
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
  { id: 6, name: 'Zeta', score: 88 },
];

function paginateItems(
  items: Item[],
  cursor: number | null,
  pageSize: number
): { items: Item[]; nextCursor: number | null } {
  // TODO: Step 1 - Sort items by score (highest first), then by id (lowest first) for stable sorting
  // Example: Delta(95) -> Beta(92) -> Epsilon(88, id:5) -> Zeta(88, id:6) -> Alpha(85) -> Gamma(78)
  
  // TODO: Step 2 - Find where to start based on cursor
  // If cursor is null: start at index 0 (first page)
  // If cursor is 4: find item with id=4, start at the NEXT item after it
  
  // TODO: Step 3 - Extract one page of items
  // Use slice to get exactly pageSize items starting from the start index
  
  // TODO: Step 4 - Determine the next cursor
  // If we got a full page (pageSize items): nextCursor = last item's id
  // If we got fewer items (last page): nextCursor = null (no more pages)
  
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
  { id: 6, name: 'Zeta', score: 88 },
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
		"For stable sorting: use Array.sort() with a comparator that checks score first (b.score - a.score for descending), then id (a.id - b.id for ascending) as a tiebreaker",
		"To find the cursor position: use sorted.findIndex(item => item.id === cursor) to get the index, then add 1 to start AFTER that item. If cursor is null, startIndex should be 0",
		"For nextCursor logic: check if page.length === pageSize (full page means more items exist). If true, return page[page.length - 1].id, otherwise return null",
	],
	instructions: `Implement the paginateItems function to enable cursor-based pagination with stable sorting.

**What is Cursor-Based Pagination?**
Cursor-based pagination uses a unique identifier (the "cursor") to mark your position in a sorted dataset. Instead of using page numbers, you pass the ID of the last item you saw, and the API returns items that come after it.

**Your Task:**
Complete the paginateItems function with these requirements:

1. **Stable Sorting**: Sort items by score (highest first), then by id (lowest first) as a tiebreaker
   - Example sorted order: Delta(95) → Beta(92) → Epsilon(88, id:5) → Zeta(88, id:6) → Alpha(85) → Gamma(78)
   - Note: Epsilon and Zeta both have score 88, so they're sorted by id (5 before 6)

2. **Cursor Navigation**: 
   - If cursor is null: return the first page (items 0 to pageSize-1)
   - If cursor has a value: find that item and return the next pageSize items AFTER it

3. **Next Cursor**: Return the ID of the last item in the current page, or null if there are no more items
   - Full page (3 items) → return last item's id
   - Partial page (< 3 items) → return null (you've reached the end)

**Example Flow (pageSize = 3):**
- First call (cursor=null): Returns [Delta, Beta, Epsilon], nextCursor=5
- Second call (cursor=5): Returns [Zeta, Alpha, Gamma], nextCursor=null
- No more pages available

Complete the TODO comments in the code editor below.`,
};
