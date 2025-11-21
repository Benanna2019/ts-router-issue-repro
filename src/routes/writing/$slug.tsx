import { PostDetail } from '@/components/Writing/PostDetail'
import { createFileRoute, useParams } from '@tanstack/react-router'

// Hardcoded post data for testing
const MOCK_POSTS_BY_SLUG: Record<string, any> = {
    'getting-started-with-tanstack-router': {
        _id: 'test-post-1' as any,
        slug: 'getting-started-with-tanstack-router',
        title: 'Getting Started with TanStack Router',
        description: 'Learn how to set up and use TanStack Router in your React applications',
        publishedAt: Date.now() - 86400000 * 2,
        text: `# Getting Started with TanStack Router

TanStack Router is a powerful routing library for React applications that provides type-safe routing, nested layouts, and excellent developer experience.

## Features

- **Type-safe routing** - Full TypeScript support with autocomplete
- **Nested layouts** - Create complex layout hierarchies
- **Data loading** - Built-in data fetching and caching
- **Search params** - Type-safe query parameters
- **Dev tools** - Excellent debugging experience

## Installation

\`\`\`bash
npm install @tanstack/react-router
\`\`\`

## Basic Setup

First, create your route files in the \`src/routes\` directory:

\`\`\`tsx
// src/routes/index.tsx
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return <div>Welcome!</div>
}
\`\`\`

Then set up your router in your main file:

\`\`\`tsx
import { createRouter, RouterProvider } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'

const router = createRouter({ routeTree })

function App() {
  return <RouterProvider router={router} />
}
\`\`\`

## Creating Routes

Routes are file-based. Create files like:
- \`routes/index.tsx\` → \`/\`
- \`routes/about.tsx\` → \`/about\`
- \`routes/posts/$id.tsx\` → \`/posts/:id\`

## Layouts

You can create layouts by using parent routes:

\`\`\`tsx
// routes/__root.tsx
export const Route = createFileRoute('/__root')({
  component: RootLayout,
})

function RootLayout() {
  return (
    <div>
      <Header />
      <Outlet />
      <Footer />
    </div>
  )
}
\`\`\`

## Conclusion

TanStack Router makes building complex React applications a breeze. Start building today!`,
        excerpt: 'Learn how to set up and use TanStack Router in your React applications',
        status: 'published' as const,
        userId: 'test-user-1' as any,
    },
    'understanding-react-layouts': {
        _id: 'test-post-2' as any,
        slug: 'understanding-react-layouts',
        title: 'Understanding React Layouts',
        description: 'A deep dive into how layouts work in React applications',
        publishedAt: Date.now() - 86400000 * 5,
        text: `# Understanding React Layouts

Layouts are a crucial part of building modern web applications. They allow you to create reusable UI structures that wrap your page content.

## What are Layouts?

A layout is a component that wraps multiple pages or routes, providing a consistent structure across your application. Think of it as a template that defines the overall structure of your pages.

## Benefits

### Consistent UI
Layouts ensure that all pages share common elements like headers, footers, and navigation bars.

### Shared Navigation
You can include navigation menus that persist across different pages.

### Better Code Organization
By separating layout logic from page logic, your code becomes more maintainable.

## Implementation Patterns

### Pattern 1: Layout Component
\`\`\`tsx
function Layout({ children }) {
  return (
    <div>
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  )
}
\`\`\`

### Pattern 2: Nested Layouts
You can nest layouts to create complex hierarchies:

\`\`\`tsx
function AppLayout({ children }) {
  return <div className="app">{children}</div>
}

function DashboardLayout({ children }) {
  return (
    <AppLayout>
      <Sidebar />
      <div className="dashboard">{children}</div>
    </AppLayout>
  )
}
\`\`\`

## Best Practices

1. Keep layouts simple and focused
2. Use composition over configuration
3. Make layouts reusable
4. Consider responsive design

## Conclusion

Understanding layouts is key to building scalable React applications.`,
        excerpt: 'A deep dive into how layouts work in React applications',
        status: 'published' as const,
        userId: 'test-user-1' as any,
    },
    'testing-your-components': {
        _id: 'test-post-3' as any,
        slug: 'testing-your-components',
        title: 'Testing Your Components',
        description: 'Best practices for testing React components',
        publishedAt: Date.now() - 86400000 * 7,
        text: `# Testing Your Components

Testing is essential for maintaining quality code and ensuring your application works as expected.

## Why Test?

### Catch Bugs Early
Tests help you find issues before they reach production.

### Document Behavior
Tests serve as living documentation of how your components should behave.

### Enable Refactoring
With good test coverage, you can refactor with confidence.

## Tools

### Vitest
Fast unit test runner with great TypeScript support.

### React Testing Library
Focuses on testing components from the user's perspective.

### Jest
Popular testing framework with extensive ecosystem.

## Best Practices

### 1. Test User Behavior
Focus on what users see and do, not implementation details.

\`\`\`tsx
// Good
test('displays error message when form is invalid', () => {
  render(<LoginForm />)
  fireEvent.click(screen.getByText('Submit'))
  expect(screen.getByText('Please enter your email')).toBeInTheDocument()
})

// Bad
test('calls validateEmail function', () => {
  // Testing implementation details
})
\`\`\`

### 2. Use Descriptive Test Names
Test names should clearly describe what is being tested.

### 3. Keep Tests Simple
Each test should verify one thing.

### 4. Use Test Data Builders
Create helper functions to build test data consistently.

## Common Patterns

### Testing User Interactions
\`\`\`tsx
test('updates input value', () => {
  render(<Input />)
  const input = screen.getByRole('textbox')
  fireEvent.change(input, { target: { value: 'test' } })
  expect(input).toHaveValue('test')
})
\`\`\`

### Testing Async Operations
\`\`\`tsx
test('loads data on mount', async () => {
  render(<DataComponent />)
  await waitFor(() => {
    expect(screen.getByText('Loaded')).toBeInTheDocument()
  })
})
\`\`\`

## Conclusion

Good tests are an investment in your codebase's future. Write tests that focus on user behavior and keep them maintainable.`,
        excerpt: 'Best practices for testing React components',
        status: 'published' as const,
        userId: 'test-user-1' as any,
    },
}

export const Route = createFileRoute('/writing/$slug')({
  component: RouteComponent,
})

function RouteComponent() {
  const { slug } = useParams({ from: '/writing/$slug' })
  const post = MOCK_POSTS_BY_SLUG[slug] || null
  
  return <PostDetail post={post} />
}
