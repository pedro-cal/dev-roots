import type { ChallengeConfig } from "@/types/coding-challenge";

export const challengeConfig: ChallengeConfig = {
	id: "format-01",
	title: "Format Prices and Dates",
	description: "Format currency and dates with locale support using the Intl API.",
	difficulty: "easy",
	initialCode: `import React from 'react';

interface Product {
  id: number;
  name: string;
  price: number; // in cents
  lastUpdated: string; // ISO date string
}

const products: Product[] = [
  { id: 1, name: 'Laptop', price: 129999, lastUpdated: '2024-01-15T10:30:00Z' },
  { id: 2, name: 'Mouse', price: 2999, lastUpdated: '2024-01-16T14:20:00Z' },
  { id: 3, name: 'Keyboard', price: 7999, lastUpdated: '2024-01-17T09:15:00Z' },
];

function formatPrice(cents: number, locale: string = 'en-US'): string {
  // TODO: Convert cents to dollars and format with currency
  // Use Intl.NumberFormat with style: 'currency', currency: 'USD'
  return '';
}

function formatDate(isoDate: string, locale: string = 'en-US'): string {
  // TODO: Format the date as 'Jan 15, 2024'
  // Use Intl.DateTimeFormat with appropriate options
  return '';
}

export default function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Product Catalog</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #333' }}>
            <th style={{ padding: '10px', textAlign: 'left' }}>Product</th>
            <th style={{ padding: '10px', textAlign: 'right' }}>Price</th>
            <th style={{ padding: '10px', textAlign: 'right' }}>Last Updated</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={{ padding: '10px' }}>{product.name}</td>
              <td style={{ padding: '10px', textAlign: 'right' }}>
                {formatPrice(product.price)}
              </td>
              <td style={{ padding: '10px', textAlign: 'right' }}>
                {formatDate(product.lastUpdated)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}`,
	solution: `import React from 'react';

interface Product {
  id: number;
  name: string;
  price: number;
  lastUpdated: string;
}

const products: Product[] = [
  { id: 1, name: 'Laptop', price: 129999, lastUpdated: '2024-01-15T10:30:00Z' },
  { id: 2, name: 'Mouse', price: 2999, lastUpdated: '2024-01-16T14:20:00Z' },
  { id: 3, name: 'Keyboard', price: 7999, lastUpdated: '2024-01-17T09:15:00Z' },
];

function formatPrice(cents: number, locale: string = 'en-US'): string {
  const dollars = cents / 100;
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'USD',
  }).format(dollars);
}

function formatDate(isoDate: string, locale: string = 'en-US'): string {
  const date = new Date(isoDate);
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

export default function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Product Catalog</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #333' }}>
            <th style={{ padding: '10px', textAlign: 'left' }}>Product</th>
            <th style={{ padding: '10px', textAlign: 'right' }}>Price</th>
            <th style={{ padding: '10px', textAlign: 'right' }}>Last Updated</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={{ padding: '10px' }}>{product.name}</td>
              <td style={{ padding: '10px', textAlign: 'right' }}>
                {formatPrice(product.price)}
              </td>
              <td style={{ padding: '10px', textAlign: 'right' }}>
                {formatDate(product.lastUpdated)}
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
			description: "Should format cents as USD currency",
			expected: "$1,299.99",
		},
		{
			description: "Should format ISO date as readable string",
			expected: "Jan 15, 2024",
		},
		{
			description: "Should handle different price values correctly",
			expected: true,
		},
	],
	hints: [
		"Intl.NumberFormat takes locale and options object with style and currency",
		"Convert cents to dollars by dividing by 100",
		"Intl.DateTimeFormat options include year, month, and day formats",
	],
};

