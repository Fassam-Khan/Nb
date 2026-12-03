import Link from "next/link";

export default function MyAccountLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto flex max-w-7xl gap-8 px-4 py-10">

        {/* Sidebar */}
        <aside className="w-64 shrink-0">
          <div className="rounded-xl border bg-white p-5 shadow-sm">

            {/* User */}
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