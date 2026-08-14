import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { prisma } from "@/lib/prisma"

export async function POST(request: Request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    })

    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const userId = session.user.id
    const userRole = (session.user as { role?: string }).role || "USER"

    if (userRole === "AGENT") {
      const { agencyName, licenseNumber, experienceYears, specialization, activeListings } = body
      await prisma.agentProfile.upsert({
        where: { userId },
        create: {
          userId,
          agencyName,
          licenseNumber,
          experienceYears: experienceYears ? parseInt(experienceYears) : null,
          specialization,
          activeListings: activeListings ? parseInt(activeListings) : null,
          completedAt: new Date(),
        },
        update: {
          agencyName,
          licenseNumber,
          experienceYears: experienceYears ? parseInt(experienceYears) : null,
          specialization,
          activeListings: activeListings ? parseInt(activeListings) : null,
          completedAt: new Date(),
        },
      })
    } else if (userRole === "HOMEOWNER") {
      const { propertyType, intent, location, estimatedValue } = body
      await prisma.homeownerProfile.upsert({
        where: { userId },
        create: {
          userId,
          propertyType,
          intent,
          location,
          estimatedValue: estimatedValue ? parseInt(estimatedValue) : null,
          completedAt: new Date(),
        },
        update: {
          propertyType,
          intent,
          location,
          estimatedValue: estimatedValue ? parseInt(estimatedValue) : null,
          completedAt: new Date(),
        },
      })
    } else {
      // Default USER profile
      const { age, gender, lookingFor, priceRangeMin, priceRangeMax, preferredCity } = body
      await prisma.userProfile.upsert({
        where: { userId },
        create: {
          userId,
          age: age ? parseInt(age) : null,
          gender,
          lookingFor,
          priceRangeMin: priceRangeMin ? parseInt(priceRangeMin) : null,
          priceRangeMax: priceRangeMax ? parseInt(priceRangeMax) : null,
          preferredCity,
          completedAt: new Date(),
        },
        update: {
          age: age ? parseInt(age) : null,
          gender,
          lookingFor,
          priceRangeMin: priceRangeMin ? parseInt(priceRangeMin) : null,
          priceRangeMax: priceRangeMax ? parseInt(priceRangeMax) : null,
          preferredCity,
          completedAt: new Date(),
        },
      })
    }

    return NextResponse.json({ success: true })
  } catch (err: unknown) {
    console.error("Onboarding submission error:", err)
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to save onboarding response" },
      { status: 500 }
    )
  }
}
