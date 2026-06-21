"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, Loader2, Lock, CheckCircle2, AlertCircle, ArrowLeft } from "lucide-react";
import { resetPasswordSchema, type ResetPasswordInput } from "@/lib/validations/auth";
import { SITE_CONFIG, API_ROUTES } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

type FieldErrors = Partial<Record<string, string[]>>;

type PageState = "loading" | "form" | "success" | "error";

export default function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const [pageState, setPageState] = useState<PageState>("loading");
  const [pageError, setPageError] = useState("");

  const [form, setForm] = useState<ResetPasswordInput>({
    token: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!token) {
      setPageState("error");
      setPageError(
        "Missing reset token. Please request a new password reset link."
      );
    } else {
      setForm((prev) => ({ ...prev, token }));
      setPageState("form");
    }
  }, [token]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (serverError) setServerError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");

    const validation = resetPasswordSchema.safeParse(form);
    if (!validation.success) {
      const fieldErrors = validation.error.flatten().fieldErrors as FieldErrors;
      setErrors(fieldErrors);
      return;
    }
    setErrors({});

    setIsLoading(true);
    try {
      const res = await fetch(API_ROUTES.auth.resetPassword, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validation.data),
      });

      const data = await res.json();

      if (!res.ok) {
        setServerError(data.error || "Failed to reset password. Please try again.");
        return;
      }

      setPageState("success");
    } catch {
      setServerError("Connection error. Please check your internet and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // Loading state while checking for token
  if (pageState === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-secondary border-t-transparent" />
      </div>
    );
  }

  // Error state — missing token
  if (pageState === "error") {
    return (
      <div className="flex min-h-screen flex-col">
        <header className="border-b border-gray-100 bg-white">
          <div className="container flex h-16 items-center">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-xs font-bold text-white">
                RRA
              </div>
              <span className="text-base font-heading font-bold text-primary">
                {SITE_CONFIG.shortName}
              </span>
            </Link>
          </div>
        </header>
        <main className="flex flex-1 items-center justify-center px-4 py-12">
          <Card className="w-full max-w-md shadow-lg">
            <CardHeader className="text-center">
              <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50">
                <AlertCircle className="h-7 w-7 text-red-600" />
              </div>
              <CardTitle className="text-2xl font-heading">Invalid Link</CardTitle>
              <CardDescription>{pageError}</CardDescription>
            </CardHeader>
            <CardFooter className="flex justify-center pt-2">
              <Link
                href="/auth/forgot-password"
                className="font-semibold text-secondary hover:text-secondary/80"
              >
                Request a new reset link
              </Link>
            </CardFooter>
          </Card>
        </main>
      </div>
    );
  }

  // Success state
  if (pageState === "success") {
    return (
      <div className="flex min-h-screen flex-col">
        <header className="border-b border-gray-100 bg-white">
          <div className="container flex h-16 items-center">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-xs font-bold text-white">
                RRA
              </div>
              <span className="text-base font-heading font-bold text-primary">
                {SITE_CONFIG.shortName}
              </span>
            </Link>
          </div>
        </header>
        <main className="flex flex-1 items-center justify-center px-4 py-12">
          <Card className="w-full max-w-md shadow-lg">
            <CardHeader className="text-center">
              <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-green-50">
                <CheckCircle2 className="h-7 w-7 text-green-600" />
              </div>
              <CardTitle className="text-2xl font-heading">Password Reset!</CardTitle>
              <CardDescription>
                Your password has been reset successfully. You can now log in with your new password.
              </CardDescription>
            </CardHeader>
            <CardFooter className="flex justify-center pt-2">
              <Button onClick={() => router.push("/auth/login")} className="w-full" size="lg">
                Sign In
              </Button>
            </CardFooter>
          </Card>
        </main>
      </div>
    );
  }

  // Form state
  return (
    <div className="flex min-h-screen flex-col">
      {/* Simple header */}
      <header className="border-b border-gray-100 bg-white">
        <div className="container flex h-16 items-center">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-xs font-bold text-white">
              RRA
            </div>
            <span className="text-base font-heading font-bold text-primary">
              {SITE_CONFIG.shortName}
            </span>
          </Link>
        </div>
      </header>

      {/* Reset Password Form */}
      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <Card className="w-full max-w-md shadow-lg">
          <CardHeader className="text-center">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary/10">
              <Lock className="h-7 w-7 text-secondary" />
            </div>
            <CardTitle className="text-2xl font-heading">Set New Password</CardTitle>
            <CardDescription>
              Enter your new password below.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {serverError && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {serverError}
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="password">New Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter new password"
                    autoComplete="new-password"
                    value={form.password}
                    onChange={handleChange}
                    disabled={isLoading}
                    autoFocus
                    className={errors.password ? "border-destructive pr-10" : "pr-10"}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    tabIndex={-1}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-xs text-destructive">{errors.password[0]}</p>
                )}
                <p className="text-xs text-gray-400">
                  Must be at least 8 characters with uppercase, lowercase, and a number.
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm new password"
                    autoComplete="new-password"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    disabled={isLoading}
                    className={errors.confirmPassword ? "border-destructive pr-10" : "pr-10"}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    tabIndex={-1}
                  >
                    {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="text-xs text-destructive">{errors.confirmPassword[0]}</p>
                )}
              </div>

              <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Resetting password...
                  </>
                ) : (
                  "Reset Password"
                )}
              </Button>
            </form>
          </CardContent>

          <CardFooter className="flex flex-col gap-3 border-t border-gray-100 pt-6">
            <Link
              href="/auth/login"
              className="inline-flex items-center justify-center gap-2 text-sm text-gray-500 hover:text-gray-700"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to sign in
            </Link>
          </CardFooter>
        </Card>
      </main>

      <footer className="border-t border-gray-100 py-6 text-center text-sm text-gray-400">
        &copy; {new Date().getFullYear()} {SITE_CONFIG.name}
      </footer>
    </div>
  );
}


