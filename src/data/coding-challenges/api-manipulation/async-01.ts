import type { ChallengeConfig } from "@/types/coding-challenge";

export const challengeConfig: ChallengeConfig = {
	id: "async-01",
	title: "Sequential Dependent Fetches",
	description: "Fetch user data, then fetch their posts in sequence - handling dependent async operations.",
	difficulty: "hard",
	initialCode: `import React, { useState } from 'react';

interface User {
  id: number;
  name: string;
}

interface Post {
  id: number;
  title: string;
}

// Mock API functions
const fetchUser = (userId: number): Promise<User> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: userId, name: \`User \${userId}\` });
    }, 500);
  });
};

const fetchUserPosts = (userId: number): Promise<Post[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, title: \`Post 1 by User \${userId}\` },
        { id: 2, title: \`Post 2 by User \${userId}\` },
      ]);
    }, 500);
  });
};

async function fetchUserWithPosts(userId: number): Promise<{ user: User; posts: Post[] }> {
  // TODO: First fetch the user, then fetch their posts
  // TODO: Return both user and posts
  // Handle errors appropriately
  return { user: { id: 0, name: '' }, posts: [] };
}

export default function App() {
  const [data, setData] = useState<{ user: User; posts: Post[] } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const handleFetch = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchUserWithPosts(1);
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Sequential Dependent Fetches</h2>
      <button onClick={handleFetch} disabled={loading} style={{ padding: '8px 16px', marginBottom: '20px' }}>
        {loading ? 'Loading...' : 'Fetch User & Posts'}
      </button>
      
      {error && <div style={{ color: '#d32f2f', marginBottom: '10px' }}>Error: {error}</div>}
      
      {data && (
        <div>
          <div style={{ padding: '15px', border: '1px solid #ddd', borderRadius: '4px', marginBottom: '15px' }}>
            <h3>{data.user.name}</h3>
            <p style={{ color: '#666' }}>ID: {data.user.id}</p>
          </div>
          <div>
            <h4>Posts:</h4>
            {data.posts.map((post) => (
              <div key={post.id} style={{ padding: '10px', border: '1px solid #eee', marginBottom: '5px' }}>
                {post.title}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}`,
	solution: `import React, { useState } from 'react';

interface User {
  id: number;
  name: string;
}

interface Post {
  id: number;
  title: string;
}

const fetchUser = (userId: number): Promise<User> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: userId, name: \`User \${userId}\` });
    }, 500);
  });
};

const fetchUserPosts = (userId: number): Promise<Post[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, title: \`Post 1 by User \${userId}\` },
        { id: 2, title: \`Post 2 by User \${userId}\` },
      ]);
    }, 500);
  });
};

async function fetchUserWithPosts(userId: number): Promise<{ user: User; posts: Post[] }> {
  // Fetch user first
  const user = await fetchUser(userId);
  
  // Then fetch their posts (dependent on user.id)
  const posts = await fetchUserPosts(user.id);
  
  return { user, posts };
}

export default function App() {
  const [data, setData] = useState<{ user: User; posts: Post[] } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const handleFetch = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchUserWithPosts(1);
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Sequential Dependent Fetches</h2>
      <button onClick={handleFetch} disabled={loading} style={{ padding: '8px 16px', marginBottom: '20px' }}>
        {loading ? 'Loading...' : 'Fetch User & Posts'}
      </button>
      
      {error && <div style={{ color: '#d32f2f', marginBottom: '10px' }}>Error: {error}</div>}
      
      {data && (
        <div>
          <div style={{ padding: '15px', border: '1px solid #ddd', borderRadius: '4px', marginBottom: '15px' }}>
            <h3>{data.user.name}</h3>
            <p style={{ color: '#666' }}>ID: {data.user.id}</p>
          </div>
          <div>
            <h4>Posts:</h4>
            {data.posts.map((post) => (
              <div key={post.id} style={{ padding: '10px', border: '1px solid #eee', marginBottom: '5px' }}>
                {post.title}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}`,
	testCases: [
		{
			description: "Should fetch user before fetching posts",
			expected: true,
		},
		{
			description: "Should return both user and posts",
			expected: { user: {}, posts: [] },
		},
		{
			description: "Should handle async sequencing correctly",
			expected: true,
		},
	],
	hints: [
		"Use await to wait for the first fetch to complete before starting the second",
		"The second fetch depends on data from the first fetch (user.id)",
		"Both fetches should be awaited in sequence, not in parallel",
	],
};

