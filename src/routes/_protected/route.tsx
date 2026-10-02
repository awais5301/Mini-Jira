import { createFileRoute, redirect } from '@tanstack/react-router'
import ProtectedLayout from '../../ui/components/layout/ProtectedLayout'

export const Route = createFileRoute('/_protected')({
  beforeLoad: () => {
    const token = localStorage.getItem('token')

    if (!token) {
      throw redirect({
        to: '/signin',
      })
    }
  },

  component: ProtectedLayout,
})