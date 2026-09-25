import { Outlet, createRootRoute } from '@tanstack/react-router'

export const Route = createRootRoute({
  component: () => <Outlet />,
   notFoundComponent: () => (
    <div className="flex min-h-screen items-center justify-center">
      <h1 className="text-2xl font-bold">Page Not Found</h1>
    </div>
  ),
})