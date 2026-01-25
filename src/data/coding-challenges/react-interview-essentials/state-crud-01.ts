import type { ChallengeConfig } from "@/types/coding-challenge";

export const challengeConfig: ChallengeConfig = {
	id: "state-crud-01",
	title: "Build a To-Do List with CRUD",
	description: "Create a to-do list where users can add new tasks, remove tasks, and toggle their completion status. This tests basic state management and list operations.",
	difficulty: "easy",
	initialCode: `import React, { useState } from 'react';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState('');

  const addTodo = () => {
    // TODO: Add a new todo with a unique id, the input text, and completed: false
    // Don't forget to clear the input after adding
  };

  const removeTodo = (id: number) => {
    // TODO: Remove the todo with the matching id
  };

  const toggleTodo = (id: number) => {
    // TODO: Toggle the completed status of the todo with the matching id
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '500px' }}>
      <h2>To-Do List</h2>
      
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
          placeholder="Enter a task..."
          style={{ flex: 1, padding: '8px', fontSize: '14px' }}
        />
        <button 
          onClick={addTodo}
          style={{ padding: '8px 16px', cursor: 'pointer' }}
        >
          Add
        </button>
      </div>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {todos.map((todo) => (
          <li 
            key={todo.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '10px',
              marginBottom: '8px',
              backgroundColor: '#f5f5f5',
              borderRadius: '4px'
            }}
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />
            <span style={{ 
              flex: 1, 
              textDecoration: todo.completed ? 'line-through' : 'none',
              color: todo.completed ? '#999' : '#000'
            }}>
              {todo.text}
            </span>
            <button 
              onClick={() => removeTodo(todo.id)}
              style={{ 
                padding: '4px 8px', 
                cursor: 'pointer',
                backgroundColor: '#ff4444',
                color: 'white',
                border: 'none',
                borderRadius: '4px'
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      {todos.length === 0 && (
        <p style={{ color: '#999', textAlign: 'center' }}>No tasks yet. Add one above!</p>
      )}
    </div>
  );
}`,
	solution: `import React, { useState } from 'react';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState('');

  const addTodo = () => {
    if (input.trim()) {
      setTodos([...todos, { id: Date.now(), text: input, completed: false }]);
      setInput('');
    }
  };

  const removeTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '500px' }}>
      <h2>To-Do List</h2>
      
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
          placeholder="Enter a task..."
          style={{ flex: 1, padding: '8px', fontSize: '14px' }}
        />
        <button 
          onClick={addTodo}
          style={{ padding: '8px 16px', cursor: 'pointer' }}
        >
          Add
        </button>
      </div>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {todos.map((todo) => (
          <li 
            key={todo.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '10px',
              marginBottom: '8px',
              backgroundColor: '#f5f5f5',
              borderRadius: '4px'
            }}
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />
            <span style={{ 
              flex: 1, 
              textDecoration: todo.completed ? 'line-through' : 'none',
              color: todo.completed ? '#999' : '#000'
            }}>
              {todo.text}
            </span>
            <button 
              onClick={() => removeTodo(todo.id)}
              style={{ 
                padding: '4px 8px', 
                cursor: 'pointer',
                backgroundColor: '#ff4444',
                color: 'white',
                border: 'none',
                borderRadius: '4px'
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      {todos.length === 0 && (
        <p style={{ color: '#999', textAlign: 'center' }}>No tasks yet. Add one above!</p>
      )}
    </div>
  );
}`,
	testCases: [
		{
			description: "Should add a new todo when addTodo is called",
			expected: "New todo appears in the list",
		},
		{
			description: "Should remove a todo when removeTodo is called",
			expected: "Todo is removed from the list",
		},
		{
			description: "Should toggle completed status when toggleTodo is called",
			expected: "Todo completed status is toggled",
		},
		{
			description: "Should clear input after adding a todo",
			expected: "Input field is empty after adding",
		},
	],
	hints: [
		"Use Date.now() to generate unique IDs for new todos",
		"Use array spread [...todos, newTodo] to add, .filter() to remove, and .map() to update",
		"Remember to check if input is not empty before adding (use input.trim())",
	],
};
