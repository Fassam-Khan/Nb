import { cookies } from "next/headers"
import { NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import crypto from 'crypto'
import sessionModel from "@/models/session.model"

export async function GET(req, res) {
    const cookieStore = await cookies()
    const refreshToken = cookieStore.get("refreshToken")?.value

    if (!refreshToken) {
        return NextResponse.json({ error: "No token" }, { status: 401 })
    }

    const decoded = jwt.verify(refreshToken, process.env.JWT_SECRET)

    const refreshTokenHash = crypto
                .createHash("sha256")
                .update(refreshToken)
                .digest("hex");
        


    const session = await sessionModel.findOne({
        refreshTokenHash,
        revoked:false
    })

    if(!session){
        return NextResponse.json({message:"Invalid refresh token"}, {status:401})
    }



    const accessToken = jwt.sign({
        id: decoded.id

    }, process.env.JWT_SECRET,
        {
            expiresIn: "15m"
        })


    const newRefreshToken = jwt.sign({
        id: decoded.id

    }, process.env.JWT_SECRET,
        {
            expiresIn: "7d"
        })

          const newrefreshTokenHash = crypto
                .createHash("sha256")
                .update(newRefreshToken)
                .digest("hex");
        

        session.refreshTokenHash = newrefreshTokenHash
        await session.save()

    cookieStore.set("refreshToken", newRefreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/",
        maxAge: 60 * 60 * 24 * 7, // 7 days in seconds
    });

        
    




    return NextResponse.json({ message: "AccessToken refresh Successfully", accessToken }, { status: 200 })




}