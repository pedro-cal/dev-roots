# API Response Data Manipulation Challenges

Real-world data manipulation patterns for React applications. These challenges cover the essential skills for transforming, aggregating, and handling API responses in production applications.

---

## 1. Normalize User List (Transform)

**Difficulty:** Medium

Convert an array of users into a normalized structure with `byId` and `ids` arrays for efficient lookups. This pattern is commonly used in Redux and state management libraries.

**Skills:** Normalization, reduce, data structures

---

## 2. Group Transactions by Date (Aggregate)

**Difficulty:** Medium

Group an array of transactions by date and calculate daily totals. Practice groupBy patterns and date handling in JavaScript.

**Skills:** groupBy, reduce, date handling

---

## 3. Cursor-Based Pagination (Sort + Paginate)

**Difficulty:** Hard

Implement stable sorting and cursor-based pagination for a large dataset. Learn the difference between offset-based and cursor-based pagination patterns.

**Skills:** Sorting, pagination, cursors, stable sorting

---

## 4. Join Users with Posts (Enrich)

**Difficulty:** Medium

Join two related datasets (users and posts) by ID references and handle missing relations gracefully. Practice data denormalization patterns.

**Skills:** Joins, relations, data enrichment, denormalization

---

## 5. Format Prices and Dates (Format)

**Difficulty:** Easy

Format currency values and dates with locale support using the Intl API. Handle different currencies, time zones, and locales.

**Skills:** i18n, formatting, Intl API

---

## 6. Handle API Errors Gracefully (Errors/Edges)

**Difficulty:** Medium

Handle various error scenarios including empty responses, partial data, network errors, and bad status codes. Implement graceful UI states and fallbacks.

**Skills:** Error handling, edge cases, UI states, resilience

---

## 7. Sequential Dependent Fetches (Async Sequencing)

**Difficulty:** Hard

Fetch user data from one endpoint, then use that data to fetch related posts from another endpoint. Manage dependent async operations and error propagation.

**Skills:** Async/await, promises, dependent fetches, error propagation

---

## 8. Fix Infinite Render Loop (React Timing)

**Difficulty:** Medium

Identify and fix an infinite render loop caused by incorrect useEffect dependencies. Understand React's render cycle, microtasks vs macrotasks, and effect timing.

**Skills:** useEffect, dependencies, React lifecycle, debugging

---

## Why These Challenges Matter

Working with API responses is a core skill for React developers. These challenges teach:

- **Performance:** Normalize data for O(1) lookups instead of O(n) searches
- **User Experience:** Handle loading states, errors, and edge cases gracefully
- **Code Quality:** Write maintainable data transformation pipelines
- **Real-world Patterns:** Use industry-standard patterns (normalization, pagination, i18n)
- **Async Mastery:** Manage complex async flows without race conditions

Each challenge includes starter code, test cases, and a reference solution.
