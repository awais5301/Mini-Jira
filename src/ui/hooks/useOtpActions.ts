import { useEffect, useState } from 'react'
import { message } from 'antd'

type SendOtpRequest = (email: string) => Promise<unknown>

const OTP_RESEND_COOLDOWN_SECONDS = 60

const useOtpActions = (sendRequest: SendOtpRequest) => {
  const [sending, setSending] = useState(false)
  const [resending, setResending] = useState(false)
  const [countdown, setCountdown] = useState(0)

  useEffect(() => {
    if (countdown <= 0) return

    const timer = window.setInterval(() => {
      setCountdown((remaining) => Math.max(remaining - 1, 0))
    }, 1000)

    return () => window.clearInterval(timer)
  }, [countdown])

  const requestOtp = async (email: string, isResend = false) => {
    if (!email.trim()) {
      message.error('Email is required to send an OTP')
      return false
    }

    if (isResend && (countdown > 0 || resending)) return false

    const setRequestLoading = isResend ? setResending : setSending

    try {
      setRequestLoading(true)
      await sendRequest(email)
      setCountdown(OTP_RESEND_COOLDOWN_SECONDS)
      message.success('OTP sent to your email')
      return true
    } catch (error) {
      message.error(
        error instanceof Error ? error.message : 'Unable to send OTP',
      )
      return false
    } finally {
      setRequestLoading(false)
    }
  }

  return {
    sendOtp: (email: string) => requestOtp(email),
    resendOtp: (email: string) => requestOtp(email, true),
    sending,
    resending,
    countdown,
  }
}

export default useOtpActions