'use client'

import * as React from 'react'
import { Settings } from 'lucide-react'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button, buttonVariants } from '@/components/ui/button'
import { LoadingSpinner } from '@/components/LoadingSpinner'
// import { useAuth, useUser, useSignIn } from '@clerk/clerk-react'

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

import { GlobalNavigationContext } from '../Providers'
import { GitHubIcon } from '../Icon'
import { useNavigate } from '@tanstack/react-router'

function Container(props: any) {
    return (
        <div
            data-cy="sign-in-button"
            className="filter-blur sticky bottom-0 z-10 flex items-center justify-between space-x-3 border-t border-gray-150 bg-white bg-opacity-80 p-2 dark:border-gray-800 dark:bg-gray-900 dark:bg-opacity-60"
            {...props}
        />
    )
}

export function UserFooter() {
    const { setIsOpen } = React.useContext(GlobalNavigationContext)
    const navigate = useNavigate()
    // const { signOut} = useAuth();
    // const { user, isSignedIn } = useUser();

    // Hardcoded user for testing
    const user = MOCK_USER
    const isSignedIn = true

    // add better auth hooks here or use the convex query with better auth functions.

    function signInButton() {
        return (
            <Button
                variant="ghost"
                // this should probably pop up a dialog to log in with preferred method. Strongly considering just using email and password for the whole thing excluding orgs and invites. 
                onClick={() => navigate({ to: '/sign-in/$' })}
                style={{ width: '100%' }}
            >
                <GitHubIcon width="20" height="20" />
            </Button>
        )
    }

    function handleSignOut() {
        setIsOpen(false)
        // await signOut()
        navigate({ to: '/sign-in/$' })
    }

    if (!user) {
        return <Container>{signInButton()}</Container>
    }

    if (user) {
        return (
            <Container>
                <a href={`/u/${user?.username}`}>
                    <span
                        onClick={() => setIsOpen(false)}
                        className="flex flex-none items-center rounded-full"
                    >
                        <Avatar
                            className="rounded-full"
                        >
                            <AvatarImage src={user?.imageUrl} />
                            <AvatarFallback>
                                {user?.username?.slice(0, 1).toUpperCase()}
                            </AvatarFallback>
                        </Avatar>
                    </span>
                </a>
                <span
                    className={buttonVariants({ variant: 'ghost', size: 'icon' })}
                    aria-label="Manage settings"
                    onClick={handleSignOut}
                >
                    <Settings size={16} className="text-primary " />
                </span>
            </Container>
        )
    } else {
        return <Container>{signInButton()}</Container>
    }
}