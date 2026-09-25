import { createFileRoute, redirect } from '@tanstack/react-router'
import UserManagement from '../../ui/components/UserManagement/UserManagement'
import {user} from '../../ui/api/user.api'
export const Route = createFileRoute('/_protected/users')({
  beforeLoad: async () => {




    const res = await user();
    console.log(res.role)
    console.log('USER RESPONSE:', res)
  console.log('ROLE:', res.user.role)


    if( res.user.role !== 'admin'){
      throw redirect({
        to: '/',
      })
    }

    },
  component: UserManagement,
})
