import { useState } from 'react'
import {
  Button,
  Form,
  Input,
  Typography,
  message,
} from 'antd'
import { useNavigate } from '@tanstack/react-router'
import {
  forgotPassSendOtp,
  verifyForgotOTP,
  resetPassword,
} from '../../api/issue.api'

const { Title, Text } = Typography

interface EmailValues {
  Email: string
}

interface OTPValues {
  code: string
}

interface PasswordValues {
  Password: string
  ConfirmPassword: string
}

const ForgotPassword = () => {
  const navigate = useNavigate()

  const [step, setStep] = useState(1)
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)

  const handleEmail = async (values: EmailValues) => {
    try {
      setLoading(true)

      await forgotPassSendOtp(values.Email)

      setEmail(values.Email)
      setStep(2)

      message.success('OTP sent to your email')
    } catch (error: any) {
      message.error(error?.message || 'Unable to send OTP')
    } finally {
      setLoading(false)
    }
  }

  const handleOTP = async (values: OTPValues) => {
    try {
      setLoading(true)

      await verifyForgotOTP(email, values.code)

      setStep(3)

      message.success('OTP verified successfully')
    } catch (error: any) {
      message.error(error?.message || 'Invalid OTP')
    } finally {
      setLoading(false)
    }
  }

  const handlePassword = async (values: PasswordValues) => {
    try {
      setLoading(true)

      await resetPassword(email, values.Password)

      message.success('Password reset successfully')

      navigate({
        to: '/signin',
      })
    } catch (error: any) {
      message.error(error?.message || 'Unable to reset password')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white rounded-xl p-8 shadow">
        {step === 1 && (
          <>
            <Title level={2} className="text-center!">
              Forgot Password
            </Title>

            <Text
              type="secondary"
              className="block text-center mb-6"
            >
              Enter your email to receive a password reset OTP
            </Text>

            <Form<EmailValues>
              layout="vertical"
              onFinish={handleEmail}
            >
              <Form.Item
                label="Email"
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
                <Input
                  size="large"
                  placeholder="Enter your email"
                />
              </Form.Item>

              <Button
                type="primary"
                htmlType="submit"
                block
                size="large"
                loading={loading}
              >
                Send OTP
              </Button>
            </Form>
          </>
        )}

        {step === 2 && (
          <>
            <Title level={2} className="text-center!">
              Verify OTP
            </Title>

            <Text
              type="secondary"
              className="block text-center mb-6"
            >
              Enter the OTP sent to {email}
            </Text>

            <Form<OTPValues>
              layout="vertical"
              onFinish={handleOTP}
            >
              <Form.Item
                label="OTP"
                name="code"
                rules={[
                  {
                    required: true,
                    message: 'Please enter OTP',
                  },
                  {
                    len: 6,
                    message: 'OTP must be 6 digits',
                  },
                ]}
              >
                <Input
                  size="large"
                  maxLength={6}
                  placeholder="Enter 6 digit OTP"
                />
              </Form.Item>

              <Button
                type="primary"
                htmlType="submit"
                block
                size="large"
                loading={loading}
              >
                Verify OTP
              </Button>
            </Form>
          </>
        )}

        {step === 3 && (
          <>
            <Title level={2} className="text-center!">
              Reset Password
            </Title>

            <Text
              type="secondary"
              className="block text-center mb-6"
            >
              Enter your new password
            </Text>

            <Form<PasswordValues>
              layout="vertical"
              onFinish={handlePassword}
            >
              <Form.Item
                label="New Password"
                name="Password"
                rules={[
                  {
                    required: true,
                    message: 'Please enter new password',
                  },
                  {
                    min: 6,
                    message: 'Password must be at least 6 characters',
                  },
                ]}
              >
                <Input.Password
                  size="large"
                  placeholder="Enter new password"
                />
              </Form.Item>

              <Form.Item
                label="Confirm Password"
                name="ConfirmPassword"
                dependencies={['Password']}
                rules={[
                  {
                    required: true,
                    message: 'Please confirm your password',
                  },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (
                        !value ||
                        getFieldValue('Password') === value
                      ) {
                        return Promise.resolve()
                      }

                      return Promise.reject(
                        new Error('Passwords do not match')
                      )
                    },
                  }),
                ]}
              >
                <Input.Password
                  size="large"
                  placeholder="Confirm new password"
                />
              </Form.Item>

              <Button
                type="primary"
                htmlType="submit"
                block
                size="large"
                loading={loading}
              >
                Reset Password
              </Button>
            </Form>
          </>
        )}

        <div className="text-center mt-5">
          <Text
            strong
            className="text-blue-500! cursor-pointer"
            onClick={() => navigate({ to: '/signin' })}
          >
            Back to Sign In
          </Text>
        </div>
      </div>
    </div>
  )
}

export default ForgotPassword