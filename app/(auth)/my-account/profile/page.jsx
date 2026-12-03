import { ArrowBigRight, Mail, MapPin } from 'lucide-react'
import React from 'react'

const page = () => {

    const addresses = [
        {
            name: "fassam",
            address: "kuddad colony c265",
            city: "Karachi"
        }
    ]
    return (
        <div>
            <div className=" border bg-white p-8 ">

                {/* firs div  */}
                <div className='flex justify-between items-center mb-4'>
                    <div>
                        <p className='text-sm font-semibold'>Muhammad Fassam</p>
                    </div>
                    <div>
                        <button className='cursor-pointer text-blue-500 flex justify-center items-center border rounded-md px-2 py-1'>Edit</button>
                    </div>
                </div>

                {/* Email Div  */}

                <div className='flex justify-between shadow-xl rounded-md px-2 py-2 border items-center'>
                    <p className='text-gray-300 '>Email</p>
                    <p className='text-gray-700 '>muhammadfassam@example.com</p>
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
                        <p>Muhammad Fassam</p>
                        <p>Khuddad Colony c265</p>
                        <p>Karachi</p>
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
                        <Mail className='w-4 h-4'/>

                    </div>
                    <div className='text-sm w-full'>
                        <p>Email</p>
                    </div>
                    <div>
                        <button>
                            <ArrowBigRight/>
                        </button>
                    </div>

                </div>





            </div>
        </div>
    )
}

export default page