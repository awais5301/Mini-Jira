import { Button, Form, Input, Modal, Typography } from 'antd'
import { useNavigate } from '@tanstack/react-router'

import { signin } from '../api/issue.api'
import { useAuth } from '../context/AuthContext'
import {user} from '../api/user.api'
const { Text, Title } = Typography

interface SigninValues {
  Email: string
  Password: string
}

const Signin = () => {
  const navigate = useNavigate()

  const { setUserdata } = useAuth()


const handleSubmit = async (values: SigninValues) => {
  try {
    const result = await signin(values)

    localStorage.setItem('token', result.token)

    const data = await user()
    setUserdata(data.user)

    navigate({ to: '/' })
  } catch (error) {
    console.error(error)
  }
}

  return (
    <Modal
      open
      footer={null}
      closable={false}
      centered
      width={500}
      styles={{
        mask: {
          backdropFilter: 'blur(8px)',
backgroundColor: 'rgba(0,0,0,0.8)',
        },
      }}
    >
      <div className="py-4 bg-">
        <Title level={2} className="text-center!">
          Welcome Back
        </Title>

        <Text
          type="secondary"
          className="block text-center mb-6"
        >
          Sign in to continue to Jira
        </Text>

        <Form<SigninValues>
          layout="vertical"
          onFinish={handleSubmit}
        >
          <Form.Item
            label="Email"
            name="Email"
            rules={[
              {
                required: true,
                message: 'Please enter email',
              },
              {
                type: 'email',
                message: 'Please enter valid email',
              },
            ]}
          >
            <Input placeholder="Enter email" />
          </Form.Item>

          <Form.Item
            label="Password"
            name="Password"
            rules={[
              {
                required: true,
                message: 'Please enter password',
              },
            ]}
          >
            <Input.Password placeholder="Enter password" />
          </Form.Item>

          <div className="text-right mb-4">
            <Text
              className="text-blue-500! cursor-pointer"
              onClick={() => navigate({ to: '/' })}
            >
              Forgot Password?
            </Text>
          </div>

          <Button
            type="primary"
            htmlType="submit"
            block
            size="large"
          >
            Sign In
          </Button>

          <div className="text-center mt-5">
            <Text>
              Don't have an account?{' '}
            </Text>

            <Text
              strong
              className="text-blue-500! cursor-pointer"
              onClick={() => navigate({ to: '/signup' })}
            >
              Register Now
            </Text>
          </div>
        </Form>
      </div>
    </Modal>
  )
}

export default Signin