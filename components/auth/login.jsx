"use client";
import React from "react";
import "@/app/globals.css";
import { Input } from "@/components/ui/input";
import { CheckboxBasic } from "@/components/auth/Checkboxlog";
import Link from "next/link";
import { ToastContainer, toast } from "react-toastify";
import axios from "axios";
import { useState } from "react";
import { InputOTPDemo } from "@/components/auth/OtpInput";
import { useRouter } from "next/navigation";




const Login = () => {
    const [email, setEmail] = React.useState("");
    const [checked, setChecked] = React.useState(false);
    const [SendOtp, setSendOtp] = React.useState(false);
    const [loading, setLoading] = useState(false);
    const router = useRouter(); // component ke andar


    const changeHandler = (e) => {
        setEmail(e.target.value);
    };


    const handleCheckboxChange = (checked) => {
        setChecked(checked);
    }
    const submitHandler = async () => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            return toast.error("Please enter a valid email address");

        }

        try {
            setLoading(true)

            const data = await axios.post("/api/auth/authentication", {
                email: email,
                isSubscribe: checked,
            })

            // Already logged in? Seedha my-account par bhej dein
            if (data.data.loggedIn) {
                router.push(data.data.redirectTo)
                return
            }

            toast.success(data.data.message)
            setSendOtp(true)
            // setEmail("") <- ye hata dein, OTP component ko email chahiye
        } catch (error) {
            console.log(error)
            toast.error("An error occurred while processing your request. Please try again later.")
        } finally {
            setLoading(false)
        }

    }

    return (
        <>
            {SendOtp ? <InputOTPDemo email={email} /> : <>

                {/* Sign in Div */}
                <div className="w-full">
                    <h4 className="font-bold text-xl">Sign in</h4>

                    <p className="text-sm text-muted-foreground">
                        Sign in or create an account
                    </p>

                    <div className="mt-4 w-full">
                        <Input
                            placeholder="Email"
                            value={email}
                            onChange={changeHandler}
                        />

                        <div className="mt-2">
                            <CheckboxBasic checked={checked} onCheckedChange={setChecked} />
                        </div>
                        <div className="flex justify-end">
                            <button
                                onClick={submitHandler}
                                className="bg-red-500  text-white px-4 py-2 rounded-md mt-4 cursor-pointer"
                            >
                                {loading ? "Loading..." : "Sign in"}
                            </button>

                        </div>


                    </div>
                </div>



            </>}

            <ToastContainer />
        </>
    );
};

export default Login;