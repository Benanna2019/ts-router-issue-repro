"use client"
import * as React from 'react'

import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { usePostEditorStore } from '@/components/Providers'
import { Dropzone } from '../../Dropzone'
import { Detail } from '../../ListDetail/Detail'

export function PostEditorComposer() {
    const { draftState, setDraftState } = usePostEditorStore()
    const uploadingImagePlaceholder = '![](Uploading...)'

    function updateTitle(title: string) {
        setDraftState((draft) => ({ ...draft, title }))
    }

    function updateText(text: string) {
        setDraftState((draft) => ({ ...draft, text }))
    }

    function onUploadComplete(url?: string) {
        if (!url) return
        const image = `![](${url})`
        setDraftState((draft) => ({
            ...draft,
            text: draft.text.replace(uploadingImagePlaceholder, image),
        }))
    }

    function onUploadFailed() {
        setDraftState((draft) => ({
            ...draft,
            text: draft.text.replace(uploadingImagePlaceholder, ''),
        }))
    }

    function onUploadStarted() {
        setDraftState((draft) => ({
            ...draft,
            text: (draft.text += uploadingImagePlaceholder),
        }))
    }

    return (
        <Dropzone onUploadComplete={onUploadComplete} onUploadStarted={onUploadStarted} onUploadFailed={onUploadFailed}>

            <div className="mx-auto w-full flex max-w-3xl flex-col space-y-8 px-4 py-24 h-full">
                <Input
                    type='text'
                    value={draftState.title}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateTitle(e.target.value)}
                    placeholder="Post title..."
                    style={{ backgroundColor: 'transparent' }}
                    className="block w-full border-none p-0 md:text-2xl font-bold placeholder-gray-300 focus:border-none focus:outline-none focus:ring-0  dark:text-white placeholder:text-2xl bg-transparent"
                />
                <Textarea
                    value={draftState.text}
                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => updateText(e.target.value)}
                    placeholder="Write a post..."
                    style={{ backgroundColor: 'transparent' }}
                    className="block w-full resize-none border-none p-0 text-lg placeholder-gray-300 focus:border-none focus:outline-none focus:ring-0  dark:text-white min-h-[500px] h-[500px]"
                />
            </div>
        </Dropzone>
    )
}