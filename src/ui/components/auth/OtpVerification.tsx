import { Button, Form, Input, Typography } from 'antd'

const { Text, Title } = Typography

interface OtpValues {
  code: string
}

interface OtpVerificationProps {
  email: string
  title: string
  description?: string
  submitLabel?: string
  loading?: boolean
  resendLoading?: boolean
  resendCountdown?: number
  onVerify: (code: string) => Promise<void>
  onResend?: () => Promise<boolean>
}

const OtpVerification = ({
  email,
  title,
  description,
  submitLabel = 'Verify OTP',
  loading = false,
  resendLoading = false,
  resendCountdown = 0,
  onVerify,
  onResend,
}: OtpVerificationProps) => {
  const [form] = Form.useForm<OtpValues>()

  const handleResend = async () => {
    if (!onResend || resendLoading || resendCountdown > 0) return
    if (await onResend()) form.resetFields()
  }

  const handleVerify = ({ code }: OtpValues) => onVerify(code)

  return (
    <>
      <Title level={2} className="text-center!">
        {title}
      </Title>
      <Text type="secondary" className="block text-center mb-6">
        {description || `Enter the OTP sent to ${email}`}
      </Text>

      <Form<OtpValues>
        form={form}
        layout="vertical"
        onFinish={handleVerify}
      >
        <Form.Item
          label="Verification Code"
          name="code"
          rules={[
            { required: true, message: 'Please enter OTP' },
            { len: 6, message: 'OTP must be 6 digits' },
          ]}
        >
          <Input
            size="large"
            inputMode="numeric"
            autoComplete="one-time-code"
            placeholder="Enter 6 digit OTP"
            maxLength={6}
            disabled={loading}
            onChange={(event) => {
              const code = event.target.value.replace(/\D/g, '')
              form.setFieldValue('code', code)
            }}
          />
        </Form.Item>

        <Button
          type="primary"
          htmlType="submit"
          block
          size="large"
          loading={loading}
        >
          {submitLabel}
        </Button>
      </Form>

      {onResend && (
        <Button
          type="link"
          block
          className="mt-2"
          disabled={loading || resendLoading || resendCountdown > 0}
          loading={resendLoading}
          onClick={handleResend}
        >
          {resendCountdown > 0
            ? `Resend OTP in ${resendCountdown}s`
            : 'Resend OTP'}
        </Button>
      )}
    </>
  )
}

export default OtpVerification