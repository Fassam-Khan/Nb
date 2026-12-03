import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import { NextResponse } from "next/server";
import crypto from "crypto";
import { generateOtp, otpHtml } from "@/lib/utils";
import otpModel from "@/models/otp.model";
import { sendEmail } from "@/services/email.services";

const JWT_SECRET = process.env.JWT_SECRET;

export async function POST(req) {
    try {
        if (!JWT_SECRET) {
            throw new Error("JWT_SECRET is undefined");
        }

        await connectDB();

        const { username, email, password } = await req.json();

        // Validate fields
        if (!username || !email || !password) {
            return NextResponse.json(
                {
                    success: false,
                    message: "All fields are required",
                },
                { status: 400 }
            );
        }

        // Normalize email
        const normalizedEmail = String(email).trim().toLowerCase();

        // Check if email already exists
        const isAlreadyRegister = await User.findOne({
            email: normalizedEmail,
        });

        if (isAlreadyRegister) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Email is already registered",
                },
                { status: 409 }
            );
        }

        // Hash password
        const hashedPassword = crypto
            .createHash("sha256")
            .update(String(password))
            .digest("hex");

        // Create user
        const user = await User.create({
            username: username.trim(),
            email: normalizedEmail,
            password: hashedPassword,
        });
        

        // Generate OTP
        const otp = generateOtp();

        // Generate OTP HTML
        const html = otpHtml(otp);

        // Hash OTP before storing in database
        const otpHash = crypto
            .createHash("sha256")
            .update(otp)
            .digest("hex");

        // Save OTP
        await otpModel.create({
            email: normalizedEmail,
            user: user._id,
            otpHash,
        });

        // Send OTP email
        await sendEmail(
            normalizedEmail,
            "OTP Verification",
            `Your OTP is ${otp}`,
            html
        );

        return NextResponse.json(
            {
                success: true,
                message: "User created successfully. OTP sent to your email.",
                user: {
                    username: user.username,
                    email: user.email,
                    verified: user.verified,
                    code:otp
                },
            },
            { status: 200 }
        );
    } catch (error) {
        console.error("Registration error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Something went wrong",
            },
            { status: 500 }
        );
    }
}