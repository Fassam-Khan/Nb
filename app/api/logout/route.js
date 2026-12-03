import { cookies } from "next/headers";
import crypto from "crypto";
import { NextResponse } from "next/server";
import sessionModel from "@/models/session.model";
import connectDB from "@/lib/mongodb";

export async function GET() {
    const cookieStore = await cookies();

    await connectDB();
    const refreshToken = cookieStore.get("refreshToken")?.value;

    if (!refreshToken) {
        return NextResponse.json({ message: "No refresh token" }, { status: 400 });
    }

    const refreshTokenHash = crypto
        .createHash("sha256")
        .update(refreshToken)
        .digest("hex");

    const session = await sessionModel.findOne({
        refreshTokenHash,
        revoked: false,
    });

    if (!session) {
        // Clear the cookie anyway so the client doesn't keep a dead token
        const res = NextResponse.json({ message: "Invalid Token" }, { status: 400 });
        res.cookies.delete("refreshToken");
        return res;
    }

    session.revoked = true;
    await session.save();

    const res = NextResponse.json({ message: "Logged out" }, { status: 200 });
    res.cookies.delete("refreshToken");
    return res;
}