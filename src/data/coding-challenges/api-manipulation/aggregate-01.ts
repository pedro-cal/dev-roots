import type { ChallengeConfig } from "@/types/coding-challenge";

export const challengeConfig: ChallengeConfig = {
	id: "aggregate-01",
	title: "Group Transactions by Date",
	description: "Group transactions by date and calculate daily totals for financial reporting.",
	difficulty: "medium",
	initialCode: `import React from 'react';

interface Transaction {
  id: number;
  date: string;
  amount: number;
  description: string;
}

interface DailyTotal {
  date: string;
  total: number;
  count: number;
}

const transactions: Transaction[] = [
  { id: 1, date: '2024-01-15', amount: 100, description: 'Coffee' },
  { id: 2, date: '2024-01-15', amount: 50, description: 'Lunch' },
  { id: 3, date: '2024-01-16', amount: 200, description: 'Groceries' },
  { id: 4, date: '2024-01-16', amount: 75, description: 'Gas' },
  { id: 5, date: '2024-01-17', amount: 150, description: 'Dinner' },
];

function aggregateByDate(transactions: Transaction[]): DailyTotal[] {
  // TODO: Group transactions by date and calculate totals
  // Return an array of { date, total, count } objects
  return [];
}

export default function App() {
  const dailyTotals = aggregateByDate(transactions);
  
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Daily Transaction Totals</h2>
      <table style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #333' }}>
            <th style={{ padding: '8px', textAlign: 'left' }}>Date</th>
            <th style={{ padding: '8px', textAlign: 'right' }}>Count</th>
            <th style={{ padding: '8px', textAlign: 'right' }}>Total</th>
          </tr>
        </thead>
        <tbody>
          {dailyTotals.map((day) => (
            <tr key={day.date} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={{ padding: '8px' }}>{day.date}</td>
              <td style={{ padding: '8px', textAlign: 'right' }}>{day.count}</td>
              <td style={{ padding: '8px', textAlign: 'right' }}>
                \${day.total.toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}`,
	solution: `import React from 'react';

interface Transaction {
  id: number;
  date: string;
  amount: number;
  description: string;
}

interface DailyTotal {
  date: string;
  total: number;
  count: number;
}

const transactions: Transaction[] = [
  { id: 1, date: '2024-01-15', amount: 100, description: 'Coffee' },
  { id: 2, date: '2024-01-15', amount: 50, description: 'Lunch' },
  { id: 3, date: '2024-01-16', amount: 200, description: 'Groceries' },
  { id: 4, date: '2024-01-16', amount: 75, description: 'Gas' },
  { id: 5, date: '2024-01-17', amount: 150, description: 'Dinner' },
];

function aggregateByDate(transactions: Transaction[]): DailyTotal[] {
  const grouped = transactions.reduce((acc, transaction) => {
    if (!acc[transaction.date]) {
      acc[transaction.date] = { date: transaction.date, total: 0, count: 0 };
    }
    acc[transaction.date].total += transaction.amount;
    acc[transaction.date].count += 1;
    return acc;
  }, {} as Record<string, DailyTotal>);
  
  return Object.values(grouped);
}

export default function App() {
  const dailyTotals = aggregateByDate(transactions);
  
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Daily Transaction Totals</h2>
      <table style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #333' }}>
            <th style={{ padding: '8px', textAlign: 'left' }}>Date</th>
            <th style={{ padding: '8px', textAlign: 'right' }}>Count</th>
            <th style={{ padding: '8px', textAlign: 'right' }}>Total</th>
          </tr>
        </thead>
        <tbody>
          {dailyTotals.map((day) => (
            <tr key={day.date} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={{ padding: '8px' }}>{day.date}</td>
              <td style={{ padding: '8px', textAlign: 'right' }}>{day.count}</td>
              <td style={{ padding: '8px', textAlign: 'right' }}>
                \${day.total.toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}`,
	testCases: [
		{
			description: "Should group transactions by date",
			expected: 3,
		},
		{
			description: "Should calculate correct totals for 2024-01-15",
			expected: 150,
		},
		{
			description: "Should count transactions per day correctly",
			expected: 2,
		},
	],
	hints: [
		"Use reduce to build an object where keys are dates",
		"For each date, track both the total amount and count",
		"Convert the grouped object to an array using Object.values()",
	],
};

