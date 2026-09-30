import { createFileRoute } from '@tanstack/react-router'
import TimeLineChart from '../../ui/pages/dashboard/TimeLineChart'
export const Route = createFileRoute('/_protected/timeline')({
  component: RouteComponent,
})

function RouteComponent() {
  return <TimeLineChart />
}
