import { createFileRoute } from '@tanstack/react-router'
import Signup from '../../ui/pages/signup'

export const Route = createFileRoute('/_auth/signup')({
  component: RouteComponent,
})

function RouteComponent() {
  return <Signup />
}
