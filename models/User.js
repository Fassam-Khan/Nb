import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            lowercase: true,
            trim: true,
        },

        role: {
            type: String,
            enum: ["user", "admin"],
            default: "user",
        },
        isSubscribe :{
            type: Boolean,
            default:false

        },
        verified : {
            type: Boolean,
            default:false
        }

    },
    {
        timestamps: true,
    }
);

const User =
    mongoose.models.User || mongoose.model("User", userSchema);

export default User;