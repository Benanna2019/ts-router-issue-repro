"use client";
import * as React from 'react'

import { ListContainer } from '@/components/ListDetail/ListContainer'
// import { useGetPostsQuery } from '~/graphql/types.generated'

import { PostListItem } from './PostListItem'
import { WritingTitlebar } from './WritingTitlebar'
// import { convexQuery } from '@convex-dev/react-query'
// import { api } from '../../../convex/_generated/api'
// import { useSuspenseQuery } from '@tanstack/react-query'
// import { LoadingSpinner } from '../LoadingSpinner';

// Hardcoded test data
const MOCK_POSTS = [
    {
        _id: 'test-post-1' as any,
        slug: 'getting-started-with-tanstack-router',
        title: 'Getting Started with TanStack Router',
        description: 'Learn how to set up and use TanStack Router in your React applications',
        publishedAt: Date.now() - 86400000 * 2, // 2 days ago
        text: '# Getting Started with TanStack Router\n\nTanStack Router is a powerful routing library for React applications.\n\n## Features\n\n- Type-safe routing\n- Nested layouts\n- Data loading\n- Search params\n\n## Installation\n\n```bash\nnpm install @tanstack/react-router\n```\n\n## Basic Setup\n\nCreate your routes and start building!',
        excerpt: 'Learn how to set up and use TanStack Router in your React applications',
        status: 'published' as const,
        userId: 'test-user-1' as any,
    },
    {
        _id: 'test-post-2' as any,
        slug: 'understanding-react-layouts',
        title: 'Understanding React Layouts',
        description: 'A deep dive into how layouts work in React applications',
        publishedAt: Date.now() - 86400000 * 5, // 5 days ago
        text: '# Understanding React Layouts\n\nLayouts are a crucial part of building modern web applications.\n\n## What are Layouts?\n\nLayouts allow you to create reusable UI structures that wrap your page content.\n\n## Benefits\n\n- Consistent UI across pages\n- Shared navigation\n- Better code organization\n\n## Implementation\n\nUse layout components to wrap your routes and create a consistent user experience.',
        excerpt: 'A deep dive into how layouts work in React applications',
        status: 'published' as const,
        userId: 'test-user-1' as any,
    },
    {
        _id: 'test-post-3' as any,
        slug: 'testing-your-components',
        title: 'Testing Your Components',
        description: 'Best practices for testing React components',
        publishedAt: Date.now() - 86400000 * 7, // 7 days ago
        text: '# Testing Your Components\n\nTesting is essential for maintaining quality code.\n\n## Why Test?\n\n- Catch bugs early\n- Document behavior\n- Enable refactoring\n\n## Tools\n\n- Vitest\n- React Testing Library\n- Jest\n\n## Best Practices\n\nWrite tests that focus on user behavior, not implementation details.',
        excerpt: 'Best practices for testing React components',
        status: 'published' as const,
        userId: 'test-user-1' as any,
    },
]

export const WritingContext = React.createContext({
    filter: 'published',
    setFilter: (filter: string) => {},
  })

export function PostsList() {
    const [filter, setFilter] = React.useState('published')
    const [scrollContainerRef, setScrollContainerRef] = React.useState<React.RefObject<HTMLDivElement> | null>(null)

    // Hardcoded posts for testing
    const posts = MOCK_POSTS

    const defaultContextValue = {
        filter,
        setFilter,
      }

    return (
        <WritingContext.Provider value={defaultContextValue}>
            <ListContainer data-cy="posts-list" onRef={(ref) => setScrollContainerRef(ref as React.RefObject<HTMLDivElement>)}>
                {scrollContainerRef && <WritingTitlebar scrollContainerRef={scrollContainerRef} />}

                <div className="lg:space-y-1 lg:p-3">
                    {posts?.map((post) => {
                        // const active = window.location.pathname === `/writing/${post.slug}`

                        return <PostListItem key={post.slug} post={post} active={false} />
                    })}
                </div>
            </ListContainer>
        </WritingContext.Provider>
    )
}
