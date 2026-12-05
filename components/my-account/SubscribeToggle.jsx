"use client"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { useSelector } from "react-redux"
import { useDispatch } from "react-redux"
import { useState, useEffect } from "react"
import { ToastContainer } from "react-toastify"
import { toast } from "react-toastify"
import axios from "axios"

export function SubscribeToggle({ user }) {

  const [Subscribe, setSubscribe] = useState(false)
  const [Loading, setLoading] = useState(false)

  useEffect(() => {
    if (user.isSubscribe) {
      setSubscribe(true)
    }


  }, [ user])

   const handleSubscribe = async (value) => {
        try {
          setLoading(true)
            const res = await axios.patch("/api/subscribe", {
                isSubscribe: value
            });

            setSubscribe(res.data.user.isSubscribe);

            toast.success("Subscription updated!");

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Something went wrong"
            );
        }finally{
          setLoading(false)
        }
    };

    






  return (
    <div className="flex items-center space-x-2">
      <Switch id="airplane-mode" checked={Subscribe}
      disabled={Loading}
      onClick={()=> handleSubscribe(!Subscribe)}
      onCheckedChange={setSubscribe} />
      <ToastContainer/>
    </div>
  )
}
