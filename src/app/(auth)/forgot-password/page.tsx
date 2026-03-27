"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Diamond, ArrowLeft, Mail, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

const forgotPasswordSchema = z.object({
  email: z.string().min(1, "Email is required").email("Enter a valid email"),
});

type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPasswordPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  function onSubmit(_data: ForgotPasswordFormValues) {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
    }, 2000);
  }

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Logo */}
      <div className="flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
          <Diamond className="h-5 w-5 text-primary" />
        </div>
        <span className="font-heading text-xl font-semibold text-foreground">
          Dashboard
        </span>
      </div>

      {/* Card */}
      <Card className="w-full border-0 bg-card/60 ring-white/[0.06] backdrop-blur-sm">
        {isSuccess ? (
          /* Success state */
          <>
            <CardHeader className="space-y-1 text-center">
              <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Mail className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="font-heading text-2xl font-semibold tracking-tight">
                Check your email
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                We&apos;ve sent a password reset link to your email address. The
                link will expire in 1 hour.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Link
                  href="/login"
                  className="inline-flex h-10 w-full items-center justify-center rounded-lg bg-primary font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Back to sign in
                </Link>
                <button
                  type="button"
                  onClick={() => setIsSuccess(false)}
                  className="block w-full text-center text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Didn&apos;t receive the email? Try again
                </button>
              </div>
            </CardContent>
          </>
        ) : (
          /* Form state */
          <>
            <CardHeader className="space-y-1 text-center">
              <CardTitle className="font-heading text-2xl font-semibold tracking-tight">
                Reset password
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                Enter your email address and we&apos;ll send you a link to reset
                your password.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* Email */}
                <div className="space-y-2">
                  <Label
                    htmlFor="email"
                    className="text-sm text-foreground/80"
                  >
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="name@example.com"
                    autoComplete="email"
                    disabled={isLoading}
                    className={cn(
                      "h-10 bg-white/[0.04] ring-white/[0.08]",
                      errors.email &&
                        "border-destructive ring-destructive/20 focus-visible:border-destructive focus-visible:ring-destructive/30"
                    )}
                    {...register("email")}
                  />
                  {errors.email && (
                    <p className="text-xs text-destructive">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Submit */}
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="h-10 w-full bg-primary font-medium text-primary-foreground hover:bg-primary/90"
                  size="lg"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending link...
                    </>
                  ) : (
                    "Send reset link"
                  )}
                </Button>
              </form>
            </CardContent>
          </>
        )}
      </Card>

      {/* Back to login */}
      <Link
        href="/login"
        className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to sign in
      </Link>
    </div>
  );
}
