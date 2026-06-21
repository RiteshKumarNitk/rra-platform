import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const authUser = await getCurrentUser();

    if (!authUser) {
      return NextResponse.json(
        { success: false, error: "Not authenticated" },
        { status: 401 }
      );
    }

    // Fetch full user data from database
    const user = await prisma.user.findUnique({
      where: { id: authUser.id },
      select: {
        id: true,
        email: true,
        role: true,
        isActive: true,
        emailVerified: true,
        lastLoginAt: true,
        createdAt: true,
        profileId: true,
        profileType: true,
        districtId: true,
        player: {
          select: {
            id: true,
            fullName: true,
            playerNumber: true,
            photoUrl: true,
            mobile: true,
          },
        },
        coach: {
          select: {
            id: true,
            fullName: true,
            coachNumber: true,
            photoUrl: true,
            mobile: true,
          },
        },
        member: {
          select: {
            id: true,
            fullName: true,
            memberNumber: true,
            type: true,
            status: true,
          },
        },
        district: {
          select: {
            id: true,
            name: true,
            code: true,
          },
        },
      },
    });

    if (!user) {
      return NextResponse.json(
        { success: false, error: "User not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: user,
    });
  } catch (error) {
    console.error("Get user error:", error);
    return NextResponse.json(
      { success: false, error: "An unexpected error occurred" },
      { status: 500 }
    );
  }
}
