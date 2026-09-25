import { createFileRoute } from '@tanstack/react-router'
import ForgotPassword from '../../ui/pages/auth/ForgetPassword'

export const Route = createFileRoute('/_auth/forgotPassword')({
  component: ForgotPassword,
})