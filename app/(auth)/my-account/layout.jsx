import { Geist, Geist_Mono } from "next/font/google";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { redirect } from "next/navigation";
import { getAuthenticatedUser } from "@/lib/auth";
import Link from "next/link";
import ReduxProvider from "@/app/redux/Provider";
import { ToastContainer } from "react-toastify";

const JWT_SECRET = process.env.JWT_SECRET;

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

;

export default async function MyAccount({ children }) {

    const user = await getAuthenticatedUser();


    if (!user) {
        redirect("/authentication");
    }
    return (
        <ReduxProvider>
        <div
            className={geistSans.className}
        >

            {/* Header  */}
            <div className="max-w-[1200px] m-auto  mt-4 px-4">

                <div className="flex justify-between items-center mb-4">
                    <div>
                        <p className="text-xl font-bold">Nazar Brothers</p>
                    </div>
                    <div className="w-8 p-2 h-8 flex justify-center items-center rounded-full bg-gray-300">
                        {user?.email?.charAt(0).toUpperCase()}
                    </div>
                </div>


            </div>

            <div className="md:flex max-w-[1200px] m-auto md:mt-8   items-start">
                {/* Links  */}
                <div className="flex md:flex-col mt-10 gap-4 mb-4 w-full md:w-[320px] px-4">
                    <div>
                        <Link href="/my-account/orders">Orders</Link>
                    </div>
                    <div>
                        <Link href="/my-account/profile">Profile</Link>
                    </div>
                </div>

                <div className='md:w-[700px] px-4 '>
                {children}

                </div>


            </div>
        </div>
        <ToastContainer/>
        </ReduxProvider>
    );
}