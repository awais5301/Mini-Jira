import { Outlet, createRootRoute } from '@tanstack/react-router'
import Header from '../ui/components/header/Header'
import Slider from '../ui/components/slide/Slider'

export const Route = createRootRoute({
    
  component: RootLayout,
})

function RootLayout() {
  return (
    <div className="flex-1 flex flex-col ml-[16.666667%]">
      <Header />
      <Slider />
      <main>
        <Outlet />
      </main>
    </div>
  )
}