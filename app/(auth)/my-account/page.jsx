import { redirect } from "next/navigation";
import { getAuthenticatedUser } from "@/lib/auth";
import axios from "axios";
import LogoutButton from "@/components/auth/Logout";

export default async function MyAccountPage() {
  



  return (
    <div className="rounded-xl border bg-white p-8">

      <div>        
        <LogoutButton/>
      </div>
    </div>
  );
}