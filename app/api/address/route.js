import { NextResponse } from "next/server"
import Address from "@/models/Address"
import { getAuthenticatedUser } from "@/lib/auth"
import connectDB from "@/lib/mongodb"

export const dynamic = "force-dynamic"

const MAX_ADDRESSES = 10

// ---------- POST: naya address add karo ----------
export async function POST(req) {
    try {
        await connectDB()

        const user = await getAuthenticatedUser()
        if (!user) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
        }

        const {
            isDefault,
            country,
            firstName,
            lastName,
            company,
            address,
            apartment,
            city,
            province,
            postalCode,
            phone,
        } = await req.json()

        // Basic validation (backend par bhi zaroori hai)
        if (!firstName?.trim() || !lastName?.trim() || !address?.trim() || !city?.trim() || !phone?.trim()) {
            return NextResponse.json(
                { message: "Please fill all required fields" },
                { status: 400 }
            )
        }

        // Limit check
        const count = await Address.countDocuments({ user: user._id })
        if (count >= MAX_ADDRESSES) {
            return NextResponse.json(
                { message: `You can save up to ${MAX_ADDRESSES} addresses` },
                { status: 400 }
            )
        }

        // Naya default hai to purane default hata do
        if (isDefault) {
            await Address.updateMany({ user: user._id }, { isDefault: false })
        }

        const newAddress = await Address.create({
            user: user._id,
            country,
            firstName,
            lastName,
            company,
            address,
            apartment,
            city,
            province,
            postalCode,
            phone,
            // Pehla address automatically default
            isDefault: !!isDefault || count === 0,
        })

        return NextResponse.json({ address: newAddress }, { status: 201 })
    } catch (error) {
        return NextResponse.json(
            { message: error.message || "Server error" },
            { status: 500 }
        )
    }
}

// ---------- GET: current user ke saare addresses ----------
export async function GET() {
    try {
        await connectDB()

        const user = await getAuthenticatedUser()
        if (!user) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
        }

        const addresses = await Address.find({ user: user._id })
            .sort({ isDefault: -1, createdAt: -1 })
            .lean()

        return NextResponse.json({ addresses })
    } catch (error) {
        return NextResponse.json(
            { message: error.message || "Server error" },
            { status: 500 }
        )
    }
}