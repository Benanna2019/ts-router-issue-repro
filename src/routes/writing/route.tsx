import { ListDetailView } from '@/components/Layouts'
import { PostsList } from '@/components/Writing/PostsList'
import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/writing')({
  component: RouteComponent,
})

function RouteComponent() {
  return <ListDetailView list={<PostsList />} detail={null} />
}
