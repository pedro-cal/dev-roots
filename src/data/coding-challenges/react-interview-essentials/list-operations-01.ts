import type { ChallengeConfig } from "@/types/coding-challenge";

export const challengeConfig: ChallengeConfig = {
	id: "list-operations-01",
	title: "Implement a Search Filter",
	description: "Build a search bar that filters a list of items in real-time as the user types. Implement case-insensitive matching.",
	difficulty: "easy",
	initialCode: `import React, { useState } from 'react';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
}

const products: Product[] = [
  { id: 1, name: 'Laptop', category: 'Electronics', price: 999 },
  { id: 2, name: 'Smartphone', category: 'Electronics', price: 699 },
  { id: 3, name: 'Headphones', category: 'Audio', price: 199 },
  { id: 4, name: 'Keyboard', category: 'Accessories', price: 79 },
  { id: 5, name: 'Mouse', category: 'Accessories', price: 49 },
  { id: 6, name: 'Monitor', category: 'Electronics', price: 399 },
  { id: 7, name: 'Webcam', category: 'Electronics', price: 129 },
  { id: 8, name: 'Desk Lamp', category: 'Furniture', price: 45 },
];

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');

  // TODO: Implement filtering logic
  // Filter products based on searchQuery (case-insensitive)
  // Search should match against product name or category
  const filteredProducts = products;

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '600px' }}>
      <h2>Product Search</h2>
      
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search products by name or category..."
        style={{
          width: '100%',
          padding: '12px',
          fontSize: '16px',
          marginBottom: '20px',
          border: '2px solid #ddd',
          borderRadius: '8px',
          boxSizing: 'border-box'
        }}
      />

      <p style={{ color: '#666', marginBottom: '16px' }}>
        Found {filteredProducts.length} product(s)
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {filteredProducts.map((product) => (
          <div 
            key={product.id}
            style={{
              padding: '16px',
              backgroundColor: '#f9f9f9',
              borderRadius: '8px',
              border: '1px solid #e0e0e0'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ margin: '0 0 4px 0', color: '#333' }}>{product.name}</h3>
                <p style={{ margin: 0, color: '#666', fontSize: '14px' }}>{product.category}</p>
              </div>
              <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#2196F3' }}>
                \${product.price}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p style={{ textAlign: 'center', color: '#999', marginTop: '20px' }}>
          No products found matching "{searchQuery}"
        </p>
      )}
    </div>
  );
}`,
	solution: `import React, { useState } from 'react';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
}

const products: Product[] = [
  { id: 1, name: 'Laptop', category: 'Electronics', price: 999 },
  { id: 2, name: 'Smartphone', category: 'Electronics', price: 699 },
  { id: 3, name: 'Headphones', category: 'Audio', price: 199 },
  { id: 4, name: 'Keyboard', category: 'Accessories', price: 79 },
  { id: 5, name: 'Mouse', category: 'Accessories', price: 49 },
  { id: 6, name: 'Monitor', category: 'Electronics', price: 399 },
  { id: 7, name: 'Webcam', category: 'Electronics', price: 129 },
  { id: 8, name: 'Desk Lamp', category: 'Furniture', price: 45 },
];

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = products.filter((product) => {
    const query = searchQuery.toLowerCase();
    return (
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query)
    );
  });

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '600px' }}>
      <h2>Product Search</h2>
      
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search products by name or category..."
        style={{
          width: '100%',
          padding: '12px',
          fontSize: '16px',
          marginBottom: '20px',
          border: '2px solid #ddd',
          borderRadius: '8px',
          boxSizing: 'border-box'
        }}
      />

      <p style={{ color: '#666', marginBottom: '16px' }}>
        Found {filteredProducts.length} product(s)
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {filteredProducts.map((product) => (
          <div 
            key={product.id}
            style={{
              padding: '16px',
              backgroundColor: '#f9f9f9',
              borderRadius: '8px',
              border: '1px solid #e0e0e0'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ margin: '0 0 4px 0', color: '#333' }}>{product.name}</h3>
                <p style={{ margin: 0, color: '#666', fontSize: '14px' }}>{product.category}</p>
              </div>
              <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#2196F3' }}>
                \${product.price}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p style={{ textAlign: 'center', color: '#999', marginTop: '20px' }}>
          No products found matching "{searchQuery}"
        </p>
      )}
    </div>
  );
}`,
	testCases: [
		{
			description: "Should filter products by name (case-insensitive)",
			expected: "Searching 'laptop' shows Laptop product",
		},
		{
			description: "Should filter products by category",
			expected: "Searching 'electronics' shows all Electronics products",
		},
		{
			description: "Should show all products when search is empty",
			expected: "Empty search shows all 8 products",
		},
		{
			description: "Should show no results message for non-matching search",
			expected: "Searching 'xyz' shows no results message",
		},
	],
	hints: [
		"Use Array.filter() to create a new filtered array based on the search query",
		"Convert both the search query and product fields to lowercase for case-insensitive matching",
		"Use String.includes() to check if the product name or category contains the search query",
	],
};
