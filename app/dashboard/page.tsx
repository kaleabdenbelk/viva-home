import { verifySession } from "@/lib/dal"
import { SignOutButton } from "@/components/auth/sign-out-button"

export default async function DashboardPage() {
  const session = await verifySession()

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between border-b border-border pb-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
            <p className="text-sm text-muted-foreground">
              Protected architectural workspace
            </p>
          </div>
          <SignOutButton />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-border p-6 bg-card">
            <h2 className="text-lg font-semibold mb-2">Authenticated User</h2>
            <div className="space-y-1 text-sm">
              <p>
                <span className="font-medium text-muted-foreground">Name:</span>{" "}
                {session.user.name}
              </p>
              <p>
                <span className="font-medium text-muted-foreground">Email:</span>{" "}
                {session.user.email}
              </p>
              <p>
                <span className="font-medium text-muted-foreground">Role:</span>{" "}
                {session.user.role || "USER"}
              </p>
              <p>
                <span className="font-medium text-muted-foreground">User ID:</span>{" "}
                <code className="text-xs bg-muted px-1.5 py-0.5 rounded">
                  {session.user.id}
                </code>
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-border p-6 bg-card">
            <h2 className="text-lg font-semibold mb-2">Active Session Details</h2>
            <div className="space-y-1 text-sm">
              <p>
                <span className="font-medium text-muted-foreground">Session ID:</span>{" "}
                <code className="text-xs bg-muted px-1.5 py-0.5 rounded">
                  {session.session.id}
                </code>
              </p>
              <p>
                <span className="font-medium text-muted-foreground">Expires:</span>{" "}
                {new Date(session.session.expiresAt).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
