import Link from "next/link";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});


export default function MyAccountLayout({ children }) {
  return (
    <div className={poppins.className}>
      <div className="mx-auto flex max-w-7xl gap-8 px-4 py-10">

        {/* Sidebar */}
        <aside className="w-64 shrink-0">
          <div className="rounded-xl border bg-white p-5 shadow-sm">

            {/* User */}
            <Link href="/my-account" className="flex items-center gap-4">
              <div className="h-10 w-10 overflow-hidden rounded-full bg-gray-100">
                <svg
                  className="h-full w-full text-gray-300"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div></Link>
            <div className="mb-6 border-b pb-5">
              <h2 className="text-lg font-semibold">
                My Account
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Manage your account
              </p>
            </div>

            {/* Navigation */}
            <nav className="space-y-1">

              <Link
                href="/my-account"
                className="block rounded-lg px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100"
              >
                Dashboard
              </Link>

              <Link
                href="/my-account/orders"
                className="block rounded-lg px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100"
              >
                Orders
              </Link>

              <Link
                href="/my-account/profile"
                className="block rounded-lg px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100"
              >
                Profile
              </Link>

              <Link
                href="/my-account/addresses"
                className="block rounded-lg px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100"
              >
                Addresses
              </Link>

              <Link
                href="/my-account/change-password"
                className="block rounded-lg px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100"
              >
                Change Password
              </Link>

              <button
                type="button"
                className="w-full rounded-lg px-4 py-2.5 text-left text-sm font-medium text-red-600 hover:bg-red-50"
              >
                Logout
              </button>

            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="min-w-0 flex-1">
          {children}
        </main>

      </div>
    </div>
  );
}