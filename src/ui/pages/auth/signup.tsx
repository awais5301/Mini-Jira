import { useState, useEffect } from 'react'
import { Button, Form, Input, message, Modal, Typography } from 'antd'
import { useNavigate } from '@tanstack/react-router'
import { signup, sendOTP, verifyOTP } from '../../api/issue.api'
import { createUser } from '../../api/admin.api'

const { Text, Title } = Typography

interface SignupValues {
  Username: string
  Email: string
  Password?: string
}

interface Props {
  mode?: 'signup' | 'admin'
  onClose?: () => void
  onCreated?: () => Promise<void> | void
}

const Signup = ({
  mode = 'signup',
  onClose,
  onCreated,
}: Props) => {
  const navigate = useNavigate()
  const [otpStep, setOtpStep] = useState(false)
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [resendLoading, setResendLoading] = useState(false)
const [countdown, setCountdown] = useState(60)

useEffect(() => {
  if (!otpStep || countdown === 0) return

  const timer = setInterval(() => {
    setCountdown((prev) => prev - 1)
  }, 1000)

  return () => clearInterval(timer)
}, [otpStep, countdown])


const handleResendOTP = async () => {
  try {
    setResendLoading(true)

    await sendOTP(email)

    setCountdown(60)
  } catch (error) {
    console.error(error)
  } finally {
    setResendLoading(false)
  }
}


 const handleSubmit = async (values: SignupValues) => {
  try {
    setLoading(true)

    if (mode === 'admin') {
      await createUser({
        Username: values.Username,
        Email: values.Email,
      })

      await onCreated?.()
      onClose?.()
      return
    }

    await signup({
      Username: values.Username,
      Email: values.Email,
      Password: values.Password || '',
    })

    await sendOTP(values.Email)

    setEmail(values.Email)
    setOtpStep(true)
  } catch (error) {
    console.error(error)
  } finally {
    setLoading(false)
  }
}

const handleVerifyOTP = async (values: { code: string }) => {
  try {
    setLoading(true)

    await verifyOTP(email, values.code)

    navigate({
      to: '/signin',
    })
  } catch (error: string) {
    message.error(
error?.messsage || 'Invalid OTP'
    );

  } finally {
    setLoading(false)
  }
}

  return (
    <Modal
      open
      footer={null}
      closable={false}
      centered
      width={500}
      onCancel={onClose}
      styles={{
        mask: {
          backdropFilter: 'blur(8px)',
          backgroundColor: 'rgba(0,0,0,0.8)',
        },
      }}
    >
      <div className="py-4">
        {!otpStep ? (
          <>
            <Title level={2} className="text-center!">
              {mode === 'admin' ? 'Create User' : 'Create Account'}
            </Title>

            <Text
              type="secondary"
              className="block text-center mb-6"
            >
              {mode === 'admin'
                ? 'Create a new application user'
                : 'Sign up to continue to Jira'}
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

              {mode === 'signup' && (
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
              )}

              <Button
                type="primary"
                htmlType="submit"
                block
                size="large"
                loading={loading}
              >
                {mode === 'admin' ? 'Create User' : 'Sign Up'}
              </Button>

              {mode === 'signup' && (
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
              )}
            </Form>
          </>
        ) : (
          <>
            <Title level={2} className="text-center!">
              Verify Your Email
            </Title>

            <Text
              type="secondary"
              className="block text-center mb-6"
            >
              Enter the OTP sent to {email}
            </Text>
<Button
  type="link"
  block
  onClick={handleResendOTP}
  disabled={countdown > 0 || resendLoading}
  loading={resendLoading}
>
  {countdown > 0
    ? `Resend OTP in ${countdown}s`
    : 'Resend OTP'}
</Button>

            <Form
              layout="vertical"
              onFinish={handleVerifyOTP}
            >
              <Form.Item
                label="Verification Code"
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
                  placeholder="Enter 6 digit OTP"
                  maxLength={6}
                />
              </Form.Item>

              <Button
                type="primary"
                htmlType="submit"
                block
                size="large"
                loading={loading}
              >
                Verify Email
              </Button>
            </Form>
          </>
        )}
      </div>
    </Modal>
  )
}

export default Signup