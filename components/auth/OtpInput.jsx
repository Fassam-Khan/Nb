"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"
import axios from "axios"

export function InputOTPDemo({ email }) {
  const router = useRouter()
  const [otp, setOtp] = useState("")
  const [isError, setIsError] = useState(false)
  const [disabled, setDisabled] = useState(false)
  const [Loading , setLoading] = useState(false)
  console.log(email)

  const verifyOtp = async (otp, email) => {
    try {
      setLoading(true)
      setDisabled(true)
      console.log(email, otp)
      const res = await axios.post("/api/email-verify", { otp, email })
      if (res.data.success) {
        console.log(res.data)
        router.push('/my-account')
      }

    } catch (error) {
      console.log(email, otp)
      console.error(error.response?.data || error)
      setIsError(true)
      setDisabled(false)
      setOtp("")
    }finally{
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!email) {
      return router.push("/authentication")
    }
    if (otp.length === 6) {
      verifyOtp(otp, email)
    }

  }, [email, otp])


  

  return (
    <div>
      <InputOTP
        disabled={disabled}
        maxLength={6}
        value={otp}
        onChange={(v) => { setOtp(v); setIsError(false) }}
        onComplete={verifyOtp}
      >
        <InputOTPGroup>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <InputOTPSlot key={i} index={i} />
          ))}
        </InputOTPGroup>
      </InputOTP>

      {isError && <p className="mt-2 text-red-500">Invalid OTP</p>}
    </div>
  )
}