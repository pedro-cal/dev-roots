import type { ChallengeConfig } from "@/types/coding-challenge";

export const challengeConfig: ChallengeConfig = {
	id: "forms-01",
	title: "Create a Form with Validation",
	description: "Build a registration form with multiple fields and validation. Display error messages for invalid inputs and prevent submission when validation fails.",
	difficulty: "medium",
	initialCode: `import React, { useState } from 'react';

interface FormData {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}

interface FormErrors {
  username?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

export default function App() {
  const [formData, setFormData] = useState<FormData>({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // TODO: Implement validation logic
    // 1. Username: required, min 3 characters
    // 2. Email: required, must contain @ and .
    // 3. Password: required, min 6 characters
    // 4. Confirm Password: must match password

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // TODO: Call validateForm() and only set submitted to true if valid
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData({ ...formData, [field]: value });
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors({ ...errors, [field]: undefined });
    }
  };

  if (submitted) {
    return (
      <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '400px' }}>
        <div style={{ 
          padding: '20px', 
          backgroundColor: '#4CAF50', 
          color: 'white', 
          borderRadius: '8px',
          textAlign: 'center'
        }}>
          <h2>✓ Registration Successful!</h2>
          <p>Welcome, {formData.username}!</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '400px' }}>
      <h2>User Registration</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold' }}>
            Username
          </label>
          <input
            type="text"
            value={formData.username}
            onChange={(e) => handleChange('username', e.target.value)}
            style={{
              width: '100%',
              padding: '8px',
              fontSize: '14px',
              border: errors.username ? '2px solid #f44336' : '1px solid #ddd',
              borderRadius: '4px',
              boxSizing: 'border-box'
            }}
          />
          {errors.username && (
            <p style={{ color: '#f44336', fontSize: '12px', margin: '4px 0 0 0' }}>
              {errors.username}
            </p>
          )}
        </div>

        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold' }}>
            Email
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            style={{
              width: '100%',
              padding: '8px',
              fontSize: '14px',
              border: errors.email ? '2px solid #f44336' : '1px solid #ddd',
              borderRadius: '4px',
              boxSizing: 'border-box'
            }}
          />
          {errors.email && (
            <p style={{ color: '#f44336', fontSize: '12px', margin: '4px 0 0 0' }}>
              {errors.email}
            </p>
          )}
        </div>

        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold' }}>
            Password
          </label>
          <input
            type="password"
            value={formData.password}
            onChange={(e) => handleChange('password', e.target.value)}
            style={{
              width: '100%',
              padding: '8px',
              fontSize: '14px',
              border: errors.password ? '2px solid #f44336' : '1px solid #ddd',
              borderRadius: '4px',
              boxSizing: 'border-box'
            }}
          />
          {errors.password && (
            <p style={{ color: '#f44336', fontSize: '12px', margin: '4px 0 0 0' }}>
              {errors.password}
            </p>
          )}
        </div>

        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold' }}>
            Confirm Password
          </label>
          <input
            type="password"
            value={formData.confirmPassword}
            onChange={(e) => handleChange('confirmPassword', e.target.value)}
            style={{
              width: '100%',
              padding: '8px',
              fontSize: '14px',
              border: errors.confirmPassword ? '2px solid #f44336' : '1px solid #ddd',
              borderRadius: '4px',
              boxSizing: 'border-box'
            }}
          />
          {errors.confirmPassword && (
            <p style={{ color: '#f44336', fontSize: '12px', margin: '4px 0 0 0' }}>
              {errors.confirmPassword}
            </p>
          )}
        </div>

        <button 
          type="submit"
          style={{
            width: '100%',
            padding: '12px',
            fontSize: '16px',
            backgroundColor: '#2196F3',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          Register
        </button>
      </form>
    </div>
  );
}`,
	solution: `import React, { useState } from 'react';

interface FormData {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}

interface FormErrors {
  username?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

export default function App() {
  const [formData, setFormData] = useState<FormData>({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
    } else if (formData.username.length < 3) {
      newErrors.username = 'Username must be at least 3 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!formData.email.includes('@') || !formData.email.includes('.')) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      setSubmitted(true);
    }
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: undefined });
    }
  };

  if (submitted) {
    return (
      <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '400px' }}>
        <div style={{ 
          padding: '20px', 
          backgroundColor: '#4CAF50', 
          color: 'white', 
          borderRadius: '8px',
          textAlign: 'center'
        }}>
          <h2>✓ Registration Successful!</h2>
          <p>Welcome, {formData.username}!</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '400px' }}>
      <h2>User Registration</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold' }}>
            Username
          </label>
          <input
            type="text"
            value={formData.username}
            onChange={(e) => handleChange('username', e.target.value)}
            style={{
              width: '100%',
              padding: '8px',
              fontSize: '14px',
              border: errors.username ? '2px solid #f44336' : '1px solid #ddd',
              borderRadius: '4px',
              boxSizing: 'border-box'
            }}
          />
          {errors.username && (
            <p style={{ color: '#f44336', fontSize: '12px', margin: '4px 0 0 0' }}>
              {errors.username}
            </p>
          )}
        </div>

        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold' }}>
            Email
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            style={{
              width: '100%',
              padding: '8px',
              fontSize: '14px',
              border: errors.email ? '2px solid #f44336' : '1px solid #ddd',
              borderRadius: '4px',
              boxSizing: 'border-box'
            }}
          />
          {errors.email && (
            <p style={{ color: '#f44336', fontSize: '12px', margin: '4px 0 0 0' }}>
              {errors.email}
            </p>
          )}
        </div>

        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold' }}>
            Password
          </label>
          <input
            type="password"
            value={formData.password}
            onChange={(e) => handleChange('password', e.target.value)}
            style={{
              width: '100%',
              padding: '8px',
              fontSize: '14px',
              border: errors.password ? '2px solid #f44336' : '1px solid #ddd',
              borderRadius: '4px',
              boxSizing: 'border-box'
            }}
          />
          {errors.password && (
            <p style={{ color: '#f44336', fontSize: '12px', margin: '4px 0 0 0' }}>
              {errors.password}
            </p>
          )}
        </div>

        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '4px', fontWeight: 'bold' }}>
            Confirm Password
          </label>
          <input
            type="password"
            value={formData.confirmPassword}
            onChange={(e) => handleChange('confirmPassword', e.target.value)}
            style={{
              width: '100%',
              padding: '8px',
              fontSize: '14px',
              border: errors.confirmPassword ? '2px solid #f44336' : '1px solid #ddd',
              borderRadius: '4px',
              boxSizing: 'border-box'
            }}
          />
          {errors.confirmPassword && (
            <p style={{ color: '#f44336', fontSize: '12px', margin: '4px 0 0 0' }}>
              {errors.confirmPassword}
            </p>
          )}
        </div>

        <button 
          type="submit"
          style={{
            width: '100%',
            padding: '12px',
            fontSize: '16px',
            backgroundColor: '#2196F3',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          Register
        </button>
      </form>
    </div>
  );
}`,
	testCases: [
		{
			description: "Should show error for username less than 3 characters",
			expected: "Username validation error is displayed",
		},
		{
			description: "Should show error for invalid email format",
			expected: "Email validation error is displayed",
		},
		{
			description: "Should show error for password less than 6 characters",
			expected: "Password validation error is displayed",
		},
		{
			description: "Should show error when passwords don't match",
			expected: "Confirm password validation error is displayed",
		},
		{
			description: "Should submit successfully when all fields are valid",
			expected: "Success message is shown",
		},
	],
	hints: [
		"Check each field in validateForm() and add error messages to the newErrors object",
		"Use .trim() to check if required fields are not empty",
		"For email validation, check if it includes both '@' and '.'",
		"Compare password and confirmPassword fields to ensure they match",
	],
};
