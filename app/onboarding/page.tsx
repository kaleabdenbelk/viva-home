import { redirect } from "next/navigation"
import { getOnboardingStatus } from "@/lib/dal"
import { OnboardingWizard } from "@/components/onboarding/onboarding-wizard"

export default async function OnboardingPage() {
  const status = await getOnboardingStatus()

  if (!status.isAuthenticated || !status.user) {
    redirect("/sign-in")
  }

  if (status.isCompleted) {
    redirect("/dashboard")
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
          ...status.user,
          role: status.role || "USER",
        }}
      />
    </main>
  )
}
