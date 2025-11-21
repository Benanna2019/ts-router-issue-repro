// import { Detail } from '@/components/ListDetail/Detail'
// import { PostDetail } from '@/components/Writing/PostDetail'
// import { api } from '@convex/_generated/api'
import { createFileRoute, useRouteContext } from '@tanstack/react-router'

export const Route = createFileRoute('/writing/$slug')({
  component: RouteComponent,

})

function RouteComponent() {
  return <div>Post Detail</div>
}
