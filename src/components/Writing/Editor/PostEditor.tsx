import * as React from 'react'

import { Detail } from '@/components/ListDetail/Detail'
import { TitleBar } from '@/components/ListDetail/Titlebar'
// import { useGetPostQuery } from '@/app/graphql/types.generated'

import { PostEditorActions } from './PostEditorActions'
import { PostEditorComposer } from './PostEditorComposer'
import { PostEditorMetaSidebar } from './PostEditorMetaSidebar'
import { PostEditorPreview } from './PostEditorPreview'
import { PreviewSwitch } from './PreviewSwitch'
import { useGetPostQuery } from '@/hooks/use-get-post-query'
import { usePostEditorStore } from '@/components/Providers'

export function PostEditor({ slug: propsSlug = '' }) {
    const scrollContainerRef = React.useRef<HTMLDivElement>(null as any)
    const post = useGetPostQuery({ slug: propsSlug })
    const {
        setDraftState,
        isPreviewing,
        setExistingPost,
    } = usePostEditorStore()

    // Update draft state when post data changes or slug changes
    React.useEffect(() => {
        if (post) {
            setExistingPost(post)
            setDraftState({
                title: post.title || '',
                text: post.text || '',
                slug: post.slug || '',
                excerpt: post.excerpt || '',
            })
        } else if (propsSlug === '') {
            // Reset for new post
            setDraftState({
                title: '',
                text: '',
                slug: '',
                excerpt: '',
            })
        }
    }, [post, propsSlug, setDraftState])

    return (
        <>
            <Detail.Container ref={scrollContainerRef}>
                <TitleBar
                    backButton
                    globalMenu={false}
                    backButtonHref={'/writing'}
                    scrollContainerRef={scrollContainerRef}
                    title=""
                    trailingAccessory={<PostEditorActions />}
                    leadingAccessory={<PreviewSwitch />}
                />

                {isPreviewing ? <PostEditorPreview /> : <PostEditorComposer />}
            </Detail.Container>
            <PostEditorMetaSidebar />
        </>
    )
}