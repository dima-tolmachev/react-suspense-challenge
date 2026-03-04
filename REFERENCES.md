# Student Documentation References

Use these resources while completing the Suspense refactor task.

## Suggested Reading Order

1. [Suspense API](https://react.dev/reference/react/Suspense)
2. [`use(resource)` API](https://react.dev/reference/react/use)
3. [Error Boundary in React Component docs](https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary)
4. [React 19 Upgrade Guide](https://react.dev/blog/2024/04/25/react-19-upgrade-guide)

## Core References

- [Suspense](https://react.dev/reference/react/Suspense)
  - Fallback behavior and boundary placement
  - Notes about what is and is not Suspense-enabled
- [`use(resource)`](https://react.dev/reference/react/use)
  - Reading Promise values in render
  - How rejected Promises flow to Error Boundaries
- [Error Boundary (class component pattern)](https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary)
  - `getDerivedStateFromError`
  - `componentDidCatch`

## Helpful Extra

- [createRoot error callbacks](https://react.dev/reference/react-dom/client/createRoot)
  - `onCaughtError`
  - `onUncaughtError`
  - `onRecoverableError`

## Important Note

React docs note that low-level custom Suspense data source APIs are not fully stable/documented yet.
For this assignment, focus on applying the Suspense and Error Boundary model correctly in this starter app.
