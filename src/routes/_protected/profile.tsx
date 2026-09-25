import { createFileRoute } from '@tanstack/react-router'
import Profile from '../../ui/pages/profile/Profile'

export const Route = createFileRoute('/_protected/profile')({
  component: () => <Profile />,
})
