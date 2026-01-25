import type { ChallengeConfig } from "@/types/coding-challenge";

export const challengeConfig: ChallengeConfig = {
	id: "data-fetching-02",
	title: "Optimize Search with Debouncing",
	description: "Implement a debounced search that waits for the user to stop typing before triggering a search. This reduces unnecessary API calls and improves performance.",
	difficulty: "medium",
	initialCode: `import React, { useState, useEffect } from 'react';

interface Movie {
  id: number;
  title: string;
  year: number;
  genre: string;
}

const allMovies: Movie[] = [
  { id: 1, title: 'The Matrix', year: 1999, genre: 'Sci-Fi' },
  { id: 2, title: 'Inception', year: 2010, genre: 'Sci-Fi' },
  { id: 3, title: 'The Dark Knight', year: 2008, genre: 'Action' },
  { id: 4, title: 'Pulp Fiction', year: 1994, genre: 'Crime' },
  { id: 5, title: 'Forrest Gump', year: 1994, genre: 'Drama' },
  { id: 6, title: 'The Shawshank Redemption', year: 1994, genre: 'Drama' },
  { id: 7, title: 'Interstellar', year: 2014, genre: 'Sci-Fi' },
  { id: 8, title: 'The Godfather', year: 1972, genre: 'Crime' },
];

// Simulates an API call with delay
const searchMovies = (query: string): Promise<Movie[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const results = allMovies.filter(movie =>
        movie.title.toLowerCase().includes(query.toLowerCase())
      );
      resolve(results);
    }, 500);
  });
};

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [movies, setMovies] = useState<Movie[]>(allMovies);
  const [loading, setLoading] = useState(false);
  const [searchCount, setSearchCount] = useState(0);

  // TODO: Implement debouncing logic
  // When searchQuery changes, wait 500ms before updating debouncedQuery
  // If searchQuery changes again within 500ms, reset the timer
  useEffect(() => {
    // Your debounce logic here
    
    // Don't forget to return a cleanup function to clear the timeout
  }, [searchQuery]);

  // Perform search when debouncedQuery changes
  useEffect(() => {
    const performSearch = async () => {
      setLoading(true);
      setSearchCount(prev => prev + 1);
      const results = await searchMovies(debouncedQuery);
      setMovies(results);
      setLoading(false);
    };

    performSearch();
  }, [debouncedQuery]);

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '600px' }}>
      <h2>Movie Search (Debounced)</h2>
      
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search for movies..."
        style={{
          width: '100%',
          padding: '12px',
          fontSize: '16px',
          marginBottom: '12px',
          border: '2px solid #ddd',
          borderRadius: '8px',
          boxSizing: 'border-box'
        }}
      />

      <div style={{ marginBottom: '16px', color: '#666', fontSize: '14px' }}>
        <p>API calls made: <strong>{searchCount}</strong></p>
        <p style={{ fontSize: '12px', fontStyle: 'italic' }}>
          With debouncing, searches only trigger 500ms after you stop typing
        </p>
      </div>

      {loading && (
        <p style={{ color: '#2196F3' }}>Searching...</p>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {movies.map((movie) => (
          <div 
            key={movie.id}
            style={{
              padding: '16px',
              backgroundColor: '#f9f9f9',
              borderRadius: '8px',
              border: '1px solid #e0e0e0'
            }}
          >
            <h3 style={{ margin: '0 0 4px 0', color: '#333' }}>{movie.title}</h3>
            <p style={{ margin: 0, color: '#666', fontSize: '14px' }}>
              {movie.year} • {movie.genre}
            </p>
          </div>
        ))}
      </div>

      {movies.length === 0 && !loading && (
        <p style={{ textAlign: 'center', color: '#999' }}>No movies found</p>
      )}
    </div>
  );
}`,
	solution: `import React, { useState, useEffect } from 'react';

interface Movie {
  id: number;
  title: string;
  year: number;
  genre: string;
}

const allMovies: Movie[] = [
  { id: 1, title: 'The Matrix', year: 1999, genre: 'Sci-Fi' },
  { id: 2, title: 'Inception', year: 2010, genre: 'Sci-Fi' },
  { id: 3, title: 'The Dark Knight', year: 2008, genre: 'Action' },
  { id: 4, title: 'Pulp Fiction', year: 1994, genre: 'Crime' },
  { id: 5, title: 'Forrest Gump', year: 1994, genre: 'Drama' },
  { id: 6, title: 'The Shawshank Redemption', year: 1994, genre: 'Drama' },
  { id: 7, title: 'Interstellar', year: 2014, genre: 'Sci-Fi' },
  { id: 8, title: 'The Godfather', year: 1972, genre: 'Crime' },
];

const searchMovies = (query: string): Promise<Movie[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const results = allMovies.filter(movie =>
        movie.title.toLowerCase().includes(query.toLowerCase())
      );
      resolve(results);
    }, 500);
  });
};

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [movies, setMovies] = useState<Movie[]>(allMovies);
  const [loading, setLoading] = useState(false);
  const [searchCount, setSearchCount] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    const performSearch = async () => {
      setLoading(true);
      setSearchCount(prev => prev + 1);
      const results = await searchMovies(debouncedQuery);
      setMovies(results);
      setLoading(false);
    };

    performSearch();
  }, [debouncedQuery]);

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '600px' }}>
      <h2>Movie Search (Debounced)</h2>
      
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search for movies..."
        style={{
          width: '100%',
          padding: '12px',
          fontSize: '16px',
          marginBottom: '12px',
          border: '2px solid #ddd',
          borderRadius: '8px',
          boxSizing: 'border-box'
        }}
      />

      <div style={{ marginBottom: '16px', color: '#666', fontSize: '14px' }}>
        <p>API calls made: <strong>{searchCount}</strong></p>
        <p style={{ fontSize: '12px', fontStyle: 'italic' }}>
          With debouncing, searches only trigger 500ms after you stop typing
        </p>
      </div>

      {loading && (
        <p style={{ color: '#2196F3' }}>Searching...</p>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {movies.map((movie) => (
          <div 
            key={movie.id}
            style={{
              padding: '16px',
              backgroundColor: '#f9f9f9',
              borderRadius: '8px',
              border: '1px solid #e0e0e0'
            }}
          >
            <h3 style={{ margin: '0 0 4px 0', color: '#333' }}>{movie.title}</h3>
            <p style={{ margin: 0, color: '#666', fontSize: '14px' }}>
              {movie.year} • {movie.genre}
            </p>
          </div>
        ))}
      </div>

      {movies.length === 0 && !loading && (
        <p style={{ textAlign: 'center', color: '#999' }}>No movies found</p>
      )}
    </div>
  );
}`,
	testCases: [
		{
			description: "Should delay search until user stops typing",
			expected: "Search is debounced by 500ms",
		},
		{
			description: "Should cancel previous timeout when searchQuery changes",
			expected: "Cleanup function clears timeout",
		},
		{
			description: "Should reduce number of API calls compared to immediate search",
			expected: "Fewer API calls are made",
		},
		{
			description: "Should update debouncedQuery after delay",
			expected: "debouncedQuery updates 500ms after typing stops",
		},
	],
	hints: [
		"Use setTimeout to delay updating debouncedQuery by 500ms",
		"Return a cleanup function from useEffect that calls clearTimeout",
		"The cleanup function runs before the next effect and on unmount, canceling pending timeouts",
	],
};
