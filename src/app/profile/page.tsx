"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Loader2,
  Save,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";
import { SITE_CONFIG, DISTRICT_NAMES, API_ROUTES } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

type UserProfile = {
  id: string;
  email: string;
  role: string;
  player?: {
    id: string;
    fullName: string;
    playerNumber: string;
    mobile: string;
    photoUrl?: string;
    dateOfBirth?: string;
    gender?: string;
    bloodGroup?: string;
    address?: string;
    city?: string;
    districtId?: string;
    emergencyContact?: string;
    emergencyPhone?: string;
    aadhaarNumber?: string;
    parentName?: string;
    parentPhone?: string;
  } | null;
  coach?: {
    id: string;
    fullName: string;
    coachNumber: string;
    mobile: string;
    photoUrl?: string;
    qualification?: string;
    experience?: number;
    certification?: string;
    specialization?: string;
    address?: string;
    districtId?: string;
  } | null;
  member?: {
    id: string;
    fullName: string;
    memberNumber: string;
    type: string;
    status: string;
    phone?: string;
    address?: string;
    districtId?: string;
    organization?: string;
  } | null;
  district?: { id: string; name: string; code: string } | null;
};

type FieldErrors = Record<string, string>;

export default function ProfilePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<FieldErrors>({});
  const [successMsg, setSuccessMsg] = useState("");

  // Fetch profile on mount
  useEffect(() => {
    fetch(API_ROUTES.auth.me)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data) {
          setProfile(data.data);
          populateForm(data.data);
        } else {
          router.push("/auth/login?redirect=/profile");
        }
      })
      .catch(() => router.push("/auth/login?redirect=/profile"))
      .finally(() => setLoading(false));
  }, [router]);

  const populateForm = (data: UserProfile) => {
    const p = data.player || data.coach || data.member;
    if (!p) return;
    setForm({
      fullName: p.fullName || "",
      mobile: "mobile" in p ? p.mobile || "" : "phone" in p ? (p as typeof data.member)?.phone || "" : "",
      address: (p as { address?: string }).address || "",
      districtId: (p as { districtId?: string }).districtId || "",
      // Player fields
      dateOfBirth: (p as { dateOfBirth?: string }).dateOfBirth?.split("T")[0] || "",
      gender: (p as { gender?: string }).gender || "",
      bloodGroup: (p as { bloodGroup?: string }).bloodGroup || "",
      city: (p as { city?: string }).city || "",
      emergencyContact: (p as { emergencyContact?: string }).emergencyContact || "",
      emergencyPhone: (p as { emergencyPhone?: string }).emergencyPhone || "",
      aadhaarNumber: (p as { aadhaarNumber?: string }).aadhaarNumber || "",
      parentName: (p as { parentName?: string }).parentName || "",
      parentPhone: (p as { parentPhone?: string }).parentPhone || "",
      // Coach fields
      qualification: (p as { qualification?: string }).qualification || "",
      experience: (p as { experience?: number }).experience?.toString() || "",
      certification: (p as { certification?: string }).certification || "",
      specialization: (p as { specialization?: string }).specialization || "",
      // Member fields
      organization: (p as { organization?: string }).organization || "",
    });
  };

  const handleChange = (name: string, value: string) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
    if (successMsg) setSuccessMsg("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccessMsg("");

    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrors({ form: data.error || "Failed to save" });
        return;
      }

      setSuccessMsg("Profile saved successfully!");
      setTimeout(() => setSuccessMsg(""), 3000);
    } catch {
      setErrors({ form: "Connection error. Please try again." });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-secondary border-t-transparent" />
      </div>
    );
  }

  if (!profile) return null;

  const role = profile.role;
  const p = profile.player || profile.coach || profile.member;
  const initials = p?.fullName
    ? p.fullName.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()
    : "??";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-xs font-bold text-white">
              RRA
            </div>
            <span className="text-base font-heading font-bold text-primary">
              {SITE_CONFIG.shortName}
            </span>
          </Link>
          <Link
            href="/"
            className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>
      </header>

      <main className="container mx-auto max-w-3xl px-4 py-8">
        {/* Profile Header */}
        <div className="mb-8 flex items-center gap-4">
          <Avatar className="h-16 w-16">
            <AvatarFallback className="bg-secondary/10 text-lg font-bold text-secondary">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-2xl font-heading font-bold text-primary">
              {p?.fullName || "Complete Your Profile"}
            </h1>
            <div className="mt-1 flex items-center gap-2 text-sm text-gray-500">
              <span>{profile.email}</span>
              <span className="text-gray-300">|</span>
              <Badge variant="outline" className="text-[10px]">
                {role.replace(/_/g, " ")}
              </Badge>
              {"playerNumber" in (p || {}) && p && "playerNumber" in p && (
                <>
                  <span className="text-gray-300">|</span>
                  <span className="font-mono text-xs">
                    #{p.playerNumber}
                  </span>
                </>
              )}
              {"coachNumber" in (p || {}) && p && "coachNumber" in p && (
                <>
                  <span className="text-gray-300">|</span>
                  <span className="font-mono text-xs">
                    #{p.coachNumber}
                  </span>
                </>
              )}
              {"memberNumber" in (p || {}) && p && "memberNumber" in p && (
                <>
                  <span className="text-gray-300">|</span>
                  <span className="font-mono text-xs">
                    #{p.memberNumber}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Success Message */}
        {successMsg && (
          <div className="mb-6 flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
            <CheckCircle2 className="h-4 w-4" />
            {successMsg}
          </div>
        )}

        {/* Form Error */}
        {errors.form && (
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {errors.form}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-heading">Personal Information</CardTitle>
              <CardDescription>Your basic contact and identification details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2 space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input
                    id="fullName"
                    value={form.fullName || ""}
                    onChange={(e) => handleChange("fullName", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="mobile">Mobile</Label>
                  <Input
                    id="mobile"
                    value={form.mobile || ""}
                    onChange={(e) => handleChange("mobile", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" value={profile.email} disabled className="bg-gray-50" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Input
                  id="address"
                  value={form.address || ""}
                  onChange={(e) => handleChange("address", e.target.value)}
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    value={form.city || ""}
                    onChange={(e) => handleChange("city", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="districtId">District</Label>
                  <Select
                    value={form.districtId || ""}
                    onValueChange={(v) => handleChange("districtId", v)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select district" />
                    </SelectTrigger>
                    <SelectContent>
                      {DISTRICT_NAMES.map((d) => (
                        <SelectItem key={d} value={d}>
                          {d}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Player-Specific Fields */}
          {role === "PLAYER" && (
            <>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-heading">Player Details</CardTitle>
                  <CardDescription>Sports profile and eligibility information</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="dateOfBirth">Date of Birth</Label>
                      <Input
                        id="dateOfBirth"
                        type="date"
                        value={form.dateOfBirth || ""}
                        onChange={(e) => handleChange("dateOfBirth", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="gender">Gender</Label>
                      <Select
                        value={form.gender || ""}
                        onValueChange={(v) => handleChange("gender", v)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select gender" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="MALE">Male</SelectItem>
                          <SelectItem value="FEMALE">Female</SelectItem>
                          <SelectItem value="OTHER">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="bloodGroup">Blood Group</Label>
                      <Select
                        value={form.bloodGroup || ""}
                        onValueChange={(v) => handleChange("bloodGroup", v)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select blood group" />
                        </SelectTrigger>
                        <SelectContent>
                          {["A_POSITIVE","A_NEGATIVE","B_POSITIVE","B_NEGATIVE","AB_POSITIVE","AB_NEGATIVE","O_POSITIVE","O_NEGATIVE"].map((bg) => (
                            <SelectItem key={bg} value={bg}>
                              {bg.replace("_", " ")}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="aadhaarNumber">Aadhaar Number</Label>
                      <Input
                        id="aadhaarNumber"
                        placeholder="XXXX XXXX XXXX"
                        value={form.aadhaarNumber || ""}
                        onChange={(e) => handleChange("aadhaarNumber", e.target.value)}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-heading">Emergency Contact</CardTitle>
                  <CardDescription>Who to reach in case of an emergency</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="emergencyContact">Contact Name</Label>
                      <Input
                        id="emergencyContact"
                        value={form.emergencyContact || ""}
                        onChange={(e) => handleChange("emergencyContact", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="emergencyPhone">Contact Phone</Label>
                      <Input
                        id="emergencyPhone"
                        value={form.emergencyPhone || ""}
                        onChange={(e) => handleChange("emergencyPhone", e.target.value)}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-heading">Parent / Guardian</CardTitle>
                  <CardDescription>Required for minor players</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="parentName">Parent Name</Label>
                      <Input
                        id="parentName"
                        value={form.parentName || ""}
                        onChange={(e) => handleChange("parentName", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="parentPhone">Parent Phone</Label>
                      <Input
                        id="parentPhone"
                        value={form.parentPhone || ""}
                        onChange={(e) => handleChange("parentPhone", e.target.value)}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </>
          )}

          {/* Coach-Specific Fields */}
          {role === "COACH" && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-heading">Professional Details</CardTitle>
                <CardDescription>Your coaching qualifications and experience</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="qualification">Qualification</Label>
                  <Input
                    id="qualification"
                    placeholder="e.g. NIS Certified Coach, B.P.Ed"
                    value={form.qualification || ""}
                    onChange={(e) => handleChange("qualification", e.target.value)}
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="experience">Experience (years)</Label>
                    <Input
                      id="experience"
                      type="number"
                      min="0"
                      value={form.experience || ""}
                      onChange={(e) => handleChange("experience", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="certification">Certification</Label>
                    <Input
                      id="certification"
                      placeholder="e.g. Level 2 Coach"
                      value={form.certification || ""}
                      onChange={(e) => handleChange("certification", e.target.value)}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="specialization">Specialization</Label>
                  <Input
                    id="specialization"
                    placeholder="e.g. Singles, Doubles, Junior Development"
                    value={form.specialization || ""}
                    onChange={(e) => handleChange("specialization", e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>
          )}

          {/* Member-Specific Fields */}
          {role === "MEMBER" && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-heading">Member Details</CardTitle>
                <CardDescription>Your membership information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="organization">
                    Organization <span className="text-gray-400">(optional)</span>
                  </Label>
                  <Input
                    id="organization"
                    placeholder="Club, school, or academy name"
                    value={form.organization || ""}
                    onChange={(e) => handleChange("organization", e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>
          )}

          {/* Save Button */}
          <div className="flex items-center justify-between rounded-lg border border-gray-200 bg-white p-4">
            <p className="text-sm text-gray-500">
              Make sure all your details are correct before saving.
            </p>
            <Button type="submit" size="lg" disabled={saving}>
              {saving ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Save Profile
                </>
              )}
            </Button>
          </div>
        </form>
      </main>
    </div>
  );
}
