"use client"

export default function AdminError({ reset }: { reset: () => void }) {
  return (
    <div role="alert" className="space-y-3 rounded-2xl border bg-white p-6">
      <h1 className="text-xl font-bold">Shop data unavailable</h1>
      <p>Check the database connection and migrations, then retry. Refresh before repeating a change.</p>
      <button onClick={reset} className="rounded-full bg-primary px-5 py-2 text-white">Try again</button>
    </div>
  )
}
