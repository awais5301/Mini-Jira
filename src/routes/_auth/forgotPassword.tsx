import { createFileRoute } from '@tanstack/react-router'
import { Card, Input, Button, Form, Typography } from 'antd'

export const Route = createFileRoute('/_auth/forgotPassword')({
  component: ForgotPassword,
})

function ForgotPassword() {
  const handleSubmit = (values: { email: string }) => {
    console.log(values)
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <Card className="w-100">
        <Typography.Title level={3}>
          Forgot Password
        </Typography.Title>

        <Form layout="vertical" onFinish={handleSubmit}>
          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: 'Please enter your email' },
              { type: 'email', message: 'Please enter a valid email' },
            ]}
          >
            <Input placeholder="Enter your email" />
          </Form.Item>

          <Button
            type="primary"
            htmlType="submit"
            block
          >
            Send Reset Link
          </Button>
        </Form>
      </Card>
    </div>
  )
}