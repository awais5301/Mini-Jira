import { createFileRoute } from '@tanstack/react-router'
import TicketDetails from '../../ui/pages/TicketDetails'

export const Route = createFileRoute('/_protected/ticketdetails/$id')({
  component: RouteComponent,
})

function RouteComponent() {
  return <TicketDetails />
}
