import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { OnboardingWizard } from "@/components/onboarding/onboarding-wizard"

export default async function OnboardingPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  if (!session || !session.user) {
    redirect("/sign-in")
  }

  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-xl mb-6 text-center space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Welcome to Viva Home! 👋</h1>
        <p className="text-muted-foreground text-sm">
          Let&apos;s personalize your profile to get the most out of your experience.
        </p>
      </div>

      <OnboardingWizard
        user={{
          ...session.user,
          role: session.user.role || "USER",
        }}
      />
    </main>
  )
}
