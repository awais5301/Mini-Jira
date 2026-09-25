interface SignupValues {
  Username: string
  Email: string
  Password: string
}
import { redirect } from '@tanstack/react-router'
import { signup } from '../../api/issue.api'

 const handleSubmit = async (values: SignupValues) => {

    try {
      const result = await signup(values)

      console.log(result)

      redirect({
        to: '/signin',
      })
    } catch (error) {
      console.error(error)
    }
  }

  export {handleSubmit}