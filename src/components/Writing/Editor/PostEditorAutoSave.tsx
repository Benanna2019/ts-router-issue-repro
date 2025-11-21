
import * as React from 'react'

import { LoadingSpinner } from '@/components/LoadingSpinner'
// import { useEditPostMutation } from '~/graphql/types.generated'
// import useInterval from '~/hooks/useInterval'

import { usePostEditorStore } from '@/components/Providers'
import useInterval from '@/hooks/use-interval'
import { api } from '@convex/_generated/api'
import { useMutation } from 'convex/react'

export function PostEditorAutoSave() {
    const { draftState, existingPost } = usePostEditorStore()
    const editPost = useMutation(api.posts.editPost)
    const [isSavingDraft, setIsSavingDraft] = React.useState(false)

    console.log("draftState", draftState)

    // auto save every 30 seconds
    useInterval(() => {
        if (!existingPost?._id) return
        setIsSavingDraft(true)

        editPost({
            id: existingPost._id,
            status: existingPost.status,
            ...draftState,
        })
        setIsSavingDraft(false)
    }, 30000)

    return <>{isSavingDraft && <LoadingSpinner />}</>
}