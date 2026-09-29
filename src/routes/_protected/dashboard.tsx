import { createFileRoute } from '@tanstack/react-router'
import Dashboard from '../../ui/pages/dashboard/Dashboard'

export const Route = createFileRoute('/_protected/dashboard')({
  component: () => <Dashboard />,
})
