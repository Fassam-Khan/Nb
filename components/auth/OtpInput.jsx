"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import axios from "axios"

export function InputOTPDemo({ email }) {
  const router = useRouter()

  const [otp, setOtp] = useState("")
  const [isError, setIsError] = useState(false)
  const [disabled, setDisabled] = useState(false)
  const [loading, setLoading] = useState(false)

  const verifyOtp = async (otpValue) => {
    try {
      setLoading(true)
      setDisabled(true)

      

      const res = await axios.post("/api/email-verify", {
        otp: otpValue,
        email: email,
      })

      if (res.data.success) {
        router.push("/my-account")
      }

    } catch (error) {
      console.error(error.response?.data || error)

      setIsError(true)
      setDisabled(false)
      setOtp("")

    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    // if (!email) {
    //   router.push("/authentication")
    //   return
    // }

    if (otp.length === 6 && !loading) {
      verifyOtp(otp)
    }

  }, [otp, email])

  return (
    <div>
      <InputOTP
        disabled={disabled}
        maxLength={6}
        value={otp}
        onChange={(value) => {
          setOtp(value)
          setIsError(false)
        }}
      >
        <InputOTPGroup>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <InputOTPSlot
              key={i}
              index={i}
            />
          ))}
        </InputOTPGroup>
      </InputOTP>

      {loading && (
        <p className="mt-2 text-gray-500">
          Verifying OTP...
        </p>
      )}

      {isError && (
        <p className="mt-2 text-red-500">
          Invalid OTP
        </p>
      )}
    </div>
  )
}
