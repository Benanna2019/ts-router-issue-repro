'use client'

import * as React from 'react'
import { Toaster } from 'sonner'


interface Props {
    children: React.ReactNode
}

// Global Navigation Context (keeping this as it's simpler and not complex state)
export const GlobalNavigationContext = React.createContext<{
    isOpen: boolean
    setIsOpen: (isOpen: boolean) => void
}>({
    isOpen: false,
    setIsOpen: () => { },
})

export function Providers({ children }: Props) {
    const initialState = {
        isOpen: false,
        setIsOpen,
    }

    const [state, setState] = React.useState(initialState)

    function setIsOpen(isOpen: boolean) {
        return setState({ ...state, isOpen })
    }

    return (
        <>
            <Toaster />
                    <GlobalNavigationContext.Provider value={state}>
                        {children}
                    </GlobalNavigationContext.Provider>
        </>
    )
}

// Re-export the store hooks for convenience
export { usePostEditorStore, updateDraftField, resetDraftState } from '@/stores/post-editor-store'
export type { DraftState } from '@/stores/post-editor-store'