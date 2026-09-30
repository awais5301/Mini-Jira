import { createFileRoute } from '@tanstack/react-router'
import AllIssues from '../../ui/pages/dashboard/AllIssues'

export const Route = createFileRoute('/_protected/issues')({
  component: RouteComponent,
})

function RouteComponent() {
  return <AllIssues />
}
