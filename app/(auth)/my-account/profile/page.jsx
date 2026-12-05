"use client"
import { ArrowBigRight, Mail, MapPin } from 'lucide-react'
import { SubscribeToggle } from '@/components/my-account/SubscribeToggle'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect, useState } from 'react'
import { getUser } from '@/app/redux/features/authSlice'
import { ToastContainer, toast } from 'react-toastify'
import axios from 'axios'
import EditName from '@/components/my-account/EditName'
import AddAddress from '@/components/my-account/Add-Address'
import Link from 'next/link'
import EditAddress from '@/components/my-account/Edit-Address'

const page = () => {

    const dispatch = useDispatch()

    const [isSubscribe, setisSubscribe] = useState(null)
    const [addresses, setaddresses] = useState([])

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

    useEffect(() => {
        getAddress()

    }, [])


    const getAddress = async () => {
        try {
            const address = await axios.get('/api/address')
            if (address) {
                setaddresses(address.data.addresses)
            }
        } catch (error) {
            console.log(error)
        }
    }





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

                {user.firstName && (
                    <div className='flex justify-between items-center mb-4'>
                        <div>
                            <p className='text-sm font-semibold'>
                                {user.username || "User"}
                            </p>
                        </div>
                        <div>
                            <EditName user={user} />
                            {/* <button className='cursor-pointer text-blue-500 flex justify-center items-center border rounded-md px-2 py-1'>Edit</button> */}
                        </div>
                    </div>

                )}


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
                        <AddAddress user={user} />
                        {/* <button className='cursor-pointer text-blue-500 flex justify-center items-center border rounded-md px-2 py-1'>Add</button> */}
                    </div>
                </div>
                <div className='flex flex-col gap-4'>
                    {addresses.length > 0 && (
                        addresses.map((e) => {
                            return <div className='flex  gap-6 shadow-xl rounded-md px-2 py-2 border items-center'>
                                <div className='w-8 h-8 rounded-md gap-2 bg-gray-300 flex justify-center items-center'>
                                    <MapPin className='w-4 h-4' />

                                </div>
                                <div className='text-sm w-full'>

                                    <p>Muhammad Fassam</p>
                                    <p>Khuddad Colony c265</p>
                                    <p>Karachi</p>

                                </div>
                                <div>
                                    <button>
                                        <EditAddress address={e} onSuccess={getAddress}/>
                                        <ArrowBigRight />
                                    </button>
                                </div>

                            </div>
                        })
                    )}

                    {addresses.length == 0 && (
                        <p>No Addresses Found </p>
                    )}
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
        </div >
    )
}

export default page