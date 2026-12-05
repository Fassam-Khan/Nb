"use client"
import { ArrowBigRight, Mail, MapPin } from 'lucide-react'
import { SubscribeToggle } from '@/components/my-account/SubscribeToggle'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect, useState } from 'react'
import { getUser } from '@/app/redux/features/authSlice'
import { ToastContainer, toast } from 'react-toastify'
import axios from 'axios'

const page = () => {

    const dispatch = useDispatch()

    const [isSubscribe, setisSubscribe] = useState(null)

    const { user, loading } = useSelector(
        (state) => state.auth
    )
    useEffect(() => {
        dispatch(getUser());
    }, [dispatch]);

    useEffect(() => {
        if (user) {
            setisSubscribe(user.isSubscribe)
            dispatch(getUser)
        }
    }, [user, isSubscribe])

    console.log(isSubscribe)

   



    if (loading) {
        return <h1>Loading...</h1>
    }

    if (!user) {
        return <h1>Please Login</h1>
    }





    return (
        <div>
            <div className=" border bg-white md:p-8 ">

                {/* firs div  */}
                <div className='flex justify-between items-center mb-4'>
                    <div>
                        <p className='text-sm font-semibold'>
                            {user.username || "User"}
                        </p>
                    </div>
                    <div>
                        <button className='cursor-pointer text-blue-500 flex justify-center items-center border rounded-md px-2 py-1'>Edit</button>
                    </div>
                </div>

                {/* Email Div  */}

                <div className='flex justify-between shadow-xl rounded-md px-2 py-2 border items-center'>
                    <p className='text-gray-300 '>Email</p>
                    <p className='text-gray-700 '>{user.email}</p>
                </div>

                {/* Address  */}

                <div className='flex justify-between mt-10 items-center mb-4 items-center'>
                    <div>
                        <p className='text-sm font-semibold'>Addresses</p>
                    </div>
                    <div>
                        <button className='cursor-pointer text-blue-500 flex justify-center items-center border rounded-md px-2 py-1'>Add</button>
                    </div>
                </div>


                <div className='flex  gap-6 shadow-xl rounded-md px-2 py-2 border items-center'>
                    <div className='w-8 h-8 rounded-md gap-2 bg-gray-300 flex justify-center items-center'>
                        <MapPin className='w-4 h-4' />

                    </div>
                    <div className='text-sm w-full'>
                        {user.addresses && (
                            <>
                                <p>Muhammad Fassam</p>
                                <p>Khuddad Colony c265</p>
                                <p>Karachi</p>
                            </>

                        )}
                        <p>No Address Found</p>

                    </div>
                    <div>
                        <button>
                            <ArrowBigRight />
                        </button>
                    </div>

                </div>


                {/* Marketing  */}
                <div className='flex justify-between mt-10 items-center mb-4 items-center'>
                    <div>
                        <p className='text-sm font-semibold'>Marketing Prefences</p>
                    </div>
                    <div>
                        <button className='cursor-pointer text-blue-500 flex justify-center items-center border rounded-md px-2 py-1'>Add</button>
                    </div>
                </div>

                <div className='flex  gap-6 shadow-xl rounded-md px-2 py-2 border items-center'>
                    <div className='w-8 h-8 rounded-md gap-2 bg-gray-300 flex justify-center items-center'>
                        <Mail className='w-4 h-4' />

                    </div>
                    <div className='text-sm w-full'>
                        <p>Email</p>
                    </div>
                    <div>
                        <SubscribeToggle user={user}
                        />
                    </div>

                </div>





            </div>
        </div>
    )
}

export default page