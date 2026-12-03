import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import User from "@/models/User";
import { redirect } from "next/navigation";

const JWT_SECRET = process.env.JWT_SECRET;

export async function getAuthenticatedUser() {
  try {
    const cookieStore = await cookies();

    const refreshToken = cookieStore.get("refreshToken")?.value;

    if (!refreshToken) {
      return null;
    }

    const decoded = jwt.verify(refreshToken, JWT_SECRET);
    

    if(decoded){
        const user = await User.findById(decoded.id).lean();
        if(user){
            return user
        }
        if(!user){
            return redirect('/authentication')
        }
    }


  } catch (error) {
    return null;
  }
}