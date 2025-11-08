import type { ChallengeConfig } from "@/types/coding-challenge";

export const challengeConfig: ChallengeConfig = {
	id: "react-timing-01",
	title: "Fix Infinite Render Loop",
	description: "Fix an infinite render loop caused by incorrect useEffect dependencies.",
	difficulty: "medium",
	initialCode: `import React, { useState, useEffect } from 'react';

interface User {
  id: number;
  name: string;
}

export default function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [filter, setFilter] = useState('');
  
  // TODO: Fix the infinite render loop
  // The filtered users are being recalculated on every render
  // causing the effect to run infinitely
  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(filter.toLowerCase())
  );
  
  useEffect(() => {
    // Simulating data fetch
    const mockUsers = [
      { id: 1, name: 'Alice' },
      { id: 2, name: 'Bob' },
      { id: 3, name: 'Charlie' },
    ];
    setUsers(mockUsers);
  }, [filteredUsers]); // BUG: filteredUsers causes infinite loop
  
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>User Search (Fix the Infinite Loop!)</h2>
      <input
        type="text"
        placeholder="Search users..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        style={{ padding: '8px', marginBottom: '20px', width: '300px' }}
      />
      <div>
        {filteredUsers.map((user) => (
          <div key={user.id} style={{ padding: '10px', border: '1px solid #ddd', marginBottom: '5px' }}>
            {user.name}
          </div>
        ))}
      </div>
      <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#fff3cd', borderRadius: '4px' }}>
        <strong>Hint:</strong> Check the browser console for warnings about the effect running too many times!
      </div>
    </div>
  );
}`,
	solution: `import React, { useState, useEffect, useMemo } from 'react';

interface User {
  id: number;
  name: string;
}

export default function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [filter, setFilter] = useState('');
  
  // Fix: Use useMemo to memoize filtered users
  const filteredUsers = useMemo(() => 
    users.filter(user => 
      user.name.toLowerCase().includes(filter.toLowerCase())
    ),
    [users, filter] // Only recalculate when users or filter changes
  );
  
  useEffect(() => {
    // This should only run once on mount
    const mockUsers = [
      { id: 1, name: 'Alice' },
      { id: 2, name: 'Bob' },
      { id: 3, name: 'Charlie' },
    ];
    setUsers(mockUsers);
  }, []); // Fix: Empty dependency array - only run on mount
  
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>User Search (Fixed!)</h2>
      <input
        type="text"
        placeholder="Search users..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        style={{ padding: '8px', marginBottom: '20px', width: '300px' }}
      />
      <div>
        {filteredUsers.map((user) => (
          <div key={user.id} style={{ padding: '10px', border: '1px solid #ddd', marginBottom: '5px' }}>
            {user.name}
          </div>
        ))}
      </div>
      <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#d4edda', borderRadius: '4px' }}>
        <strong>Fixed!</strong> The infinite loop is resolved by:
        <ul>
          <li>Using useMemo to memoize filteredUsers</li>
          <li>Removing filteredUsers from useEffect dependencies</li>
          <li>Using empty dependency array [] for one-time data fetch</li>
        </ul>
      </div>
    </div>
  );
}`,
	testCases: [
		{
			description: "Should not cause infinite render loop",
			expected: true,
		},
		{
			description: "Should memoize filtered users correctly",
			expected: true,
		},
		{
			description: "Should only fetch data once on mount",
			expected: true,
		},
	],
	hints: [
		"The filteredUsers array is recreated on every render, causing the effect to run again",
		"Use useMemo to memoize the filtered users calculation",
		"The data fetch effect should only run once - use an empty dependency array []",
	],
};

