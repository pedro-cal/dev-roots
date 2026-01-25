import type { ChallengeConfig } from "@/types/coding-challenge";

export const challengeConfig: ChallengeConfig = {
	id: "advanced-patterns-01",
	title: "Theme Toggle with Context API",
	description: "Implement global theme state management using React Context. Create a theme provider and allow components to toggle between light and dark modes.",
	difficulty: "medium",
	initialCode: `import React, { createContext, useContext, useState } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

// TODO: Create a Context with createContext
// Initialize with undefined and cast to ThemeContextType
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Theme Provider Component
function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');

  const toggleTheme = () => {
    // TODO: Toggle between 'light' and 'dark'
  };

  // TODO: Provide the theme and toggleTheme function to children
  return <div>{children}</div>;
}

// Custom hook to use theme context
function useTheme() {
  const context = useContext(ThemeContext);
  
  // TODO: Throw an error if context is undefined
  // This ensures the hook is used within ThemeProvider
  
  return context;
}

// Header component that uses theme
function Header() {
  const { theme, toggleTheme } = useTheme();
  
  const styles = {
    padding: '20px',
    backgroundColor: theme === 'light' ? '#f0f0f0' : '#333',
    color: theme === 'light' ? '#333' : '#f0f0f0',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  };

  return (
    <div style={styles}>
      <h2>My App ({theme} mode)</h2>
      <button 
        onClick={toggleTheme}
        style={{
          padding: '8px 16px',
          cursor: 'pointer',
          backgroundColor: theme === 'light' ? '#333' : '#f0f0f0',
          color: theme === 'light' ? '#f0f0f0' : '#333',
          border: 'none',
          borderRadius: '4px'
        }}
      >
        Toggle Theme
      </button>
    </div>
  );
}

// Content component that uses theme
function Content() {
  const { theme } = useTheme();
  
  const styles = {
    padding: '20px',
    backgroundColor: theme === 'light' ? '#fff' : '#222',
    color: theme === 'light' ? '#333' : '#f0f0f0',
    minHeight: '200px'
  };

  return (
    <div style={styles}>
      <h3>Welcome to the App!</h3>
      <p>This content adapts to the current theme.</p>
      <p>Current theme: <strong>{theme}</strong></p>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <div style={{ fontFamily: 'sans-serif' }}>
        <Header />
        <Content />
      </div>
    </ThemeProvider>
  );
}`,
	solution: `import React, { createContext, useContext, useState } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

function useTheme() {
  const context = useContext(ThemeContext);
  
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  
  return context;
}

function Header() {
  const { theme, toggleTheme } = useTheme();
  
  const styles = {
    padding: '20px',
    backgroundColor: theme === 'light' ? '#f0f0f0' : '#333',
    color: theme === 'light' ? '#333' : '#f0f0f0',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  };

  return (
    <div style={styles}>
      <h2>My App ({theme} mode)</h2>
      <button 
        onClick={toggleTheme}
        style={{
          padding: '8px 16px',
          cursor: 'pointer',
          backgroundColor: theme === 'light' ? '#333' : '#f0f0f0',
          color: theme === 'light' ? '#f0f0f0' : '#333',
          border: 'none',
          borderRadius: '4px'
        }}
      >
        Toggle Theme
      </button>
    </div>
  );
}

function Content() {
  const { theme } = useTheme();
  
  const styles = {
    padding: '20px',
    backgroundColor: theme === 'light' ? '#fff' : '#222',
    color: theme === 'light' ? '#333' : '#f0f0f0',
    minHeight: '200px'
  };

  return (
    <div style={styles}>
      <h3>Welcome to the App!</h3>
      <p>This content adapts to the current theme.</p>
      <p>Current theme: <strong>{theme}</strong></p>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <div style={{ fontFamily: 'sans-serif' }}>
        <Header />
        <Content />
      </div>
    </ThemeProvider>
  );
}`,
	testCases: [
		{
			description: "Should create ThemeContext with createContext",
			expected: "Context is created and exported",
		},
		{
			description: "Should provide theme value through Provider",
			expected: "ThemeContext.Provider wraps children with value",
		},
		{
			description: "Should toggle theme between light and dark",
			expected: "Theme switches on toggleTheme call",
		},
		{
			description: "Should throw error if useTheme is used outside Provider",
			expected: "Error is thrown when context is undefined",
		},
	],
	hints: [
		"Use ThemeContext.Provider to wrap children and pass the value prop with theme and toggleTheme",
		"In toggleTheme, use setTheme with a function: prevTheme => prevTheme === 'light' ? 'dark' : 'light'",
		"In useTheme, check if context is undefined and throw an error with a helpful message",
	],
};
