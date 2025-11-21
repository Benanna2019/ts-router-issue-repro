"use client";
import * as React from 'react'

import { ListContainer } from '@/components/ListDetail/ListContainer'
// import { useGetPostsQuery } from '~/graphql/types.generated'

import { PostListItem } from './PostListItem'
import { WritingTitlebar } from './WritingTitlebar'
import { convexQuery } from '@convex-dev/react-query'
import { api } from '../../../convex/_generated/api'
import { useSuspenseQuery } from '@tanstack/react-query'
import { LoadingSpinner } from '../LoadingSpinner';


export const WritingContext = React.createContext({
    filter: 'published',
    setFilter: (filter: string) => {},
  })

export function PostsList() {
    const [filter, setFilter] = React.useState('published')
    const [scrollContainerRef, setScrollContainerRef] = React.useState<React.RefObject<HTMLDivElement> | null>(null)

    const { data: posts, isLoading} = useSuspenseQuery(convexQuery(api.posts.getAllPublishedPosts, {}));


    // write another query to get published posts. Also check if user is admin, then show a post filter option.

    if (isLoading) {
        return (
            <ListContainer data-cy="posts-list" onRef={(ref) => setScrollContainerRef(ref as React.RefObject<HTMLDivElement>)}>
                {scrollContainerRef && <WritingTitlebar scrollContainerRef={scrollContainerRef} />}
                <div className="lg:space-y-1 lg:p-3">
                    <LoadingSpinner />
                </div>
            </ListContainer>
        )
    }


    // Handle loading state for posts query
    if (posts === undefined) {
        return (
            <ListContainer data-cy="posts-list" onRef={(ref) => setScrollContainerRef(ref as React.RefObject<HTMLDivElement>)}>
                {scrollContainerRef && <WritingTitlebar scrollContainerRef={scrollContainerRef} />}
                <div className="lg:space-y-1 lg:p-3" />
            </ListContainer>
        )
    }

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
