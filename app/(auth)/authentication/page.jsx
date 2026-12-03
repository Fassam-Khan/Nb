import React from 'react'
import Login from '../../../components/auth/login'
import Link from 'next/link'

const page = () => {
  return (
    <div className="flex flex-col justify-between py-6 items-center px-4 md:max-w-[440px] mx-auto h-screen">
      {/* top div */}
      <div>
        <p className="text-xl font-semibold">Nazar Brothers</p>
      </div>

      <Login />

      {/* Privacy Policy */}
                      <div>
                          <Link
                              href="/"
                              className="text-sm text-muted-foreground"
                          >
                              Privacy Policy
                          </Link>
                      </div>

    </div>
  )
}

export default page
