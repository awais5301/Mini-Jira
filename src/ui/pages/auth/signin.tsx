import {
  Button,
  Form,
  Input,
  Modal,
  Typography,
  message,
} from 'antd'
import { useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { signin, sendOTP, verifyOTP } from '../../api/issue.api'
import { useAuth } from '../../context/AuthContext'
import { user } from '../../api/user.api'

const { Text, Title } = Typography

interface SigninValues {
  Email: string
  Password: string
}

const Signin = () => {
  const navigate = useNavigate()
  const { setUserdata } = useAuth()

  const [otpMode, setOtpMode] = useState(false)
  const [otp, setOtp] = useState('')
  const [verifyEmail, setVerifyEmail] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (values: SigninValues) => {
    try {
      setLoading(true)

      const result = await signin(values)

      localStorage.setItem('token', result.token)

      const data = await user()
      setUserdata(data.user)

      message.success('Login successful')
      navigate({ to: '/' })
    } catch (error) {
      console.error(error)

      if (error instanceof Error) {
        if (error.message === 'user not found') {
          message.error('No account found. Please register first.')
          return
        }

        if (error.message === 'Wrong Password') {
          message.error('Incorrect password')
          return
        }

        if (error.message === 'Please verify your email first') {
          try {
            setLoading(true)

            setVerifyEmail(values.Email)
            setOtp('')

            await sendOTP(values.Email)

            setOtpMode(true)

            message.warning(
              'Your email is not verified. OTP has been sent to your email.'
            )
          } catch (otpError) {
            console.error(otpError)

            if (otpError instanceof Error) {
              message.error(otpError.message)
            } else {
              message.error('Unable to send OTP')
            }
          } finally {
            setLoading(false)
          }

          return
        }

        message.error(error.message)
      } else {
        message.error('Unable to login')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyOTP = async () => {
    if (!otp.trim()) {
      message.error('Please enter OTP')
      return
    }

    if (otp.length !== 6) {
      message.error('OTP must be 6 digits')
      return
    }

    try {
      setLoading(true)

      await verifyOTP(verifyEmail, otp)

      message.success('Email verified successfully')

      setOtpMode(false)
      setOtp('')
      setVerifyEmail('')

      message.info(
        'Your email is verified. Please enter your email and password again.'
      )
    } catch (error) {
      console.error(error)

      if (error instanceof Error) {
        message.error(error.message)
      } else {
        message.error('Invalid OTP')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleResendOTP = async () => {
    if (!verifyEmail) {
      message.error('Email not found')
      return
    }

    try {
      setLoading(true)

      await sendOTP(verifyEmail)

      setOtp('')

      message.success('OTP sent again')
    } catch (error) {
      console.error(error)

      if (error instanceof Error) {
        message.error(error.message)
      } else {
        message.error('Unable to send OTP')
      }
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
      styles={{
        mask: {
          backdropFilter: 'blur(8px)',
          backgroundColor: 'rgba(0,0,0,0.8)',
        },
      }}
    >
      <div className="py-4">
        <Title level={2} className="text-center!">
          Welcome Back
        </Title>

        <Text
          type="secondary"
          className="block text-center mb-6"
        >
          {otpMode
            ? 'Verify your email to continue'
            : 'Sign in to continue to Jira'}
        </Text>

        {!otpMode ? (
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
                onClick={() =>
                  navigate({ to: '/forgotPassword' })
                }
              >
                Forgot Password?
              </Text>
            </div>

            <Button
              type="primary"
              htmlType="submit"
              block
              size="large"
              loading={loading}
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
        ) : (
          <div>
            <Text type="secondary">
              We sent a 6 digit verification code to:
            </Text>

            <Text strong className="block mt-1">
              {verifyEmail}
            </Text>

            <Input
              value={otp}
              onChange={(e) =>
                setOtp(e.target.value.replace(/\D/g, ''))
              }
              placeholder="Enter 6 digit OTP"
              maxLength={6}
              className="mt-4"
              size="large"
              autoFocus
              disabled={loading}
            />

            <Button
              type="primary"
              block
              size="large"
              className="mt-4"
              loading={loading}
              onClick={handleVerifyOTP}
            >
              Verify Email
            </Button>

            <Button
              type="link"
              block
              className="mt-2"
              loading={loading}
              onClick={handleResendOTP}
            >
              Resend OTP
            </Button>
          </div>
        )}
      </div>
    </Modal>
  )
}

export default Signin