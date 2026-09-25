import { Outlet, createFileRoute, redirect } from '@tanstack/react-router'
import Header from '../../ui/components/layout/header/Header'
import Slider from '../../ui/components/layout/slider/Slider'

export const Route = createFileRoute('/_protected')({
  beforeLoad: () => {
    const token = localStorage.getItem('token')

    if (!token) {
      throw redirect({
        to: '/auth/signin',
      })
    }
  },

component: () => (
    <>
      <Slider />

      <div className="ml-[16.666667%]">
        <Header />

        <main>
          <Outlet />
        </main>
      </div>
    </>
  ),
})