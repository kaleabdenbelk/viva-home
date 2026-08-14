import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"
import { cache } from "react"

export const verifySession = cache(async () => {
  const reqHeaders = await headers()
  const session = await auth.api.getSession({
    headers: reqHeaders,
  })

  if (!session) {
    redirect("/sign-in")
  }

  return session
})

export const getOptionalSession = cache(async () => {
  const reqHeaders = await headers()
  return await auth.api.getSession({
    headers: reqHeaders,
  })
})
