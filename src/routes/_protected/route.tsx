import { Outlet, createFileRoute, redirect } from '@tanstack/react-router'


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

function ProtectedLayout() {
  return (
      <main>
        <Outlet />
      </main>
 
  )
}