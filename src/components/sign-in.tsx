import { Link } from '@tanstack/react-router'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from '@/components/ui/card'
import { Container } from '@/components/container'
import { SignedIn, UserButton, SignedOut, SignInButton } from '@clerk/clerk-react'


export const SignIn = () => {
  
  return (
    <Container>
      <Card className="max-w-md">
        <CardHeader>
          <CardTitle className="text-lg md:text-xl">Sign In</CardTitle>
          <CardDescription className="text-xs md:text-sm">
            Enter your email below to login to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
        <SignedIn>
            <p>You are signed in</p>
            <UserButton />
        </SignedIn>
        <SignedOut>
            <p>You are signed out</p>
            <SignInButton />
        </SignedOut>
        </CardContent>
        <CardFooter>
          <div className="flex justify-center w-full border-t py-4">
            <p className="text-center text-xs text-neutral-500">
              Powered by{' '}
              <a
                href="https://better-auth.com"
                className="underline"
                target="_blank"
              >
                <span className="dark:text-orange-200/90">better-auth.</span>
              </a>
            </p>
          </div>
        </CardFooter>
      </Card>
      <p className="text-center mt-4 text-sm text-neutral-600 dark:text-neutral-400">
        Don&apos;t have an account?{' '}
        {/* <Link
          to="/sign-up"
          className="text-orange-400 hover:text-orange-500 dark:text-orange-300 dark:hover:text-orange-200 underline"
        >
          Sign up
        </Link> */}
      </p>
    </Container>
  )
}