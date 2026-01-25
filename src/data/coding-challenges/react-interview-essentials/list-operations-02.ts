import type { ChallengeConfig } from "@/types/coding-challenge";

export const challengeConfig: ChallengeConfig = {
	id: "list-operations-02",
	title: "Sort a List of Data",
	description: "Implement ascending and descending sorting for a list of objects. Toggle between sort directions on button click.",
	difficulty: "easy",
	initialCode: `import React, { useState } from 'react';

interface Employee {
  id: number;
  name: string;
  department: string;
  salary: number;
  joinDate: string;
}

const employees: Employee[] = [
  { id: 1, name: 'Alice Johnson', department: 'Engineering', salary: 95000, joinDate: '2020-03-15' },
  { id: 2, name: 'Bob Smith', department: 'Marketing', salary: 72000, joinDate: '2021-07-22' },
  { id: 3, name: 'Charlie Brown', department: 'Engineering', salary: 88000, joinDate: '2019-11-10' },
  { id: 4, name: 'Diana Prince', department: 'Sales', salary: 81000, joinDate: '2022-01-05' },
  { id: 5, name: 'Eve Davis', department: 'Engineering', salary: 105000, joinDate: '2018-05-20' },
];

type SortField = 'name' | 'salary' | 'joinDate';
type SortDirection = 'asc' | 'desc';

export default function App() {
  const [sortField, setSortField] = useState<SortField>('name');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

  const toggleSort = (field: SortField) => {
    // TODO: Implement sort toggling logic
    // If clicking the same field, toggle direction
    // If clicking a different field, set it as the new sort field with 'asc' direction
  };

  // TODO: Implement sorting logic
  // Sort the employees array based on sortField and sortDirection
  // Remember to create a new array (don't mutate the original)
  const sortedEmployees = employees;

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '800px' }}>
      <h2>Employee Directory</h2>
      
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <button 
          onClick={() => toggleSort('name')}
          style={{
            padding: '8px 16px',
            cursor: 'pointer',
            backgroundColor: sortField === 'name' ? '#2196F3' : '#f0f0f0',
            color: sortField === 'name' ? 'white' : 'black',
            border: 'none',
            borderRadius: '4px'
          }}
        >
          Sort by Name {sortField === 'name' && (sortDirection === 'asc' ? '↑' : '↓')}
        </button>
        <button 
          onClick={() => toggleSort('salary')}
          style={{
            padding: '8px 16px',
            cursor: 'pointer',
            backgroundColor: sortField === 'salary' ? '#2196F3' : '#f0f0f0',
            color: sortField === 'salary' ? 'white' : 'black',
            border: 'none',
            borderRadius: '4px'
          }}
        >
          Sort by Salary {sortField === 'salary' && (sortDirection === 'asc' ? '↑' : '↓')}
        </button>
        <button 
          onClick={() => toggleSort('joinDate')}
          style={{
            padding: '8px 16px',
            cursor: 'pointer',
            backgroundColor: sortField === 'joinDate' ? '#2196F3' : '#f0f0f0',
            color: sortField === 'joinDate' ? 'white' : 'black',
            border: 'none',
            borderRadius: '4px'
          }}
        >
          Sort by Join Date {sortField === 'joinDate' && (sortDirection === 'asc' ? '↑' : '↓')}
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {sortedEmployees.map((employee) => (
          <div 
            key={employee.id}
            style={{
              padding: '16px',
              backgroundColor: '#f9f9f9',
              borderRadius: '8px',
              border: '1px solid #e0e0e0'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: '0 0 4px 0', color: '#333' }}>{employee.name}</h3>
                <p style={{ margin: 0, color: '#666', fontSize: '14px' }}>{employee.department}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#4CAF50' }}>
                  \${employee.salary.toLocaleString()}
                </div>
                <div style={{ fontSize: '12px', color: '#999', marginTop: '4px' }}>
                  Joined: {employee.joinDate}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}`,
	solution: `import React, { useState } from 'react';

interface Employee {
  id: number;
  name: string;
  department: string;
  salary: number;
  joinDate: string;
}

const employees: Employee[] = [
  { id: 1, name: 'Alice Johnson', department: 'Engineering', salary: 95000, joinDate: '2020-03-15' },
  { id: 2, name: 'Bob Smith', department: 'Marketing', salary: 72000, joinDate: '2021-07-22' },
  { id: 3, name: 'Charlie Brown', department: 'Engineering', salary: 88000, joinDate: '2019-11-10' },
  { id: 4, name: 'Diana Prince', department: 'Sales', salary: 81000, joinDate: '2022-01-05' },
  { id: 5, name: 'Eve Davis', department: 'Engineering', salary: 105000, joinDate: '2018-05-20' },
];

type SortField = 'name' | 'salary' | 'joinDate';
type SortDirection = 'asc' | 'desc';

export default function App() {
  const [sortField, setSortField] = useState<SortField>('name');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

  const toggleSort = (field: SortField) => {
    if (field === sortField) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const sortedEmployees = [...employees].sort((a, b) => {
    let aValue = a[sortField];
    let bValue = b[sortField];

    if (typeof aValue === 'string') {
      aValue = aValue.toLowerCase();
      bValue = (bValue as string).toLowerCase();
    }

    if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
    if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '800px' }}>
      <h2>Employee Directory</h2>
      
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <button 
          onClick={() => toggleSort('name')}
          style={{
            padding: '8px 16px',
            cursor: 'pointer',
            backgroundColor: sortField === 'name' ? '#2196F3' : '#f0f0f0',
            color: sortField === 'name' ? 'white' : 'black',
            border: 'none',
            borderRadius: '4px'
          }}
        >
          Sort by Name {sortField === 'name' && (sortDirection === 'asc' ? '↑' : '↓')}
        </button>
        <button 
          onClick={() => toggleSort('salary')}
          style={{
            padding: '8px 16px',
            cursor: 'pointer',
            backgroundColor: sortField === 'salary' ? '#2196F3' : '#f0f0f0',
            color: sortField === 'salary' ? 'white' : 'black',
            border: 'none',
            borderRadius: '4px'
          }}
        >
          Sort by Salary {sortField === 'salary' && (sortDirection === 'asc' ? '↑' : '↓')}
        </button>
        <button 
          onClick={() => toggleSort('joinDate')}
          style={{
            padding: '8px 16px',
            cursor: 'pointer',
            backgroundColor: sortField === 'joinDate' ? '#2196F3' : '#f0f0f0',
            color: sortField === 'joinDate' ? 'white' : 'black',
            border: 'none',
            borderRadius: '4px'
          }}
        >
          Sort by Join Date {sortField === 'joinDate' && (sortDirection === 'asc' ? '↑' : '↓')}
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {sortedEmployees.map((employee) => (
          <div 
            key={employee.id}
            style={{
              padding: '16px',
              backgroundColor: '#f9f9f9',
              borderRadius: '8px',
              border: '1px solid #e0e0e0'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: '0 0 4px 0', color: '#333' }}>{employee.name}</h3>
                <p style={{ margin: 0, color: '#666', fontSize: '14px' }}>{employee.department}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#4CAF50' }}>
                  \${employee.salary.toLocaleString()}
                </div>
                <div style={{ fontSize: '12px', color: '#999', marginTop: '4px' }}>
                  Joined: {employee.joinDate}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}`,
	testCases: [
		{
			description: "Should sort employees by name in ascending order",
			expected: "Alice, Bob, Charlie, Diana, Eve",
		},
		{
			description: "Should toggle sort direction when clicking same field",
			expected: "Direction toggles between asc and desc",
		},
		{
			description: "Should sort by salary correctly",
			expected: "Employees sorted by salary amount",
		},
		{
			description: "Should not mutate original array",
			expected: "Original employees array remains unchanged",
		},
	],
	hints: [
		"Use the spread operator [...employees] to create a copy before sorting",
		"Array.sort() with a comparator function: return -1, 0, or 1 based on comparison",
		"For strings, convert to lowercase before comparing for case-insensitive sorting",
	],
};
