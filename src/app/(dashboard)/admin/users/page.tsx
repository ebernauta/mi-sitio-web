"use client"

import { useMemo, useState } from "react"
import {
  type ColumnDef,
  type SortingState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"
import { format } from "date-fns"
import {
  Search,
  UserPlus,
  MoreHorizontal,
  ArrowUpDown,
  Pencil,
  UserX,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface User {
  id: string
  name: string
  email: string
  role: "Admin" | "Editor" | "Viewer" | "User"
  status: "Active" | "Inactive" | "Pending"
  joinedAt: Date
  initials: string
}

const mockUsers: User[] = [
  {
    id: "1",
    name: "Alex Johnson",
    email: "alex.johnson@example.com",
    role: "Admin",
    status: "Active",
    joinedAt: new Date("2024-01-15"),
    initials: "AJ",
  },
  {
    id: "2",
    name: "Maria Garcia",
    email: "maria.garcia@example.com",
    role: "Editor",
    status: "Active",
    joinedAt: new Date("2024-03-22"),
    initials: "MG",
  },
  {
    id: "3",
    name: "James Wilson",
    email: "james.wilson@example.com",
    role: "Viewer",
    status: "Inactive",
    joinedAt: new Date("2024-05-10"),
    initials: "JW",
  },
  {
    id: "4",
    name: "Sarah Chen",
    email: "sarah.chen@example.com",
    role: "Editor",
    status: "Active",
    joinedAt: new Date("2024-06-01"),
    initials: "SC",
  },
  {
    id: "5",
    name: "David Kim",
    email: "david.kim@example.com",
    role: "User",
    status: "Pending",
    joinedAt: new Date("2024-07-18"),
    initials: "DK",
  },
  {
    id: "6",
    name: "Emily Brown",
    email: "emily.brown@example.com",
    role: "Admin",
    status: "Active",
    joinedAt: new Date("2024-02-28"),
    initials: "EB",
  },
  {
    id: "7",
    name: "Carlos Rivera",
    email: "carlos.rivera@example.com",
    role: "Editor",
    status: "Active",
    joinedAt: new Date("2024-08-05"),
    initials: "CR",
  },
  {
    id: "8",
    name: "Nina Patel",
    email: "nina.patel@example.com",
    role: "Viewer",
    status: "Inactive",
    joinedAt: new Date("2024-04-12"),
    initials: "NP",
  },
  {
    id: "9",
    name: "Tom Anderson",
    email: "tom.anderson@example.com",
    role: "User",
    status: "Active",
    joinedAt: new Date("2024-09-20"),
    initials: "TA",
  },
  {
    id: "10",
    name: "Yuki Tanaka",
    email: "yuki.tanaka@example.com",
    role: "Editor",
    status: "Pending",
    joinedAt: new Date("2024-11-03"),
    initials: "YT",
  },
]

const roleColors: Record<User["role"], string> = {
  Admin: "bg-[#10B981]/15 text-[#10B981]",
  Editor: "bg-[#3B82F6]/15 text-[#3B82F6]",
  Viewer: "bg-[#8B5CF6]/15 text-[#8B5CF6]",
  User: "bg-[#94A3B8]/15 text-[#94A3B8]",
}

const statusColors: Record<User["status"], string> = {
  Active: "bg-[#10B981]/15 text-[#10B981]",
  Inactive: "bg-[#EF4444]/15 text-[#EF4444]",
  Pending: "bg-[#F59E0B]/15 text-[#F59E0B]",
}

export default function UsersPage() {
  const [sorting, setSorting] = useState<SortingState>([])
  const [globalFilter, setGlobalFilter] = useState("")

  const columns = useMemo<ColumnDef<User>[]>(
    () => [
      {
        accessorKey: "name",
        header: ({ column }) => (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="-ml-2 text-[#94A3B8] hover:text-[#F8FAFC]"
          >
            Name
            <ArrowUpDown className="ml-1 size-3.5" />
          </Button>
        ),
        cell: ({ row }) => (
          <div className="flex items-center gap-3">
            <Avatar size="sm">
              <AvatarFallback className="bg-[#1E293B] text-xs text-[#10B981]">
                {row.original.initials}
              </AvatarFallback>
            </Avatar>
            <span className="font-medium text-[#F8FAFC]">
              {row.original.name}
            </span>
          </div>
        ),
      },
      {
        accessorKey: "email",
        header: ({ column }) => (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="-ml-2 text-[#94A3B8] hover:text-[#F8FAFC]"
          >
            Email
            <ArrowUpDown className="ml-1 size-3.5" />
          </Button>
        ),
        cell: ({ getValue }) => (
          <span className="text-[#94A3B8]">{getValue<string>()}</span>
        ),
      },
      {
        accessorKey: "role",
        header: ({ column }) => (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="-ml-2 text-[#94A3B8] hover:text-[#F8FAFC]"
          >
            Role
            <ArrowUpDown className="ml-1 size-3.5" />
          </Button>
        ),
        cell: ({ getValue }) => {
          const role = getValue<User["role"]>()
          return <Badge className={roleColors[role]}>{role}</Badge>
        },
      },
      {
        accessorKey: "status",
        header: ({ column }) => (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="-ml-2 text-[#94A3B8] hover:text-[#F8FAFC]"
          >
            Status
            <ArrowUpDown className="ml-1 size-3.5" />
          </Button>
        ),
        cell: ({ getValue }) => {
          const status = getValue<User["status"]>()
          return <Badge className={statusColors[status]}>{status}</Badge>
        },
      },
      {
        accessorKey: "joinedAt",
        header: ({ column }) => (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="-ml-2 text-[#94A3B8] hover:text-[#F8FAFC]"
          >
            Joined
            <ArrowUpDown className="ml-1 size-3.5" />
          </Button>
        ),
        cell: ({ getValue }) => (
          <span className="text-[#94A3B8]">
            {format(getValue<Date>(), "MMM d, yyyy")}
          </span>
        ),
      },
      {
        id: "actions",
        header: () => (
          <span className="text-[#94A3B8]">Actions</span>
        ),
        cell: ({ row }) => (
          <DropdownMenu>
            <DropdownMenuTrigger
              className="flex size-8 items-center justify-center rounded-md text-[#94A3B8] hover:bg-[#1E293B] hover:text-[#F8FAFC]"
            >
              <MoreHorizontal className="size-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="border-[#1E293B] bg-[#0F1629]"
            >
              <DropdownMenuItem
                className="text-[#F8FAFC] focus:bg-[#1E293B] focus:text-[#F8FAFC]"
                onClick={() =>
                  console.log("Edit user:", row.original.name)
                }
              >
                <Pencil className="mr-2 size-3.5" />
                Edit
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-[#1E293B]" />
              <DropdownMenuItem
                className="text-red-400 focus:bg-red-500/10 focus:text-red-400"
                onClick={() =>
                  console.log("Deactivate user:", row.original.name)
                }
              >
                <UserX className="mr-2 size-3.5" />
                Deactivate
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ),
        enableSorting: false,
      },
    ],
    []
  )

  const table = useReactTable({
    data: mockUsers,
    columns,
    state: { sorting, globalFilter },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: { pageSize: 5 },
    },
  })

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 p-4 md:p-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#F8FAFC]">
            Users
          </h1>
          <p className="mt-1 text-sm text-[#94A3B8]">
            Manage team members and their roles
          </p>
        </div>
        <Button className="w-fit bg-[#10B981] text-white hover:bg-[#059669]">
          <UserPlus className="mr-1.5 size-4" />
          Invite User
        </Button>
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-[#475569]" />
        <Input
          placeholder="Search users..."
          value={globalFilter}
          onChange={(e) => setGlobalFilter(e.target.value)}
          className="pl-9 border-[#1E293B] bg-[#0B0F19] text-[#F8FAFC] placeholder:text-[#475569] focus-visible:border-[#10B981] focus-visible:ring-[#10B981]/20"
        />
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-lg border border-[#1E293B] bg-[#0F1629]">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow
                  key={headerGroup.id}
                  className="border-[#1E293B] hover:bg-transparent"
                >
                  {headerGroup.headers.map((header) => (
                    <TableHead
                      key={header.id}
                      className={cn(
                        "bg-[#0B0F19]/50 text-[#94A3B8]",
                        header.id === "email" && "hidden md:table-cell",
                        header.id === "joinedAt" && "hidden lg:table-cell"
                      )}
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows.length > 0 ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow
                    key={row.id}
                    className="border-[#1E293B] hover:bg-[#1E293B]/30"
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell
                        key={cell.id}
                        className={cn(
                          cell.column.id === "email" && "hidden md:table-cell",
                          cell.column.id === "joinedAt" &&
                            "hidden lg:table-cell"
                        )}
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={columns.length}
                    className="h-24 text-center text-[#94A3B8]"
                  >
                    No users found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between border-t border-[#1E293B] px-4 py-3">
          <p className="text-xs text-[#94A3B8]">
            Showing{" "}
            {table.getState().pagination.pageIndex *
              table.getState().pagination.pageSize +
              1}
            -
            {Math.min(
              (table.getState().pagination.pageIndex + 1) *
                table.getState().pagination.pageSize,
              table.getFilteredRowModel().rows.length
            )}{" "}
            of {table.getFilteredRowModel().rows.length} users
          </p>
          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="icon-sm"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
              className="border-[#1E293B] text-[#94A3B8] hover:bg-[#1E293B] hover:text-[#F8FAFC] disabled:opacity-30"
            >
              <ChevronLeft className="size-4" />
            </Button>
            {Array.from({ length: table.getPageCount() }, (_, i) => (
              <Button
                key={i}
                variant="outline"
                size="icon-sm"
                onClick={() => table.setPageIndex(i)}
                className={cn(
                  "border-[#1E293B]",
                  table.getState().pagination.pageIndex === i
                    ? "bg-[#10B981] text-white border-[#10B981]"
                    : "text-[#94A3B8] hover:bg-[#1E293B] hover:text-[#F8FAFC]"
                )}
              >
                {i + 1}
              </Button>
            ))}
            <Button
              variant="outline"
              size="icon-sm"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
              className="border-[#1E293B] text-[#94A3B8] hover:bg-[#1E293B] hover:text-[#F8FAFC] disabled:opacity-30"
            >
              <ChevronRight className="size-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
