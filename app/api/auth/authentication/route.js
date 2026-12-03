import connectDB from "@/lib/mongodb";
import { generateOtp, otpHtml } from "@/lib/utils";
import User from "@/models/User";
import otpModel from "@/models/otp.model";
import sessionModel from "@/models/session.model";
import { sendEmail } from "@/services/email.services";
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import crypto from "crypto";
import jwt from "jsonwebtoken";



export async function POST(req) {
  try {
    const cookieStore = await cookies();
    const { email, isSubscribe } = await req.json();

    if (!email) {
      return NextResponse.json({ success: false, message: "Email is required" }, { status: 400 });
    }

    await connectDB();

    const normalizedEmail = String(email).trim().toLowerCase();
    let user = await User.findOne({ email: normalizedEmail });

    // 1. Already logged in? Verified + refresh token matches a session
    const refreshToken = cookieStore.get("refreshToken")?.value;

    if (user?.verified && refreshToken) {
      try {
        // make sure the token is genuine and not expired
        jwt.verify(refreshToken, process.env.JWT_SECRET);

        const refreshTokenHash = crypto
          .createHash("sha256")
          .update(refreshToken)
          .digest("hex");

        const session = await sessionModel.findOne({
          user: user._id,   
          refreshTokenHash,
        });

        if (session) {
          return NextResponse.json(
            { success: true, loggedIn: true, redirectTo: "/my-account" },
            { status: 200 }
          );
        }
      } catch {
        // invalid or expired token, continue to OTP flow
      }
    }

    // 2. New user
    if (!user) {
      user = await User.create({ email: normalizedEmail, isSubscribe });
    }

    // 3. Not verified, or verified but no valid session: send OTP
    const otp = generateOtp();
    const html = await otpHtml(otp);
    const otpHash = crypto.createHash("sha256").update(String(otp)).digest("hex");

    const otpDoc = await otpModel.create({
      otpHash,
      email: normalizedEmail,
      user: user._id,
    });

    await sendEmail(
      normalizedEmail,
      `Your code is ${otp}`,
      "Please use this code to verify your account",
      html
    );

    return NextResponse.json(
      { success: true, loggedIn: false, message: "OTP sent to your email ", user: otpDoc._id, otp: otp },
      { status: 200 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Something went wrong" }, { status: 500 });
  }
}