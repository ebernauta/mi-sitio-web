"use client"

import { useState } from "react"
import {
  Sun,
  Moon,
  Monitor,
  Globe,
  Clock,
  Bell,
  Mail,
  MessageSquare,
  ShieldAlert,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

type ThemeOption = "dark" | "light" | "system"

const themeOptions: { value: ThemeOption; label: string; icon: typeof Sun }[] = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
]

const languages = [
  { value: "en", label: "English" },
  { value: "es", label: "Spanish" },
  { value: "fr", label: "French" },
  { value: "de", label: "German" },
  { value: "pt", label: "Portuguese" },
  { value: "ja", label: "Japanese" },
]

const timezones = [
  { value: "America/New_York", label: "Eastern Time (ET)" },
  { value: "America/Chicago", label: "Central Time (CT)" },
  { value: "America/Denver", label: "Mountain Time (MT)" },
  { value: "America/Los_Angeles", label: "Pacific Time (PT)" },
  { value: "Europe/London", label: "Greenwich Mean Time (GMT)" },
  { value: "Europe/Berlin", label: "Central European Time (CET)" },
  { value: "Asia/Tokyo", label: "Japan Standard Time (JST)" },
  { value: "Australia/Sydney", label: "Australian Eastern (AEST)" },
]

interface NotificationSetting {
  id: string
  label: string
  description: string
  icon: typeof Bell
  enabled: boolean
}

const initialNotifications: NotificationSetting[] = [
  {
    id: "email",
    label: "Email Notifications",
    description: "Receive email notifications for important updates",
    icon: Mail,
    enabled: true,
  },
  {
    id: "push",
    label: "Push Notifications",
    description: "Get notified in your browser for real-time alerts",
    icon: Bell,
    enabled: true,
  },
  {
    id: "messages",
    label: "Message Notifications",
    description: "Be notified when you receive new messages",
    icon: MessageSquare,
    enabled: false,
  },
  {
    id: "security",
    label: "Security Alerts",
    description: "Get alerts for login attempts and security events",
    icon: ShieldAlert,
    enabled: true,
  },
]

export default function PreferencesPage() {
  const [theme, setTheme] = useState<ThemeOption>("dark")
  const [language, setLanguage] = useState("en")
  const [timezone, setTimezone] = useState("America/New_York")
  const [notifications, setNotifications] = useState(initialNotifications)

  function toggleNotification(id: string) {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, enabled: !n.enabled } : n))
    )
  }

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-[#F8FAFC]">
          Preferences
        </h1>
        <p className="mt-1 text-sm text-[#94A3B8]">
          Customize your application experience
        </p>
      </div>

      {/* Theme Selector */}
      <Card className="border-[#1E293B] bg-[#0F1629]">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Sun className="size-5 text-[#10B981]" />
            <CardTitle className="text-[#F8FAFC]">Appearance</CardTitle>
          </div>
          <CardDescription className="text-[#94A3B8]">
            Choose how the application looks for you
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-3 sm:max-w-md">
            {themeOptions.map((opt) => {
              const Icon = opt.icon
              const isActive = theme === opt.value
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setTheme(opt.value)}
                  className={cn(
                    "flex flex-col items-center gap-2 rounded-lg border-2 p-3 transition-all sm:p-4",
                    isActive
                      ? "border-[#10B981] bg-[#10B981]/10"
                      : "border-[#1E293B] bg-[#0B0F19] hover:border-[#334155]"
                  )}
                >
                  <Icon
                    className={cn(
                      "size-5 sm:size-6",
                      isActive ? "text-[#10B981]" : "text-[#94A3B8]"
                    )}
                  />
                  <span
                    className={cn(
                      "text-xs font-medium sm:text-sm",
                      isActive ? "text-[#10B981]" : "text-[#94A3B8]"
                    )}
                  >
                    {opt.label}
                  </span>
                </button>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Language & Timezone */}
      <Card className="border-[#1E293B] bg-[#0F1629]">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Globe className="size-5 text-[#3B82F6]" />
            <CardTitle className="text-[#F8FAFC]">
              Language & Region
            </CardTitle>
          </div>
          <CardDescription className="text-[#94A3B8]">
            Set your preferred language and timezone
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <Label className="text-[#F8FAFC]">
                <Globe className="mr-1 inline size-3.5" />
                Language
              </Label>
              <Select value={language} onValueChange={(v) => v && setLanguage(v)}>
                <SelectTrigger className="w-full border-[#1E293B] bg-[#0B0F19] text-[#F8FAFC]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="border-[#1E293B] bg-[#0F1629]">
                  {languages.map((lang) => (
                    <SelectItem key={lang.value} value={lang.value}>
                      {lang.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-[#F8FAFC]">
                <Clock className="mr-1 inline size-3.5" />
                Timezone
              </Label>
              <Select value={timezone} onValueChange={(v) => v && setTimezone(v)}>
                <SelectTrigger className="w-full border-[#1E293B] bg-[#0B0F19] text-[#F8FAFC]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="border-[#1E293B] bg-[#0F1629]">
                  {timezones.map((tz) => (
                    <SelectItem key={tz.value} value={tz.value}>
                      {tz.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notification Preferences */}
      <Card className="border-[#1E293B] bg-[#0F1629]">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Bell className="size-5 text-[#F59E0B]" />
            <CardTitle className="text-[#F8FAFC]">Notifications</CardTitle>
          </div>
          <CardDescription className="text-[#94A3B8]">
            Choose which notifications you want to receive
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {notifications.map((notification, idx) => {
              const Icon = notification.icon
              return (
                <div key={notification.id}>
                  {idx > 0 && <Separator className="mb-3 bg-[#1E293B]" />}
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="flex size-9 items-center justify-center rounded-lg bg-[#1E293B]">
                        <Icon className="size-4 text-[#94A3B8]" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-[#F8FAFC]">
                          {notification.label}
                        </p>
                        <p className="hidden text-xs text-[#94A3B8] sm:block">
                          {notification.description}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={notification.enabled}
                      onClick={() => toggleNotification(notification.id)}
                      className={cn(
                        "relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors",
                        notification.enabled
                          ? "bg-[#10B981]"
                          : "bg-[#334155]"
                      )}
                    >
                      <span
                        className={cn(
                          "pointer-events-none block size-4 rounded-full bg-white shadow-sm ring-0 transition-transform",
                          notification.enabled
                            ? "translate-x-[22px]"
                            : "translate-x-0.5"
                        )}
                      />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button className="bg-[#10B981] text-white hover:bg-[#059669]">
          Save Preferences
        </Button>
      </div>
    </div>
  )
}
