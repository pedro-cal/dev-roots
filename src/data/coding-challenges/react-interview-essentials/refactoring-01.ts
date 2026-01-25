import type { ChallengeConfig } from "@/types/coding-challenge";

export const challengeConfig: ChallengeConfig = {
	id: "refactoring-01",
	title: "Debug and Fix React Bugs",
	description: "Identify and fix common React bugs including missing keys, incorrect useEffect dependencies, and state mutation issues.",
	difficulty: "medium",
	initialCode: `import React, { useState, useEffect } from 'react';

interface Task {
  id: number;
  text: string;
  completed: boolean;
}

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, text: 'Learn React', completed: false },
    { id: 2, text: 'Build a project', completed: false },
    { id: 3, text: 'Get a job', completed: false },
  ]);
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  // BUG 1: This effect runs on every render, causing performance issues
  useEffect(() => {
    console.log('Filter changed:', filter);
  });

  const addTask = (text: string) => {
    const newTask = { id: Date.now(), text, completed: false };
    // BUG 2: Mutating state directly instead of creating a new array
    tasks.push(newTask);
    setTasks(tasks);
  };

  const toggleTask = (id: number) => {
    // BUG 3: Mutating the task object directly
    const task = tasks.find(t => t.id === id);
    if (task) {
      task.completed = !task.completed;
      setTasks([...tasks]);
    }
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '500px' }}>
      <h2>Task Manager (with bugs!)</h2>
      
      <div style={{ marginBottom: '20px', display: 'flex', gap: '8px' }}>
        <button 
          onClick={() => setFilter('all')}
          style={{
            padding: '6px 12px',
            backgroundColor: filter === 'all' ? '#2196F3' : '#f0f0f0',
            color: filter === 'all' ? 'white' : 'black',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          All
        </button>
        <button 
          onClick={() => setFilter('active')}
          style={{
            padding: '6px 12px',
            backgroundColor: filter === 'active' ? '#2196F3' : '#f0f0f0',
            color: filter === 'active' ? 'white' : 'black',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Active
        </button>
        <button 
          onClick={() => setFilter('completed')}
          style={{
            padding: '6px 12px',
            backgroundColor: filter === 'completed' ? '#2196F3' : '#f0f0f0',
            color: filter === 'completed' ? 'white' : 'black',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Completed
        </button>
      </div>

      <button 
        onClick={() => addTask('New Task')}
        style={{
          marginBottom: '20px',
          padding: '8px 16px',
          backgroundColor: '#4CAF50',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Add Task
      </button>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {/* BUG 4: Missing key prop in map */}
        {filteredTasks.map((task) => (
          <li 
            style={{
              padding: '12px',
              marginBottom: '8px',
              backgroundColor: '#f5f5f5',
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}
          >
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
            />
            <span style={{ 
              textDecoration: task.completed ? 'line-through' : 'none',
              color: task.completed ? '#999' : '#000'
            }}>
              {task.text}
            </span>
          </li>
        ))}
      </ul>

      <p style={{ color: '#666', fontSize: '14px' }}>
        TODO: Fix the 4 bugs in this component!
      </p>
    </div>
  );
}`,
	solution: `import React, { useState, useEffect } from 'react';

interface Task {
  id: number;
  text: string;
  completed: boolean;
}

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, text: 'Learn React', completed: false },
    { id: 2, text: 'Build a project', completed: false },
    { id: 3, text: 'Get a job', completed: false },
  ]);
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  // FIX 1: Add filter to dependency array
  useEffect(() => {
    console.log('Filter changed:', filter);
  }, [filter]);

  const addTask = (text: string) => {
    const newTask = { id: Date.now(), text, completed: false };
    // FIX 2: Create new array instead of mutating
    setTasks([...tasks, newTask]);
  };

  const toggleTask = (id: number) => {
    // FIX 3: Create new objects instead of mutating
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '500px' }}>
      <h2>Task Manager (bugs fixed!)</h2>
      
      <div style={{ marginBottom: '20px', display: 'flex', gap: '8px' }}>
        <button 
          onClick={() => setFilter('all')}
          style={{
            padding: '6px 12px',
            backgroundColor: filter === 'all' ? '#2196F3' : '#f0f0f0',
            color: filter === 'all' ? 'white' : 'black',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          All
        </button>
        <button 
          onClick={() => setFilter('active')}
          style={{
            padding: '6px 12px',
            backgroundColor: filter === 'active' ? '#2196F3' : '#f0f0f0',
            color: filter === 'active' ? 'white' : 'black',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Active
        </button>
        <button 
          onClick={() => setFilter('completed')}
          style={{
            padding: '6px 12px',
            backgroundColor: filter === 'completed' ? '#2196F3' : '#f0f0f0',
            color: filter === 'completed' ? 'white' : 'black',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Completed
        </button>
      </div>

      <button 
        onClick={() => addTask('New Task')}
        style={{
          marginBottom: '20px',
          padding: '8px 16px',
          backgroundColor: '#4CAF50',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Add Task
      </button>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {/* FIX 4: Add key prop */}
        {filteredTasks.map((task) => (
          <li 
            key={task.id}
            style={{
              padding: '12px',
              marginBottom: '8px',
              backgroundColor: '#f5f5f5',
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}
          >
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
            />
            <span style={{ 
              textDecoration: task.completed ? 'line-through' : 'none',
              color: task.completed ? '#999' : '#000'
            }}>
              {task.text}
            </span>
          </li>
        ))}
      </ul>

      <p style={{ color: '#4CAF50', fontSize: '14px' }}>
        ✓ All bugs fixed!
      </p>
    </div>
  );
}`,
	testCases: [
		{
			description: "Should add filter to useEffect dependency array",
			expected: "useEffect only runs when filter changes",
		},
		{
			description: "Should not mutate state when adding tasks",
			expected: "New array is created with spread operator",
		},
		{
			description: "Should not mutate task objects when toggling",
			expected: "New task objects are created with spread operator",
		},
		{
			description: "Should add key prop to list items",
			expected: "Each li element has a unique key",
		},
	],
	hints: [
		"Bug 1: Add [filter] as the dependency array for useEffect",
		"Bug 2: Use setTasks([...tasks, newTask]) instead of tasks.push()",
		"Bug 3: Use tasks.map() to create new task objects: { ...task, completed: !task.completed }",
		"Bug 4: Add key={task.id} to the <li> element in the map",
	],
};
