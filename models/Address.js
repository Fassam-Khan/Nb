import mongoose from "mongoose"

const addressSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },
        country: { type: String, default: "Pakistan", trim: true },
        firstName: { type: String, required: true, trim: true },
        lastName: { type: String, required: true, trim: true },
        company: { type: String, default: "", trim: true },
        address: { type: String, required: true, trim: true },
        apartment: { type: String, default: "", trim: true },
        city: { type: String, required: true, trim: true },
        province: { type: String, default: "", trim: true },
        postalCode: { type: String, default: "", trim: true },
        phone: { type: String, required: true, trim: true },
        isDefault: { type: Boolean, default: false },
    },
    { timestamps: true }
)

export default mongoose.models.Address || mongoose.model("Address", addressSchema)