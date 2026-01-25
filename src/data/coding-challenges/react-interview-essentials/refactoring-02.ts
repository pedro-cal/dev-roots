import type { ChallengeConfig } from "@/types/coding-challenge";

export const challengeConfig: ChallengeConfig = {
	id: "refactoring-02",
	title: "Refactor Class to Functional Component",
	description: "Convert a class-based Counter component to a functional component using React hooks. Maintain the same functionality while modernizing the code.",
	difficulty: "easy",
	initialCode: `import React, { Component } from 'react';

// This is the OLD class-based component
class Counter extends Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0,
      step: 1
    };
  }

  componentDidMount() {
    console.log('Counter mounted');
    document.title = \`Count: \${this.state.count}\`;
  }

  componentDidUpdate() {
    document.title = \`Count: \${this.state.count}\`;
  }

  increment = () => {
    this.setState({ count: this.state.count + this.state.step });
  };

  decrement = () => {
    this.setState({ count: this.state.count - this.state.step });
  };

  reset = () => {
    this.setState({ count: 0 });
  };

  setStep = (step) => {
    this.setState({ step });
  };

  render() {
    return (
      <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '400px' }}>
        <h2>Counter (Class Component)</h2>
        
        <div style={{ 
          fontSize: '48px', 
          fontWeight: 'bold', 
          textAlign: 'center',
          margin: '20px 0',
          color: '#2196F3'
        }}>
          {this.state.count}
        </div>

        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
          <button 
            onClick={this.decrement}
            style={{
              flex: 1,
              padding: '12px',
              fontSize: '18px',
              backgroundColor: '#f44336',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            -
          </button>
          <button 
            onClick={this.increment}
            style={{
              flex: 1,
              padding: '12px',
              fontSize: '18px',
              backgroundColor: '#4CAF50',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            +
          </button>
        </div>

        <button 
          onClick={this.reset}
          style={{
            width: '100%',
            padding: '10px',
            marginBottom: '20px',
            backgroundColor: '#9E9E9E',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Reset
        </button>

        <div style={{ marginTop: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
            Step size: {this.state.step}
          </label>
          <input
            type="range"
            min="1"
            max="10"
            value={this.state.step}
            onChange={(e) => this.setStep(Number(e.target.value))}
            style={{ width: '100%' }}
          />
        </div>
      </div>
    );
  }
}

// TODO: Refactor the Counter class component above to a functional component
// Use useState for state management and useEffect for lifecycle methods
// Keep all the same functionality!

export default function App() {
  return <Counter />;
}`,
	solution: `import React, { useState, useEffect } from 'react';

// Refactored functional component
function Counter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  useEffect(() => {
    console.log('Counter mounted');
  }, []);

  useEffect(() => {
    document.title = \`Count: \${count}\`;
  }, [count]);

  const increment = () => {
    setCount(count + step);
  };

  const decrement = () => {
    setCount(count - step);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '400px' }}>
      <h2>Counter (Functional Component)</h2>
      
      <div style={{ 
        fontSize: '48px', 
        fontWeight: 'bold', 
        textAlign: 'center',
        margin: '20px 0',
        color: '#2196F3'
      }}>
        {count}
      </div>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <button 
          onClick={decrement}
          style={{
            flex: 1,
            padding: '12px',
            fontSize: '18px',
            backgroundColor: '#f44336',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          -
        </button>
        <button 
          onClick={increment}
          style={{
            flex: 1,
            padding: '12px',
            fontSize: '18px',
            backgroundColor: '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          +
        </button>
      </div>

      <button 
        onClick={reset}
        style={{
          width: '100%',
          padding: '10px',
          marginBottom: '20px',
          backgroundColor: '#9E9E9E',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Reset
      </button>

      <div style={{ marginTop: '20px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
          Step size: {step}
        </label>
        <input
          type="range"
          min="1"
          max="10"
          value={step}
          onChange={(e) => setStep(Number(e.target.value))}
          style={{ width: '100%' }}
        />
      </div>
    </div>
  );
}

export default function App() {
  return <Counter />;
}`,
	testCases: [
		{
			description: "Should use useState instead of this.state",
			expected: "State is managed with useState hooks",
		},
		{
			description: "Should use useEffect for componentDidMount",
			expected: "useEffect with empty dependency array for mount",
		},
		{
			description: "Should use useEffect for componentDidUpdate",
			expected: "useEffect with [count] dependency for updates",
		},
		{
			description: "Should maintain all original functionality",
			expected: "Increment, decrement, reset, and step work correctly",
		},
	],
	hints: [
		"Replace this.state with two useState calls: one for count, one for step",
		"Replace componentDidMount with useEffect(() => {...}, []) - empty array means run once on mount",
		"Replace componentDidUpdate with useEffect(() => {...}, [count]) - runs when count changes",
		"Replace this.setState calls with setCount and setStep",
	],
};
