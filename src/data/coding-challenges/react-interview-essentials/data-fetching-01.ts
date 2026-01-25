import type { ChallengeConfig } from "@/types/coding-challenge";

export const challengeConfig: ChallengeConfig = {
	id: "data-fetching-01",
	title: "Fetch and Display API Data",
	description: "Fetch data from a mock API and display it in a list. Handle loading and error states properly using useEffect.",
	difficulty: "easy",
	initialCode: `import React, { useState, useEffect } from 'react';

interface User {
  id: number;
  name: string;
  email: string;
  company: string;
}

// Mock API function (simulates fetch with delay)
const fetchUsers = (): Promise<User[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, name: 'Alice Johnson', email: 'alice@example.com', company: 'TechCorp' },
        { id: 2, name: 'Bob Smith', email: 'bob@example.com', company: 'DevStudio' },
        { id: 3, name: 'Charlie Brown', email: 'charlie@example.com', company: 'CodeWorks' },
        { id: 4, name: 'Diana Prince', email: 'diana@example.com', company: 'WebSolutions' },
      ]);
    }, 1500);
  });
};

export default function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // TODO: Implement data fetching
    // 1. Set loading to true
    // 2. Call fetchUsers()
    // 3. On success: set users and loading to false
    // 4. On error: set error message and loading to false
  }, []);

  if (loading) {
    return (
      <div style={{ padding: '20px', fontFamily: 'sans-serif', textAlign: 'center' }}>
        <p>Loading users...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: '20px', fontFamily: 'sans-serif', textAlign: 'center', color: 'red' }}>
        <p>Error: {error}</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '600px' }}>
      <h2>User Directory</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {users.map((user) => (
          <div 
            key={user.id}
            style={{
              padding: '16px',
              backgroundColor: '#f5f5f5',
              borderRadius: '8px',
              border: '1px solid #ddd'
            }}
          >
            <h3 style={{ margin: '0 0 8px 0', color: '#333' }}>{user.name}</h3>
            <p style={{ margin: '4px 0', color: '#666' }}>📧 {user.email}</p>
            <p style={{ margin: '4px 0', color: '#666' }}>🏢 {user.company}</p>
          </div>
        ))}
      </div>
    </div>
  );
}`,
	solution: `import React, { useState, useEffect } from 'react';

interface User {
  id: number;
  name: string;
  email: string;
  company: string;
}

const fetchUsers = (): Promise<User[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, name: 'Alice Johnson', email: 'alice@example.com', company: 'TechCorp' },
        { id: 2, name: 'Bob Smith', email: 'bob@example.com', company: 'DevStudio' },
        { id: 3, name: 'Charlie Brown', email: 'charlie@example.com', company: 'CodeWorks' },
        { id: 4, name: 'Diana Prince', email: 'diana@example.com', company: 'WebSolutions' },
      ]);
    }, 1500);
  });
};

export default function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadUsers = async () => {
      setLoading(true);
      try {
        const data = await fetchUsers();
        setUsers(data);
      } catch (err) {
        setError('Failed to fetch users');
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

  if (loading) {
    return (
      <div style={{ padding: '20px', fontFamily: 'sans-serif', textAlign: 'center' }}>
        <p>Loading users...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: '20px', fontFamily: 'sans-serif', textAlign: 'center', color: 'red' }}>
        <p>Error: {error}</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '600px' }}>
      <h2>User Directory</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {users.map((user) => (
          <div 
            key={user.id}
            style={{
              padding: '16px',
              backgroundColor: '#f5f5f5',
              borderRadius: '8px',
              border: '1px solid #ddd'
            }}
          >
            <h3 style={{ margin: '0 0 8px 0', color: '#333' }}>{user.name}</h3>
            <p style={{ margin: '4px 0', color: '#666' }}>📧 {user.email}</p>
            <p style={{ margin: '4px 0', color: '#666' }}>🏢 {user.company}</p>
          </div>
        ))}
      </div>
    </div>
  );
}`,
	testCases: [
		{
			description: "Should show loading state initially",
			expected: "Loading message is displayed",
		},
		{
			description: "Should fetch and display users after loading",
			expected: "User list is displayed with 4 users",
		},
		{
			description: "Should handle async operation with useEffect",
			expected: "useEffect runs on mount and fetches data",
		},
	],
	hints: [
		"Create an async function inside useEffect to handle the fetch operation",
		"Use try/catch to handle errors, and finally to set loading to false",
		"Don't forget to call the async function after defining it",
	],
};
