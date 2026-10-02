import { useState } from 'react'
import { Button, Form, Input, message, Modal, Typography } from 'antd'
import { useNavigate } from '@tanstack/react-router'
import { signup, sendOTP, verifyOTP } from '../../api/issue.api'
import { createUser } from '../../api/admin.api'
import OtpVerification from '../../components/auth/OtpVerification'
import useOtpActions from '../../hooks/useOtpActions'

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
  const { sendOtp, resendOtp, sending, resending, countdown } =
    useOtpActions(sendOTP)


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

    const otpSent = await sendOtp(values.Email)
    if (!otpSent) return

    setEmail(values.Email)
    setOtpStep(true)
  } catch (error) {
    console.error(error)
  } finally {
    setLoading(false)
  }
}

const handleVerifyOTP = async (code: string) => {
  try {
    setLoading(true)

    await verifyOTP(email, code)

    navigate({
      to: '/signin',
    })
  } catch (error) {
    message.error(error instanceof Error ? error.message : 'Invalid OTP')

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
                loading={loading || sending}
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
            <OtpVerification
              email={email}
              title="Verify Your Email"
              submitLabel="Verify Email"
              loading={loading}
              resendLoading={resending}
              resendCountdown={countdown}
              onVerify={handleVerifyOTP}
              onResend={() => resendOtp(email)}
            />
          </>
        )}
      </div>
    </Modal>
  )
}

export default Signup