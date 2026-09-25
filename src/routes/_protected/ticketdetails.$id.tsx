import { createFileRoute } from '@tanstack/react-router'
import TicketDetails from '../../ui/pages/ticket/TicketDetails'

/* eslint-disable react-refresh/only-export-components */

export const Route = createFileRoute('/_protected/ticketdetails/$id')({
  component: RouteComponent,
})

function RouteComponent() {
  return <TicketDetails />
}
