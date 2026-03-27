"use client"

import { useState } from "react"
import {
  Lock,
  ShieldCheck,
  Smartphone,
  Monitor,
  Laptop,
  X,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const mockSessions = [
  {
    id: "1",
    device: "Chrome on MacOS",
    icon: Monitor,
    ip: "192.168.1.42",
    lastActive: "Active now",
    current: true,
  },
  {
    id: "2",
    device: "Safari on iPhone 15",
    icon: Smartphone,
    ip: "10.0.0.87",
    lastActive: "2 hours ago",
    current: false,
  },
  {
    id: "3",
    device: "Firefox on Windows",
    icon: Laptop,
    ip: "172.16.0.15",
    lastActive: "3 days ago",
    current: false,
  },
]

export default function SecuritySettingsPage() {
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false)
  const [sessions, setSessions] = useState(mockSessions)

  function handleRevokeSession(id: string) {
    setSessions((prev) => prev.filter((s) => s.id !== id))
  }

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-[#F8FAFC]">
          Security
        </h1>
        <p className="mt-1 text-sm text-[#94A3B8]">
          Manage your password, two-factor authentication, and active sessions
        </p>
      </div>

      {/* Change Password */}
      <Card className="border-[#1E293B] bg-[#0F1629]">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Lock className="size-5 text-[#10B981]" />
            <CardTitle className="text-[#F8FAFC]">Change Password</CardTitle>
          </div>
          <CardDescription className="text-[#94A3B8]">
            Update your password to keep your account secure
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              console.log("Password change submitted")
            }}
            className="space-y-4"
          >
            <div className="space-y-2">
              <Label htmlFor="currentPassword" className="text-[#F8FAFC]">
                Current Password
              </Label>
              <Input
                id="currentPassword"
                type="password"
                placeholder="Enter current password"
                className="max-w-md border-[#1E293B] bg-[#0B0F19] text-[#F8FAFC] placeholder:text-[#475569] focus-visible:border-[#10B981] focus-visible:ring-[#10B981]/20"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2 sm:max-w-2xl">
              <div className="space-y-2">
                <Label htmlFor="newPassword" className="text-[#F8FAFC]">
                  New Password
                </Label>
                <Input
                  id="newPassword"
                  type="password"
                  placeholder="Enter new password"
                  className="border-[#1E293B] bg-[#0B0F19] text-[#F8FAFC] placeholder:text-[#475569] focus-visible:border-[#10B981] focus-visible:ring-[#10B981]/20"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-[#F8FAFC]">
                  Confirm New Password
                </Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="Confirm new password"
                  className="border-[#1E293B] bg-[#0B0F19] text-[#F8FAFC] placeholder:text-[#475569] focus-visible:border-[#10B981] focus-visible:ring-[#10B981]/20"
                />
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <Button
                type="submit"
                className="bg-[#10B981] text-white hover:bg-[#059669]"
              >
                Update Password
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Two-Factor Authentication */}
      <Card className="border-[#1E293B] bg-[#0F1629]">
        <CardHeader>
          <div className="flex items-center gap-2">
            <ShieldCheck className="size-5 text-[#3B82F6]" />
            <CardTitle className="text-[#F8FAFC]">
              Two-Factor Authentication
            </CardTitle>
          </div>
          <CardDescription className="text-[#94A3B8]">
            Add an extra layer of security to your account using TOTP
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <p className="text-sm text-[#F8FAFC]">
                Status:{" "}
                {twoFactorEnabled ? (
                  <Badge className="ml-1 bg-[#10B981]/15 text-[#10B981]">
                    Enabled
                  </Badge>
                ) : (
                  <Badge className="ml-1 bg-[#F59E0B]/15 text-[#F59E0B]">
                    Disabled
                  </Badge>
                )}
              </p>
              <p className="text-xs text-[#94A3B8]">
                {twoFactorEnabled
                  ? "Your account is protected with two-factor authentication."
                  : "Enable 2FA to protect your account from unauthorized access."}
              </p>
            </div>
            <Button
              variant={twoFactorEnabled ? "outline" : "default"}
              onClick={() => setTwoFactorEnabled(!twoFactorEnabled)}
              className={
                twoFactorEnabled
                  ? "border-[#1E293B] text-[#F8FAFC] hover:bg-[#1E293B]"
                  : "bg-[#3B82F6] text-white hover:bg-[#2563EB]"
              }
            >
              {twoFactorEnabled ? "Disable 2FA" : "Enable 2FA"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Active Sessions */}
      <Card className="border-[#1E293B] bg-[#0F1629]">
        <CardHeader>
          <CardTitle className="text-[#F8FAFC]">Active Sessions</CardTitle>
          <CardDescription className="text-[#94A3B8]">
            Manage your active sessions across devices
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {sessions.map((session, idx) => (
              <div key={session.id}>
                {idx > 0 && <Separator className="mb-3 bg-[#1E293B]" />}
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-[#1E293B]">
                      <session.icon className="size-5 text-[#94A3B8]" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium text-[#F8FAFC]">
                          {session.device}
                        </p>
                        {session.current && (
                          <Badge className="bg-[#10B981]/15 text-[#10B981]">
                            Current
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-[#94A3B8]">
                        IP: {session.ip} &middot; {session.lastActive}
                      </p>
                    </div>
                  </div>
                  {!session.current && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRevokeSession(session.id)}
                      className="w-fit text-red-400 hover:bg-red-500/10 hover:text-red-400"
                    >
                      <X className="mr-1 size-3.5" />
                      Revoke
                    </Button>
                  )}
                </div>
              </div>
            ))}

            {sessions.length === 0 && (
              <p className="py-4 text-center text-sm text-[#94A3B8]">
                No active sessions found.
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
