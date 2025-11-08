import type { ChallengeConfig } from "@/types/coding-challenge";

export const challengeConfig: ChallengeConfig = {
	id: "errors-01",
	title: "Handle API Errors Gracefully",
	description: "Handle empty responses, partial data, and error states with graceful UI fallbacks.",
	difficulty: "medium",
	initialCode: `import React, { useState } from 'react';

interface ApiResponse<T> {
  data?: T;
  error?: string;
  status: number;
}

interface User {
  id: number;
  name: string;
  email?: string; // Optional field
}

// Simulate different API responses
const mockResponses: ApiResponse<User[]>[] = [
  { data: [{ id: 1, name: 'Alice', email: 'alice@example.com' }], status: 200 },
  { data: [], status: 200 }, // Empty response
  { data: [{ id: 2, name: 'Bob' }], status: 200 }, // Partial data (missing email)
  { error: 'Network error', status: 500 },
  { error: 'Not found', status: 404 },
];

function renderUserList(response: ApiResponse<User[]>): React.ReactNode {
  // TODO: Handle different response scenarios:
  // 1. Success with data - show user list
  // 2. Empty data array - show "No users found"
  // 3. Missing optional fields - show placeholder
  // 4. Error status - show error message
  return <div>TODO: Implement error handling</div>;
}

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const response = mockResponses[currentIndex];
  
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>User List with Error Handling</h2>
      <div style={{ marginBottom: '20px' }}>
        <button 
          onClick={() => setCurrentIndex((i) => (i + 1) % mockResponses.length)}
          style={{ padding: '8px 16px' }}
        >
          Next Response ({currentIndex + 1}/{mockResponses.length})
        </button>
      </div>
      <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '4px', minHeight: '100px' }}>
        {renderUserList(response)}
      </div>
    </div>
  );
}`,
	solution: `import React, { useState } from 'react';

interface ApiResponse<T> {
  data?: T;
  error?: string;
  status: number;
}

interface User {
  id: number;
  name: string;
  email?: string;
}

const mockResponses: ApiResponse<User[]>[] = [
  { data: [{ id: 1, name: 'Alice', email: 'alice@example.com' }], status: 200 },
  { data: [], status: 200 },
  { data: [{ id: 2, name: 'Bob' }], status: 200 },
  { error: 'Network error', status: 500 },
  { error: 'Not found', status: 404 },
];

function renderUserList(response: ApiResponse<User[]>): React.ReactNode {
  // Handle error status
  if (response.status >= 400) {
    return (
      <div style={{ color: '#d32f2f', padding: '10px', backgroundColor: '#ffebee', borderRadius: '4px' }}>
        <strong>Error {response.status}:</strong> {response.error || 'Unknown error'}
      </div>
    );
  }
  
  // Handle empty data
  if (!response.data || response.data.length === 0) {
    return (
      <div style={{ color: '#666', fontStyle: 'italic' }}>
        No users found
      </div>
    );
  }
  
  // Render user list with partial data handling
  return (
    <div>
      {response.data.map((user) => (
        <div key={user.id} style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
          <div><strong>{user.name}</strong></div>
          <div style={{ color: '#666', fontSize: '0.9em' }}>
            {user.email || 'No email provided'}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const response = mockResponses[currentIndex];
  
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>User List with Error Handling</h2>
      <div style={{ marginBottom: '20px' }}>
        <button 
          onClick={() => setCurrentIndex((i) => (i + 1) % mockResponses.length)}
          style={{ padding: '8px 16px' }}
        >
          Next Response ({currentIndex + 1}/{mockResponses.length})
        </button>
      </div>
      <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '4px', minHeight: '100px' }}>
        {renderUserList(response)}
      </div>
    </div>
  );
}`,
	testCases: [
		{
			description: "Should display error message for 4xx/5xx status codes",
			expected: true,
		},
		{
			description: "Should show 'No users found' for empty data array",
			expected: true,
		},
		{
			description: "Should provide fallback for missing optional fields",
			expected: "No email provided",
		},
	],
	hints: [
		"Check response.status first - handle >= 400 as errors",
		"Check if data array exists and has length > 0",
		"Use the || operator to provide fallbacks for missing optional fields",
	],
};

