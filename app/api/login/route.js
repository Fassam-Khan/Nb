import connectDB from "@/lib/mongodb"
import User from "@/models/User"
import { NextResponse } from "next/server"
import jwt from "jsonwebtoken"
import crypto from "crypto"
import sessionModel from "@/models/session.model"
import { cookies } from "next/headers"

export async function POST(req, res) {
    try {
        connectDB()

        const { email, password } = await req.json()
                const cookieStore = await cookies();


        const user = await User.findOne({ email })

        if (!user) {
            return NextResponse.json({ message: "User is not register" }, { status: 401 })
        }

        const hashedPassword = crypto.createHash("sha256").update(password).digest('hex')

        const isPassword = hashedPassword === user.password

        if (!isPassword) {
            return NextResponse.json({ message: "Invalid email and password" }, { status: 401 })
        }

        if(!user.verified){
            return NextResponse.json({message:"Please verify your account"}, {status:401})
        }

        const refreshToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
            expiresIn: "7d",
        });

        const refreshTokenHash = crypto
            .createHash("sha256")
            .update(refreshToken)
            .digest("hex");

        const session = await sessionModel.create({
            user: user._id,
            refreshTokenHash,
            ip: req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown",
            userAgent: req.headers.get("user-agent") ?? "unknown",
        });

        const accessToken = jwt.sign(
            { id: user._id, sessionId: session._id },
            process.env.JWT_SECRET,
            { expiresIn: "15m" }
        );

        cookieStore.set("refreshToken", refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            path: "/",
            maxAge: 60 * 60 * 24 * 7,
        });

        return NextResponse.json({message:"Login Successfully", userData:user},{status:200})







    } catch (error) {
        console.log(error)

    }

}