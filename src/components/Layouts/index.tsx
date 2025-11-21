import * as React from 'react'

import { Sidebar } from '@/components/Sidebar'
import { Providers } from '../Providers'
import { Outlet } from '@tanstack/react-router'

interface Props {
    list: React.ReactElement | null
    detail: React.ReactElement | null
    hasDetail?: boolean
}

export function ListDetailView({ list, detail, hasDetail = false }: Props) {
    return (
        <div className="bg-white dark:bg-black flex w-full">
            {list && (
                <div
                    id="list"
                    className={` ${hasDetail ? 'hidden lg:flex' : 'min-h-screen w-full'
                        }`}
                >
                    {list}
                </div>
            )}
            <Outlet />
        </div>
    )
}

export function SiteLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="relative flex h-full min-h-screen w-full">
                <Sidebar />
                <div className="flex flex-1">
                    {children}
                </div>
        </div>
    )
}