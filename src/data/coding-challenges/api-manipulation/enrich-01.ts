import type { ChallengeConfig } from "@/types/coding-challenge";

export const challengeConfig: ChallengeConfig = {
	id: "enrich-01",
	title: "Join Users with Posts",
	description: "Join users with their posts and handle missing relations gracefully.",
	difficulty: "medium",
	initialCode: `import React from 'react';

interface User {
  id: number;
  name: string;
}

interface Post {
  id: number;
  userId: number;
  title: string;
}

interface EnrichedUser extends User {
  posts: Post[];
}

const users: User[] = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
  { id: 3, name: 'Charlie' },
];

const posts: Post[] = [
  { id: 101, userId: 1, title: 'First Post' },
  { id: 102, userId: 1, title: 'Second Post' },
  { id: 103, userId: 2, title: 'Bob\\'s Post' },
  { id: 104, userId: 99, title: 'Orphaned Post' }, // userId doesn't exist
];

function enrichUsersWithPosts(users: User[], posts: Post[]): EnrichedUser[] {
  // TODO: For each user, find their posts by userId
  // TODO: Handle posts with missing user relations (skip them)
  // TODO: Return users with their posts array
  return [];
}

export default function App() {
  const enrichedUsers = enrichUsersWithPosts(users, posts);
  
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Users with Posts</h2>
      {enrichedUsers.map((user) => (
        <div key={user.id} style={{ marginBottom: '20px', padding: '15px', border: '1px solid #ddd', borderRadius: '4px' }}>
          <h3>{user.name}</h3>
          <div style={{ marginLeft: '20px' }}>
            {user.posts.length === 0 ? (
              <p style={{ color: '#999' }}>No posts</p>
            ) : (
              <ul>
                {user.posts.map((post) => (
                  <li key={post.id}>{post.title}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}`,
	solution: `import React from 'react';

interface User {
  id: number;
  name: string;
}

interface Post {
  id: number;
  userId: number;
  title: string;
}

interface EnrichedUser extends User {
  posts: Post[];
}

const users: User[] = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
  { id: 3, name: 'Charlie' },
];

const posts: Post[] = [
  { id: 101, userId: 1, title: 'First Post' },
  { id: 102, userId: 1, title: 'Second Post' },
  { id: 103, userId: 2, title: 'Bob\\'s Post' },
  { id: 104, userId: 99, title: 'Orphaned Post' },
];

function enrichUsersWithPosts(users: User[], posts: Post[]): EnrichedUser[] {
  const userIds = new Set(users.map(u => u.id));
  
  return users.map(user => ({
    ...user,
    posts: posts.filter(post => post.userId === user.id)
  }));
}

export default function App() {
  const enrichedUsers = enrichUsersWithPosts(users, posts);
  
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Users with Posts</h2>
      {enrichedUsers.map((user) => (
        <div key={user.id} style={{ marginBottom: '20px', padding: '15px', border: '1px solid #ddd', borderRadius: '4px' }}>
          <h3>{user.name}</h3>
          <div style={{ marginLeft: '20px' }}>
            {user.posts.length === 0 ? (
              <p style={{ color: '#999' }}>No posts</p>
            ) : (
              <ul>
                {user.posts.map((post) => (
                  <li key={post.id}>{post.title}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}`,
	testCases: [
		{
			description: "Should enrich all users with their posts",
			expected: 3,
		},
		{
			description: "Alice should have 2 posts",
			expected: 2,
		},
		{
			description: "Charlie should have 0 posts",
			expected: 0,
		},
	],
	hints: [
		"Use map to transform each user into an enriched user",
		"Use filter to find posts matching each user's id",
		"Orphaned posts (userId 99) will naturally be excluded since no user matches",
	],
};

