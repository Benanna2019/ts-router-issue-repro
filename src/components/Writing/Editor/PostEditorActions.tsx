'use client'

import * as React from 'react'
import { Sidebar } from 'lucide-react'
import { toast } from 'sonner'
import slugify from 'slugify'

import { Button } from '@/components/ui/button'
import { LoadingSpinner } from '@/components/LoadingSpinner'
import { Switch } from '@/components/Switch'


import { usePostEditorStore } from '@/components/Providers'
import { PostEditorAutoSave } from './PostEditorAutoSave'
import { api } from '@convex/_generated/api'
import { useMutation } from 'convex/react'

export function PostEditorActions() {
    const {
        draftState,
        existingPost,
        sidebarIsOpen,
        setSidebarIsOpen,
        isPreviewing,
        setIsPreviewing,
    } = usePostEditorStore()
    const [isSavingDraft, setIsSavingDraft] = React.useState(false)

    const createPost = useMutation(api.posts.createPost)
    const editPost = useMutation(api.posts.editPost)

    async function handleEditOrCreate() {
        setIsSavingDraft(true)

        try {
            if (existingPost?._id) {
                await editPost({
                    id: existingPost._id,
                    status: existingPost.status,
                    ...draftState,
                })
                toast.success('Draft updated')
            } else {
                await createPost({
                    ...draftState,
                    status: 'draft',
                    slug: draftState.slug || slugify(draftState.title, { lower: true }),
                })
                toast.success('Draft created')
            }
        } catch (error) {
            console.error('Error saving draft:', error)
            toast.error('Failed to save draft')
        } finally {
            setIsSavingDraft(false)
        }
    }


    return (
        <div className="flex items-center space-x-2">
            <Button disabled={isSavingDraft} onClick={handleEditOrCreate}>
                {isSavingDraft ? (
                    <LoadingSpinner />
                ) : (
                    <>
                        <PostEditorAutoSave />{' '}
                        <span>{existingPost?.publishedAt ? 'Update' : 'Save draft'}</span>
                    </>
                )}
            </Button>
            <Button onClick={() => setSidebarIsOpen(!sidebarIsOpen)}>
                <Sidebar size={16} />
            </Button>
        </div>
    )
}