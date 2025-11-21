import * as React from 'react'
import { Plus, Radio } from 'lucide-react'

import { Button, buttonVariants } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { TitleBar } from '@/components/ListDetail/Titlebar'
// import { usePostEditorStore } from '@/components/Providers'
import { Link } from '@tanstack/react-router'
import SegmentedControl from '../SegmentedController'
import { WritingContext } from './PostsList'
// import { useUser } from '@clerk/clerk-react'

// Hardcoded user for testing
const MOCK_USER = {
    id: 'test-user-1',
    username: 'testuser',
    firstName: 'Test',
    lastName: 'User',
    imageUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=testuser',
    publicMetadata: {
        role: 'admin' as const,
    },
}

interface Props {
    scrollContainerRef: React.RefObject<HTMLDivElement>
}


export function WritingTitlebar({ scrollContainerRef }: Props) {
    // Hardcoded user for testing
    const user = MOCK_USER

    // add roles to clerk later
    function getAddButton() {
        if (user?.publicMetadata?.role === "admin") {
            return (
                <Link
                    className={buttonVariants({ variant: "ghost" })}
                    to='/writing/new'
                    data-cy="new-post-button"
                    aria-label="Add post"
                >
                    <Plus size={16} className="text-primary dark:text-white" />
                </Link>
            )
        }
        return null
    }

    function getSubscribeButton() {
        if (user?.publicMetadata?.role === "admin" || user?.publicMetadata?.role === "superadmin") return null
        return (
            <Dialog>
                <DialogTrigger asChild>
                    <Button data-cy="open-subscribe-hn-dialog" size="sm">
                        <Radio size={16} />
                        <span>Subscribe</span>
                    </Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogTitle>Newsletter</DialogTitle>
                    <DialogDescription>
                        <p>Subscribe to the newsletter to get the latest news and updates.</p>
                        {/* <WritingSubscriptionForm /> */}
                    </DialogDescription>
                </DialogContent>
            </Dialog>
        )
    }

    function trailingAccessory() {
        return (
            <div className="flex space-x-2">
                {getSubscribeButton()}
                {getAddButton()}
            </div>
        )
    }

    function getChildren() {
        const { filter, setFilter } = React.useContext(WritingContext)
        if (user?.publicMetadata?.role === "admin" || user?.publicMetadata?.role === "superadmin") {
            return (
                <div className="pt-2 pb-1">
                    <SegmentedControl
                        onSetActiveItem={setFilter}
                        active={filter}
                        items={[
                            { id: 'published', label: 'Published' },
                            { id: 'draft', label: 'Drafts' },
                        ]}
                     />
                </div>
            )
        }
        return null
    }

    return (
        <TitleBar
            scrollContainerRef={scrollContainerRef}
            title="Writing"
            trailingAccessory={trailingAccessory()}
        >
            {getChildren()}
        </TitleBar>
    )
}