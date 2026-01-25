# Common React Coding Challenges for Frontend Interviews (5 YOE)

Preparing for a React interview (especially in startups or mid-sized companies) often means practicing live-coding tasks that mirror real-world scenarios. These challenges typically cover core skills like state management, data fetching, user interactions, and code refactoring. In fact, fetching data and handling state are considered **“interview staples”** for front-end roles, and experienced candidates are often expected to demonstrate performance optimizations (e.g. implementing a debounced search) as well.

Below is a comprehensive list of common React coding challenges, ranked by how frequently they tend to appear in interviews for a mid-level React engineer.

---

## 1. Build a To-Do List with CRUD Functionality

Implement a simple to-do list component where users can add new tasks, remove tasks, and mark tasks as completed (toggling their done state). This tests basic state management (using `useState` or similar) and list rendering/updating logic – a bread-and-butter exercise for any React developer.

## 2. Fetch and Display Data from an API

Create a component that fetches data from a REST API and displays the results in a list or table. Include handling of loading and error states to showcase proper use of `useEffect` for data fetching. Data fetching is extremely common in front-end work and is often tested in interviews.

## 3. Implement a Search Filter for a List

Build a search bar that filters a list of items in real time as the user types. The component should update state on each keystroke and only display list entries that match the query (case-insensitive matching is typical). This challenge checks understanding of controlled inputs, list filtering (data manipulation), and efficient re-rendering.

## 4. Create a Form with Validation

Develop a simple form (e.g. a user registration or login form) with multiple fields such as username, email, and password. Manage the form state and validate inputs (e.g. required fields, proper email format), displaying appropriate error messages for invalid input. This assesses controlled components, form state, and validation logic.

## 5. Implement a Modal Dialog (Show/Hide UI)

Create a reusable modal component that can open and close based on user interaction. For example, clicking an “Open Modal” button should display a modal overlay with content and a close action. This tests conditional rendering, state control, and basic UI interaction patterns.

## 6. Sort a List of Data on User Action

Given a list of data (e.g. an array of user objects), implement sorting (ascending/descending) triggered by a button or toggle. This evaluates array manipulation, immutability, and correct state updates in React.

## 7. Optimize a Search with Debouncing

Enhance a search input so it doesn’t trigger filtering or API requests on every keystroke, but waits for a pause (e.g. 300ms). Implement a debounce mechanism (via `setTimeout` or a custom hook). This is a common performance-oriented challenge.

## 8. Theme Toggle Using Context API

Implement global state management with React Context by creating a theme context (light/dark mode). Add a toggle that updates the context and propagates changes across consuming components. This demonstrates understanding of context, providers, and avoiding prop drilling.

## 9. Debug and Fix a Bug in an Existing React Codebase

You may be given a small component or app with a bug and asked to identify and fix it. For example, a list renders incorrect values or doesn’t update properly. This tests debugging skills, code reading, and understanding of React behavior (state, keys, effects).

## 10. Refactor a Class Component to a Functional Component (with Hooks)

Convert a class-based component into a functional one using hooks. For example, rewrite a `Counter` class using `useState` and `useEffect`. This checks familiarity with both paradigms and modern React best practices.

## 11. Create a Custom Hook for Reusable Logic

Build a custom hook (e.g. `useFetch`) that encapsulates reusable logic such as data fetching, loading, and error handling. Use the hook inside a component to simplify code. This demonstrates abstraction, refactoring skills, and deeper hook knowledge.

---

Practicing these challenges will help cover the full spectrum of skills expected from a React engineer with ~5 years of experience — from core state and effect management to performance optimization, debugging, and clean abstractions.

Good luck with your preparation!

---

## Sources

- Allen Jones, _“Live Coding React Interview Questions”_ — DEV Community
- Ravi Sharma, _“Top 10 ReactJS Coding Interview Challenges for 2025”_ — JavaScript in Plain English
- Profy.dev, _“Real-World React Coding Challenges For Your Interview Preparation”_
- Shashipraba Perera, _“React Coding Interview Questions & Challenges”_ — Stackademic
- GreatFrontEnd, _“Practice 50 React Interview Questions”_
- Duffman (Dev.to), _“7 Free React Challenges You Should Complete Before a Frontend Interview”_
