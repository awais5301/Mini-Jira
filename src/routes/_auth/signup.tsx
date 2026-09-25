import { createFileRoute } from '@tanstack/react-router'

import Signup from '../../ui/pages/auth/signup'

export const Route = createFileRoute('/_auth/signup')({
  component: SignupPage,
})

function SignupPage() {
  return <Signup mode="signup" />
}