import { createFileRoute } from '@tanstack/react-router'
import App from '../../ui/App'

export const Route = createFileRoute('/_protected/')({
  component: App,
})