import connectDB from "@/lib/mongodb"
import sessionModel from "@/models/session.model"
import { cookies } from "next/headers"
import { NextResponse } from "next/server"

export async function GET() {
    try {
        await connectDB()

        const cookieStore = await cookies()
        const refreshToken = cookieStore.get("refreshToken")?.value

        if (!refreshToken) {
            return NextResponse.json({ message: "Refresh Token not found" }, { status: 401 })
        }

        const decoded = jwt.verify(refreshToken, process.env.JWT_SECRET)

        await sessionModel.updateMany({
            user: decoded._id,
            revoked: false

        }, {
            revoked: false
        })

        const res = NextResponse.json({ message: "Logged out successfully" }, { status: 200 });
        res.cookies.delete("refreshToken");

        return res





    } catch (error) {

        console.log(error)
    }
}