"use client"

import { useState, useMemo } from "react"
import { format } from "date-fns"
import {
  LogIn,
  FilePlus,
  Pencil,
  Trash2,
  Download,
  Shield,
  UserPlus,
  Key,
  Settings,
  FileText,
  Search,
  Filter,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Card,
  CardContent,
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

type ActionType = "login" | "create" | "update" | "delete" | "export" | "security" | "invite" | "password" | "settings" | "view"

interface AuditEntry {
  id: string
  user: { name: string; initials: string }
  action: ActionType
  description: string
  timestamp: Date
  ip: string
}

const actionConfig: Record<
  ActionType,
  { icon: typeof LogIn; color: string; bgColor: string; label: string }
> = {
  login: {
    icon: LogIn,
    color: "text-[#10B981]",
    bgColor: "bg-[#10B981]/10",
    label: "Login",
  },
  create: {
    icon: FilePlus,
    color: "text-[#3B82F6]",
    bgColor: "bg-[#3B82F6]/10",
    label: "Create",
  },
  update: {
    icon: Pencil,
    color: "text-[#F59E0B]",
    bgColor: "bg-[#F59E0B]/10",
    label: "Update",
  },
  delete: {
    icon: Trash2,
    color: "text-[#EF4444]",
    bgColor: "bg-[#EF4444]/10",
    label: "Delete",
  },
  export: {
    icon: Download,
    color: "text-[#8B5CF6]",
    bgColor: "bg-[#8B5CF6]/10",
    label: "Export",
  },
  security: {
    icon: Shield,
    color: "text-[#EC4899]",
    bgColor: "bg-[#EC4899]/10",
    label: "Security",
  },
  invite: {
    icon: UserPlus,
    color: "text-[#06B6D4]",
    bgColor: "bg-[#06B6D4]/10",
    label: "Invite",
  },
  password: {
    icon: Key,
    color: "text-[#F97316]",
    bgColor: "bg-[#F97316]/10",
    label: "Password",
  },
  settings: {
    icon: Settings,
    color: "text-[#94A3B8]",
    bgColor: "bg-[#94A3B8]/10",
    label: "Settings",
  },
  view: {
    icon: FileText,
    color: "text-[#64748B]",
    bgColor: "bg-[#64748B]/10",
    label: "View",
  },
}

const mockAuditEntries: AuditEntry[] = [
  {
    id: "1",
    user: { name: "Alex Johnson", initials: "AJ" },
    action: "login",
    description: "Logged in from Chrome on MacOS",
    timestamp: new Date("2026-03-27T09:15:00"),
    ip: "192.168.1.42",
  },
  {
    id: "2",
    user: { name: "Maria Garcia", initials: "MG" },
    action: "create",
    description: 'Created new project "Dashboard Redesign"',
    timestamp: new Date("2026-03-27T08:45:00"),
    ip: "10.0.0.87",
  },
  {
    id: "3",
    user: { name: "James Wilson", initials: "JW" },
    action: "update",
    description: "Updated user role from Viewer to Editor",
    timestamp: new Date("2026-03-27T08:30:00"),
    ip: "172.16.0.15",
  },
  {
    id: "4",
    user: { name: "Sarah Chen", initials: "SC" },
    action: "delete",
    description: 'Deleted report "Q1 Revenue Summary"',
    timestamp: new Date("2026-03-27T07:50:00"),
    ip: "192.168.1.100",
  },
  {
    id: "5",
    user: { name: "David Kim", initials: "DK" },
    action: "export",
    description: "Exported user data to CSV (245 records)",
    timestamp: new Date("2026-03-26T18:20:00"),
    ip: "10.0.0.55",
  },
  {
    id: "6",
    user: { name: "Emily Brown", initials: "EB" },
    action: "security",
    description: "Enabled two-factor authentication",
    timestamp: new Date("2026-03-26T16:10:00"),
    ip: "172.16.0.22",
  },
  {
    id: "7",
    user: { name: "Carlos Rivera", initials: "CR" },
    action: "invite",
    description: "Invited nina.patel@example.com to the team",
    timestamp: new Date("2026-03-26T14:30:00"),
    ip: "192.168.1.78",
  },
  {
    id: "8",
    user: { name: "Nina Patel", initials: "NP" },
    action: "login",
    description: "Logged in from Safari on iPhone",
    timestamp: new Date("2026-03-26T12:00:00"),
    ip: "10.0.0.33",
  },
  {
    id: "9",
    user: { name: "Tom Anderson", initials: "TA" },
    action: "password",
    description: "Changed account password",
    timestamp: new Date("2026-03-26T10:45:00"),
    ip: "172.16.0.8",
  },
  {
    id: "10",
    user: { name: "Yuki Tanaka", initials: "YT" },
    action: "settings",
    description: "Updated notification preferences",
    timestamp: new Date("2026-03-25T22:30:00"),
    ip: "192.168.1.200",
  },
  {
    id: "11",
    user: { name: "Alex Johnson", initials: "AJ" },
    action: "update",
    description: 'Updated project deadline for "Mobile App v2"',
    timestamp: new Date("2026-03-25T17:15:00"),
    ip: "192.168.1.42",
  },
  {
    id: "12",
    user: { name: "Maria Garcia", initials: "MG" },
    action: "view",
    description: "Viewed audit log for user management",
    timestamp: new Date("2026-03-25T15:00:00"),
    ip: "10.0.0.87",
  },
  {
    id: "13",
    user: { name: "Emily Brown", initials: "EB" },
    action: "create",
    description: 'Created new API key "Production v3"',
    timestamp: new Date("2026-03-25T11:20:00"),
    ip: "172.16.0.22",
  },
  {
    id: "14",
    user: { name: "David Kim", initials: "DK" },
    action: "delete",
    description: "Removed inactive user account (john.doe@example.com)",
    timestamp: new Date("2026-03-25T09:00:00"),
    ip: "10.0.0.55",
  },
]

export default function AuditLogPage() {
  const [userFilter, setUserFilter] = useState("all")
  const [actionFilter, setActionFilter] = useState("all")
  const [dateFrom, setDateFrom] = useState("")
  const [dateTo, setDateTo] = useState("")

  const uniqueUsers = useMemo(() => {
    const names = new Set(mockAuditEntries.map((e) => e.user.name))
    return Array.from(names).sort()
  }, [])

  const filteredEntries = useMemo(() => {
    return mockAuditEntries.filter((entry) => {
      if (userFilter !== "all" && entry.user.name !== userFilter) return false
      if (actionFilter !== "all" && entry.action !== actionFilter) return false
      if (dateFrom) {
        const from = new Date(dateFrom)
        if (entry.timestamp < from) return false
      }
      if (dateTo) {
        const to = new Date(dateTo)
        to.setHours(23, 59, 59, 999)
        if (entry.timestamp > to) return false
      }
      return true
    })
  }, [userFilter, actionFilter, dateFrom, dateTo])

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 p-4 md:p-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-[#F8FAFC]">
          Audit Log
        </h1>
        <p className="mt-1 text-sm text-[#94A3B8]">
          Track all system activity and user actions
        </p>
      </div>

      {/* Filter Bar */}
      <Card className="border-[#1E293B] bg-[#0F1629]">
        <CardHeader className="pb-0">
          <CardTitle className="flex items-center gap-2 text-sm text-[#F8FAFC]">
            <Filter className="size-4 text-[#10B981]" />
            Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-1.5">
              <Label className="text-xs text-[#94A3B8]">From</Label>
              <Input
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="border-[#1E293B] bg-[#0B0F19] text-[#F8FAFC] focus-visible:border-[#10B981] focus-visible:ring-[#10B981]/20 [color-scheme:dark]"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs text-[#94A3B8]">To</Label>
              <Input
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="border-[#1E293B] bg-[#0B0F19] text-[#F8FAFC] focus-visible:border-[#10B981] focus-visible:ring-[#10B981]/20 [color-scheme:dark]"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs text-[#94A3B8]">User</Label>
              <Select value={userFilter} onValueChange={(v) => v && setUserFilter(v)}>
                <SelectTrigger className="w-full border-[#1E293B] bg-[#0B0F19] text-[#F8FAFC]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="border-[#1E293B] bg-[#0F1629]">
                  <SelectItem value="all">All Users</SelectItem>
                  {uniqueUsers.map((name) => (
                    <SelectItem key={name} value={name}>
                      {name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs text-[#94A3B8]">Action Type</Label>
              <Select value={actionFilter} onValueChange={(v) => v && setActionFilter(v)}>
                <SelectTrigger className="w-full border-[#1E293B] bg-[#0B0F19] text-[#F8FAFC]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="border-[#1E293B] bg-[#0F1629]">
                  <SelectItem value="all">All Actions</SelectItem>
                  {Object.entries(actionConfig).map(([key, config]) => (
                    <SelectItem key={key} value={key}>
                      {config.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Timeline */}
      <div className="space-y-1">
        {filteredEntries.length > 0 ? (
          filteredEntries.map((entry, idx) => {
            const config = actionConfig[entry.action]
            const Icon = config.icon
            return (
              <div key={entry.id} className="relative flex gap-4 py-3">
                {/* Timeline line */}
                {idx < filteredEntries.length - 1 && (
                  <div className="absolute left-[19px] top-[44px] bottom-0 w-px bg-[#1E293B]" />
                )}

                {/* Action icon */}
                <div
                  className={cn(
                    "relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full",
                    config.bgColor
                  )}
                >
                  <Icon className={cn("size-4", config.color)} />
                </div>

                {/* Content */}
                <div className="min-w-0 flex-1 rounded-lg border border-[#1E293B] bg-[#0F1629] p-3 sm:p-4">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-center gap-2">
                      <Avatar size="sm">
                        <AvatarFallback className="bg-[#1E293B] text-[10px] text-[#10B981]">
                          {entry.user.initials}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm font-medium text-[#F8FAFC]">
                        {entry.user.name}
                      </span>
                    </div>
                    <time className="shrink-0 text-xs text-[#64748B]">
                      {format(entry.timestamp, "MMM d, yyyy 'at' h:mm a")}
                    </time>
                  </div>
                  <p className="mt-2 text-sm text-[#CBD5E1]">
                    {entry.description}
                  </p>
                  <p className="mt-1.5 text-xs text-[#475569]">
                    IP: {entry.ip}
                  </p>
                </div>
              </div>
            )
          })
        ) : (
          <div className="flex flex-col items-center justify-center rounded-lg border border-[#1E293B] bg-[#0F1629] py-16">
            <Search className="mb-3 size-10 text-[#334155]" />
            <p className="text-sm text-[#94A3B8]">
              No audit entries match your filters.
            </p>
            <p className="mt-1 text-xs text-[#475569]">
              Try adjusting the date range or filters above.
            </p>
          </div>
        )}
      </div>

      {/* Entry count */}
      {filteredEntries.length > 0 && (
        <p className="text-center text-xs text-[#475569]">
          Showing {filteredEntries.length} of {mockAuditEntries.length} entries
        </p>
      )}
    </div>
  )
}
