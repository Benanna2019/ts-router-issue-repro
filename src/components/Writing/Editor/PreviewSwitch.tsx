"use client"

import * as React from 'react'
import { Switch } from '@/components/Switch'
import { usePostEditorStore } from '@/components/Providers'

export function PreviewSwitch() {
    const { isPreviewing, setIsPreviewing } = usePostEditorStore()

    return (
        <Switch
            label={'Preview'}
            defaultEnabled={isPreviewing}
            onChange={(val) => setIsPreviewing(val)}
        />
    )
}