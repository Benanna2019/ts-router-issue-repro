import { createFileRoute } from '@tanstack/react-router'
// import { useUser } from '@clerk/clerk-react'
import { useNavigate } from '@tanstack/react-router'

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

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  // const { isSignedIn, user, isLoaded } = useUser()
  const navigate = useNavigate()

  // Hardcoded user for testing
  const user = MOCK_USER
  const isSignedIn = true

  if (!isSignedIn) {
     navigate({ to: '/sign-in/$' })
  }

  return <div>Hello {user?.firstName}!</div>
}
