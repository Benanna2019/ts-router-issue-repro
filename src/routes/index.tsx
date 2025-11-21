import { useUser } from '@clerk/clerk-react'
import { createFileRoute } from '@tanstack/react-router'
// import { useUser } from '@climport { useUser } from '@clerk/clerk-react'
import { useNavigate } from '@tanstack/react-router'


export const Route = createFileRoute('/')({
  component: App,
})  

function App() {
  // const { isSignedIn, user, isLoaded } = useUser()
  const navigate = useNavigate()
  const { isSignedIn, user, isLoaded } = useUser()
  // Hardcoded user for testing
  if (!isSignedIn) {
     navigate({ to: '/sign-in/$' })
  }

  return <div>Hello {user?.firstName}!</div>
}
