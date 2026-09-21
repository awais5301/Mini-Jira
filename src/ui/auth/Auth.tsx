import {
  Button,
  Input,
  Modal,
  Typography,
  Form,
} from 'antd'

const { Text } = Typography

interface SignupValues {
  Username: string
  Email: string
  Password: string
}

interface type {type: 'signin' | 'signup'}
const Signup = ({type}:type) => {
  const [form] = Form.useForm<SignupValues>()

  const handleSubmit = async (values: SignupValues) => {
    console.log(values)
  }

  return (
    <Modal
      open
      footer={null}
      width={672}
      centered
      closable={false}
      styles={{
        body: {
          padding: 0,
        },
        mask: {
          backdropFilter: 'blur(6px)',
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
        },
      }}
    >
      <div className="max-h-[85vh] overflow-auto">
        <div className="flex items-center justify-between px-5 py-5 border-b border-[#e5e7eb]">
          <Text
            strong
            className="text-xl text-[#1f2937]"
          >
            {type ? 'Create Account' : 'Log In'}
          </Text>

          <Button
            type="text"
            className="text-lg text-[#9ca3af] w-8 h-8 p-0"
          >
            ✕
          </Button>
        </div>

        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
        >
          <div className="px-5 py-6">
            <Form.Item
              label={
                <Text
                  strong
                  className="text-sm text-[#374151]"
                >
                  User Name
                </Text>
              }
              name="Username"
              rules={[
                {
                  required: true,
                  message: 'Please enter your username',
                },
              ]}
            >
              <Input placeholder="e.g. awais.ahmad123" />
            </Form.Item>

            <Form.Item
              label={
                <Text
                  strong
                  className="text-sm text-[#374151]"
                >
                  Email
                </Text>
              }
              name="Email"
              rules={[
                {
                  required: true,
                  message: 'Please enter your email',
                },
                {
                  type: 'email',
                  message: 'Please enter a valid email',
                },
              ]}
            >
              <Input placeholder="e.g. awais@example.com" />
            </Form.Item>

            <Form.Item
              label={
                <Text
                  strong
                  className="text-sm text-[#374151]"
                >
                  Password
                </Text>
              }
              name="Password"
              rules={[
                {
                  required: true,
                  message: 'Please enter your password',
                },
                {
                  min: 6,
                  message: 'Password must be at least 6 characters',
                },
              ]}
            >
              <Input.Password placeholder="Enter your password" />
            </Form.Item>

            <div className="flex justify-end">
              <Text
                strong
                style={{ color: '#3b82f6' }}
                className="text-sm cursor-pointer hover:text-blue-700!"
              >
                Already have an account? Log In
              </Text>
            </div>
          </div>

          <div className="flex justify-end gap-5 px-3 py-2.5 border-t border-[#e5e7eb]">
            <Button>
              Cancel
            </Button>

            <Button
              type="primary"
              htmlType="submit"
            >
              Create Account
            </Button>
          </div>
        </Form>
      </div>
    </Modal>
  )
}

export default Signup