import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashPassword, createSession } from "@/lib/auth";
import { registerSchema } from "@/lib/validations/auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Validate input
    const validation = registerSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Validation failed",
          details: validation.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { email, password, fullName, role, phone } = validation.data;

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    });

    if (existingUser) {
      return NextResponse.json(
        { success: false, error: "An account with this email already exists" },
        { status: 409 }
      );
    }

    // Hash password and create user
    const passwordHash = await hashPassword(password);

    const user = await prisma.$transaction(async (tx) => {
      // Create the user
      const newUser = await tx.user.create({
        data: {
          email: email.toLowerCase(),
          passwordHash,
          role,
          emailVerified: false,
        },
      });

      // Create role-specific profile
      if (role === "PLAYER") {
        const playerNumber = `PLR${new Date().getFullYear()}${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
        await tx.player.create({
          data: {
            userId: newUser.id,
            playerNumber,
            fullName,
            email: email.toLowerCase(),
            mobile: phone || "",
            dateOfBirth: new Date("2000-01-01"), // Placeholder — update via profile
            gender: "MALE", // Placeholder — update via profile
          },
        });
      } else if (role === "COACH") {
        const coachNumber = `COA${new Date().getFullYear()}${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
        await tx.coach.create({
          data: {
            userId: newUser.id,
            coachNumber,
            fullName,
            email: email.toLowerCase(),
            mobile: phone || "",
            qualification: "",
            experience: 0,
            certification: "",
          },
        });
      } else if (role === "MEMBER") {
        const memberNumber = `MEM${new Date().getFullYear()}${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
        await tx.member.create({
          data: {
            userId: newUser.id,
            memberNumber,
            type: "INDIVIDUAL",
            fullName,
            email: email.toLowerCase(),
            phone: phone || "",
          },
        });
      }

      return newUser;
    });

    // Create session
    const token = await createSession({
      id: user.id,
      email: user.email,
      role: user.role,
      isActive: user.isActive,
      profileId: user.id,
      profileType: user.role,
    });

    return NextResponse.json(
      {
        success: true,
        data: {
          user: {
            id: user.id,
            email: user.email,
            role: user.role,
            isActive: user.isActive,
          },
          token,
        },
        message: "Account created successfully",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { success: false, error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}
