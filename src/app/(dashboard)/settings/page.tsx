"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  Camera,
  User,
  Shield,
  SlidersHorizontal,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"

const profileSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  bio: z.string().max(300, "Bio must be under 300 characters").optional(),
  phone: z
    .string()
    .regex(/^\+?[\d\s\-()]*$/, "Please enter a valid phone number")
    .optional()
    .or(z.literal("")),
})

type ProfileFormValues = z.infer<typeof profileSchema>

export default function SettingsPage() {
  const [avatarHover, setAvatarHover] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: "Alex Johnson",
      email: "alex.johnson@example.com",
      bio: "Full-stack developer passionate about building great user experiences.",
      phone: "+1 (555) 123-4567",
    },
  })

  function onSubmit(data: ProfileFormValues) {
    console.log("Profile saved:", data)
  }

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-[#F8FAFC]">
          Settings
        </h1>
        <p className="mt-1 text-sm text-[#94A3B8]">
          Manage your account settings
        </p>
      </div>

      <Tabs defaultValue="profile">
        <TabsList className="w-full justify-start bg-[#0B0F19]/60 sm:w-auto">
          <TabsTrigger value="profile" className="gap-1.5">
            <User className="size-4" />
            <span className="hidden sm:inline">Profile</span>
          </TabsTrigger>
          <TabsTrigger value="security" className="gap-1.5">
            <Shield className="size-4" />
            <span className="hidden sm:inline">Security</span>
          </TabsTrigger>
          <TabsTrigger value="preferences" className="gap-1.5">
            <SlidersHorizontal className="size-4" />
            <span className="hidden sm:inline">Preferences</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="mt-6">
          <Card className="border-[#1E293B] bg-[#0F1629]">
            <CardHeader>
              <CardTitle className="text-[#F8FAFC]">Profile Information</CardTitle>
              <CardDescription className="text-[#94A3B8]">
                Update your personal details and profile picture
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Avatar Upload */}
                <div className="flex flex-col items-center gap-4 sm:flex-row">
                  <div
                    className="group relative flex size-24 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-[#1E293B] ring-2 ring-[#10B981]/30"
                    onMouseEnter={() => setAvatarHover(true)}
                    onMouseLeave={() => setAvatarHover(false)}
                  >
                    <span className="text-3xl font-semibold text-[#10B981]">
                      AJ
                    </span>
                    <div
                      className={cn(
                        "absolute inset-0 flex items-center justify-center bg-black/60 transition-opacity",
                        avatarHover ? "opacity-100" : "opacity-0"
                      )}
                    >
                      <Camera className="size-6 text-white" />
                    </div>
                  </div>
                  <div className="text-center sm:text-left">
                    <p className="text-sm font-medium text-[#F8FAFC]">
                      Profile Picture
                    </p>
                    <p className="mt-1 text-xs text-[#94A3B8]">
                      JPG, PNG or GIF. Max 2MB.
                    </p>
                  </div>
                </div>

                <Separator className="bg-[#1E293B]" />

                {/* Form Fields */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="fullName" className="text-[#F8FAFC]">
                      Full Name
                    </Label>
                    <Input
                      id="fullName"
                      {...register("fullName")}
                      className="border-[#1E293B] bg-[#0B0F19] text-[#F8FAFC] placeholder:text-[#475569] focus-visible:border-[#10B981] focus-visible:ring-[#10B981]/20"
                    />
                    {errors.fullName && (
                      <p className="text-xs text-red-400">
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-[#F8FAFC]">
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      {...register("email")}
                      className="border-[#1E293B] bg-[#0B0F19] text-[#F8FAFC] placeholder:text-[#475569] focus-visible:border-[#10B981] focus-visible:ring-[#10B981]/20"
                    />
                    {errors.email && (
                      <p className="text-xs text-red-400">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bio" className="text-[#F8FAFC]">
                    Bio
                  </Label>
                  <Textarea
                    id="bio"
                    rows={3}
                    {...register("bio")}
                    placeholder="Tell us about yourself..."
                    className="border-[#1E293B] bg-[#0B0F19] text-[#F8FAFC] placeholder:text-[#475569] focus-visible:border-[#10B981] focus-visible:ring-[#10B981]/20"
                  />
                  {errors.bio && (
                    <p className="text-xs text-red-400">
                      {errors.bio.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2 sm:max-w-xs">
                  <Label htmlFor="phone" className="text-[#F8FAFC]">
                    Phone
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    {...register("phone")}
                    placeholder="+1 (555) 000-0000"
                    className="border-[#1E293B] bg-[#0B0F19] text-[#F8FAFC] placeholder:text-[#475569] focus-visible:border-[#10B981] focus-visible:ring-[#10B981]/20"
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-400">
                      {errors.phone.message}
                    </p>
                  )}
                </div>

                <div className="flex justify-end">
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-[#10B981] text-white hover:bg-[#059669]"
                  >
                    {isSubmitting ? "Saving..." : "Save Changes"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="mt-6">
          <Card className="border-[#1E293B] bg-[#0F1629]">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Shield className="mb-3 size-10 text-[#3B82F6]" />
              <p className="text-sm text-[#94A3B8]">
                Security settings are available on the{" "}
                <a
                  href="/settings/security"
                  className="font-medium text-[#10B981] hover:underline"
                >
                  dedicated security page
                </a>
                .
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="preferences" className="mt-6">
          <Card className="border-[#1E293B] bg-[#0F1629]">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <SlidersHorizontal className="mb-3 size-10 text-[#3B82F6]" />
              <p className="text-sm text-[#94A3B8]">
                Preferences are available on the{" "}
                <a
                  href="/settings/preferences"
                  className="font-medium text-[#10B981] hover:underline"
                >
                  dedicated preferences page
                </a>
                .
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
