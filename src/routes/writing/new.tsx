import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/writing/new')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/writing/new"!</div>
}
