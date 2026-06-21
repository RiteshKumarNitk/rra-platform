import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const playerProfileSchema = z.object({
  fullName: z.string().min(1).max(100).optional(),
  dateOfBirth: z.string().optional(),
  gender: z.enum(["MALE", "FEMALE", "OTHER"]).optional(),
  bloodGroup: z.enum(["A_POSITIVE", "A_NEGATIVE", "B_POSITIVE", "B_NEGATIVE", "AB_POSITIVE", "AB_NEGATIVE", "O_POSITIVE", "O_NEGATIVE"]).optional(),
  mobile: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  districtId: z.string().optional(),
  emergencyContact: z.string().optional(),
  emergencyPhone: z.string().optional(),
  aadhaarNumber: z.string().optional(),
  parentName: z.string().optional(),
  parentPhone: z.string().optional(),
});

const coachProfileSchema = z.object({
  fullName: z.string().min(1).max(100).optional(),
  qualification: z.string().optional(),
  experience: z.union([z.number().int().min(0), z.string()]).optional(),
  certification: z.string().optional(),
  specialization: z.string().optional(),
  mobile: z.string().optional(),
  address: z.string().optional(),
  districtId: z.string().optional(),
});

const memberProfileSchema = z.object({
  fullName: z.string().min(1).max(100).optional(),
  phone: z.string().optional(),
  address: z.string().optional(),
  districtId: z.string().optional(),
  organization: z.string().optional(),
});

export async function PUT(request: Request) {
  try {
    const authUser = await getCurrentUser();
    if (!authUser) {
      return NextResponse.json(
        { success: false, error: "Not authenticated" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { role } = authUser;

    if (role === "PLAYER") {
      const validation = playerProfileSchema.safeParse(body);
      if (!validation.success) {
        return NextResponse.json(
          { success: false, error: "Validation failed", details: validation.error.flatten().fieldErrors },
          { status: 400 }
        );
      }

      const data = validation.data;
      const updateData: Record<string, unknown> = {};

      if (data.fullName) updateData.fullName = data.fullName;
      if (data.dateOfBirth) updateData.dateOfBirth = new Date(data.dateOfBirth);
      if (data.gender) updateData.gender = data.gender;
      if (data.bloodGroup) updateData.bloodGroup = data.bloodGroup;
      if (data.mobile) updateData.mobile = data.mobile;
      if (data.address !== undefined) updateData.address = data.address;
      if (data.city !== undefined) updateData.city = data.city;
      if (data.districtId !== undefined) {
        const district = await prisma.district.findFirst({ where: { name: data.districtId } });
        if (district) updateData.districtId = district.id;
      }
      if (data.emergencyContact !== undefined) updateData.emergencyContact = data.emergencyContact;
      if (data.emergencyPhone !== undefined) updateData.emergencyPhone = data.emergencyPhone;
      if (data.aadhaarNumber !== undefined) updateData.aadhaarNumber = data.aadhaarNumber;
      if (data.parentName !== undefined) updateData.parentName = data.parentName;
      if (data.parentPhone !== undefined) updateData.parentPhone = data.parentPhone;

      await prisma.player.update({
        where: { userId: authUser.id },
        data: updateData,
      });
    } else if (role === "COACH") {
      const validation = coachProfileSchema.safeParse(body);
      if (!validation.success) {
        return NextResponse.json(
          { success: false, error: "Validation failed", details: validation.error.flatten().fieldErrors },
          { status: 400 }
        );
      }

      const data = validation.data;
      const updateData: Record<string, unknown> = {};

      if (data.fullName) updateData.fullName = data.fullName;
      if (data.qualification !== undefined) updateData.qualification = data.qualification;
      if (data.experience !== undefined) updateData.experience = Number(data.experience) || 0;
      if (data.certification !== undefined) updateData.certification = data.certification;
      if (data.specialization !== undefined) updateData.specialization = data.specialization;
      if (data.mobile) updateData.mobile = data.mobile;
      if (data.address !== undefined) updateData.address = data.address;
      if (data.districtId !== undefined) {
        // Resolve district name to ID
        const district = await prisma.district.findFirst({ where: { name: data.districtId } });
        if (district) updateData.districtId = district.id;
      }

      await prisma.coach.update({
        where: { userId: authUser.id },
        data: updateData,
      });
    } else if (role === "MEMBER") {
      const validation = memberProfileSchema.safeParse(body);
      if (!validation.success) {
        return NextResponse.json(
          { success: false, error: "Validation failed", details: validation.error.flatten().fieldErrors },
          { status: 400 }
        );
      }

      const data = validation.data;
      const updateData: Record<string, unknown> = {};

      if (data.fullName) updateData.fullName = data.fullName;
      if (data.phone) updateData.phone = data.phone;
      if (data.address !== undefined) updateData.address = data.address;
      if (data.districtId !== undefined) {
        const district = await prisma.district.findFirst({ where: { name: data.districtId } });
        if (district) updateData.districtId = district.id;
      }
      if (data.organization !== undefined) updateData.organization = data.organization;

      await prisma.member.update({
        where: { userId: authUser.id },
        data: updateData,
      });
    }

    return NextResponse.json({
      success: true,
      message: "Profile updated successfully",
    });
  } catch (error) {
    console.error("Profile update error:", error);
    return NextResponse.json(
      { success: false, error: "An unexpected error occurred" },
      { status: 500 }
    );
  }
}
