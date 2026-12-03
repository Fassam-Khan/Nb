import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import { NextResponse } from "next/server";
import crypto from "crypto";
import otpModel from "@/models/otp.model";
import jwt from "jsonwebtoken"
import { cookies } from "next/headers";
import sessionModel from "@/models/session.model";

export async function POST(req) {
  const cookieStore = await cookies();


  try {
    await connectDB();

    const { otp, email } = await req.json();
    console.log(otp)

    if (!otp || !email) {
      return NextResponse.json(
        { success: false, message: "Email and OTP are required" },
        { status: 400 }
      );
    }

    const normalizedEmail = String(email).trim().toLowerCase();


    const otpHash = crypto
      .createHash("sha256")
      .update(String(otp))
      .digest("hex");
    console.log(email)


    const otpDoc = await otpModel.findOne({
      otpHash: otpHash,
      email: email
    })


    if (!otpDoc) {
      return NextResponse.json(
        { success: false, message: "Invalid or expired OTP" },
        { status: 401 }
      );
    }

    if (otpDoc) {
      const refreshToken = jwt.sign({ id: otpDoc.user }, process.env.JWT_SECRET, {
        expiresIn: "7d",
      });

      const refreshTokenHash = crypto
        .createHash("sha256")
        .update(refreshToken)
        .digest("hex");


      const session = await sessionModel.create({
        user: otpDoc.user,
        refreshTokenHash,
        ip: req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown",
        userAgent: req.headers.get("user-agent") ?? "unknown",
      });



      const accessToken = jwt.sign(
        { id: otpDoc.user, sessionId: session._id },
        process.env.JWT_SECRET,
        { expiresIn: "15m" }
      );


      cookieStore.set("refreshToken", refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60,
        path: "/",
      });

      const user = await User.findByIdAndUpdate(otpDoc.user, { verified: true }, { new: true });
    }

    return NextResponse.json(
      {
        success: true,
        message: "Email verified successfully",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Email verify error:", error);
    

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong",
      },
      { status: 500 }
    );
  }
}