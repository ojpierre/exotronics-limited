import { auth } from "@/auth"

export default async function AdminPage() {
  const session = await auth()

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <div className="rounded-xl border bg-white p-6 shadow-sm">
        <h3 className="text-lg font-semibold">Welcome, {session?.user?.name || "Admin"}</h3>
        <p className="mt-2 text-sm text-gray-500">
          This is the admin control panel. You can manage users, orders, and products here.
        </p>
      </div>
      
      <div className="rounded-xl border bg-white p-6 shadow-sm">
        <h3 className="text-lg font-semibold">Total Users</h3>
        <p className="mt-2 text-3xl font-bold">1</p>
      </div>

      <div className="rounded-xl border bg-white p-6 shadow-sm">
        <h3 className="text-lg font-semibold">Total Orders</h3>
        <p className="mt-2 text-3xl font-bold">0</p>
      </div>
    </div>
  )
}
