import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import { NextResponse } from "next/server";
import { getAuthenticatedUser } from "@/lib/auth";

export async function PATCH(req) {
    try {
        await connectDB();

        const user = await getAuthenticatedUser();

        if (!user) {
            return NextResponse.json(
                { message: "Unauthorized" },
                { status: 401 }
            );
        }

        const { isSubscribe } = await req.json();

        const updatedUser = await User.findByIdAndUpdate(
            user._id,
            { $set: { isSubscribe } },
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!updatedUser) {
            return NextResponse.json(
                { message: "User not found" },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            message: "Subscription updated successfully",
            user: updatedUser
        });

    } catch (error) {
        return NextResponse.json(
            { message: error.message },
            { status: 500 }
        );
    }
}