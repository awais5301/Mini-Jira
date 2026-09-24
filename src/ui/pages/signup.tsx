import { Button, Form, Input, Modal, Typography } from 'antd'
import { useNavigate } from '@tanstack/react-router'

import { signup } from '../api/issue.api'

const { Text, Title } = Typography

interface SignupValues {
  Username: string
  Email: string
  Password: string
}

const Signup = () => {
  const navigate = useNavigate()

  const handleSubmit = async (values: SignupValues) => {
    try {
      const result = await signup(values)

      console.log(result)

      navigate({
        to: '/signin',
      })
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
      <div className="py-4">
        <Title level={2} className="text-center!">
          Create Account
        </Title>

        <Text
          type="secondary"
          className="block text-center mb-6"
        >
          Sign up to continue to Jira
        </Text>

        <Form<SignupValues>
          layout="vertical"
          onFinish={handleSubmit}
        >
          <Form.Item
            label="Username"
            name="Username"
            rules={[
              {
                required: true,
                message: 'Please enter username',
              },
            ]}
          >
            <Input placeholder="Enter username" />
          </Form.Item>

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

          <Button
            type="primary"
            htmlType="submit"
            block
            size="large"
          >
            Sign Up
          </Button>

          <div className="text-center mt-5">
            <Text>
              Already have an account?{' '}
            </Text>

            <Text
              strong
              className="text-blue-500! cursor-pointer"
              onClick={() => navigate({ to: '/signin' })}
            >
              Log In
            </Text>
          </div>
        </Form>
      </div>
    </Modal>
  )
}

export default Signup