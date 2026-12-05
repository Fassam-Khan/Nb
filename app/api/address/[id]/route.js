import { NextResponse } from "next/server"
import mongoose from "mongoose"
import Address from "@/models/Address"
import { getAuthenticatedUser } from "@/lib/auth"
import connectDB from "@/lib/mongodb"

export const dynamic = "force-dynamic"

export async function PUT(req, { params }) {
    try {
        await connectDB()

        const user = await getAuthenticatedUser()
        if (!user) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
        }

        const { id } = await params   // Next.js 15+ mein params Promise hota hai

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json({ message: "Invalid address id" }, { status: 400 })
        }

        // Ownership check: sirf apna hi address mil sakta hai
        const existing = await Address.findOne({ _id: id, user: user._id })
        if (!existing) {
            return NextResponse.json({ message: "Address not found" }, { status: 404 })
        }

        const {
            isDefault, country, firstName, lastName, company,
            address, apartment, city, province, postalCode, phone,
        } = await req.json()

        if (!firstName?.trim() || !lastName?.trim() || !address?.trim() || !city?.trim() || !phone?.trim()) {
            return NextResponse.json(
                { message: "Please fill all required fields" },
                { status: 400 }
            )
        }

        // Is ko default banana hai to baqi sab ka default hata do
        if (isDefault && !existing.isDefault) {
            await Address.updateMany(
                { user: user._id, _id: { $ne: id } },
                { isDefault: false }
            )
        }

        // Sirf allowed fields update karo (user field kabhi na badlein)
        existing.set({
            country, firstName, lastName, company,
            address, apartment, city, province, postalCode, phone,
            // Jo default hai wo yahan se un-default nahi hoga
            isDefault: existing.isDefault || !!isDefault,
        })

        await existing.save()

        return NextResponse.json({ address: existing })
    } catch (error) {
        return NextResponse.json(
            { message: error.message || "Server error" },
            { status: 500 }
        )
    }
}