import { createFileRoute , redirect} from '@tanstack/react-router'
import Signin from '../../ui/pages/auth/signin'

export const Route = createFileRoute('/_auth/signin')({
 beforeLoad: () => {
     const token = localStorage.getItem('token')

     if (token) {
       throw redirect({
         to: '/',
       })
     }
   },
  component: Signin,
})
