"use client";

import { useState } from "react";
import {
  Search,
  Filter,
  MoreHorizontal,
  Plus,
  ChevronLeft,
  ChevronRight,
  UserCheck,
  UserX,
  Mail,
  Trash2,
  Shield,
  ArrowUpDown,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

type UserRole = "SUPER_ADMIN" | "STATE_ADMIN" | "DISTRICT_ADMIN" | "PLAYER" | "COACH" | "MEMBER";
type UserStatus = "active" | "pending" | "suspended" | "inactive";

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  district: string;
  joinedDate: string;
  avatar?: string;
}

// Mock users data
const mockUsers: User[] = [
  { id: "1", name: "Rahul Sharma", email: "rahul.sharma@email.com", role: "SUPER_ADMIN", status: "active", district: "Jaipur", joinedDate: "2024-01-15" },
  { id: "2", name: "Priya Patel", email: "priya.patel@email.com", role: "STATE_ADMIN", status: "active", district: "Udaipur", joinedDate: "2024-02-20" },
  { id: "3", name: "Amit Singh", email: "amit.singh@email.com", role: "DISTRICT_ADMIN", status: "active", district: "Kota", joinedDate: "2024-03-10" },
  { id: "4", name: "Neha Gupta", email: "neha.gupta@email.com", role: "PLAYER", status: "active", district: "Bikaner", joinedDate: "2024-03-15" },
  { id: "5", name: "Vikram Joshi", email: "vikram.joshi@email.com", role: "COACH", status: "active", district: "Alwar", joinedDate: "2024-04-01" },
  { id: "6", name: "Sunita Verma", email: "sunita.verma@email.com", role: "PLAYER", status: "pending", district: "Jaipur", joinedDate: "2024-04-05" },
  { id: "7", name: "Deepak Kumar", email: "deepak.kumar@email.com", role: "COACH", status: "active", district: "Jodhpur", joinedDate: "2024-04-10" },
  { id: "8", name: "Anita Desai", email: "anita.desai@email.com", role: "MEMBER", status: "inactive", district: "Ajmer", joinedDate: "2024-04-15" },
  { id: "9", name: "Rajesh Mehta", email: "rajesh.mehta@email.com", role: "PLAYER", status: "suspended", district: "Bharatpur", joinedDate: "2024-05-01" },
  { id: "10", name: "Kavita Jain", email: "kavita.jain@email.com", role: "STATE_ADMIN", status: "active", district: "Jodhpur", joinedDate: "2024-05-10" },
  { id: "11", name: "Suresh Yadav", email: "suresh.yadav@email.com", role: "PLAYER", status: "active", district: "Sikar", joinedDate: "2024-05-20" },
  { id: "12", name: "Meena Agarwal", email: "meena.agarwal@email.com", role: "COACH", status: "pending", district: "Tonk", joinedDate: "2024-06-01" },
];

const roleColors: Record<UserRole, string> = {
  SUPER_ADMIN: "bg-purple-100 text-purple-700 border-purple-200",
  STATE_ADMIN: "bg-blue-100 text-blue-700 border-blue-200",
  DISTRICT_ADMIN: "bg-cyan-100 text-cyan-700 border-cyan-200",
  PLAYER: "bg-green-100 text-green-700 border-green-200",
  COACH: "bg-orange-100 text-orange-700 border-orange-200",
  MEMBER: "bg-gray-100 text-gray-700 border-gray-200",
};

const statusColors: Record<UserStatus, string> = {
  active: "bg-green-100 text-green-700",
  pending: "bg-yellow-100 text-yellow-700",
  suspended: "bg-red-100 text-red-700",
  inactive: "bg-gray-100 text-gray-500",
};

const roleOptions: { value: string; label: string }[] = [
  { value: "all", label: "All Roles" },
  { value: "SUPER_ADMIN", label: "Super Admin" },
  { value: "STATE_ADMIN", label: "State Admin" },
  { value: "DISTRICT_ADMIN", label: "District Admin" },
  { value: "PLAYER", label: "Player" },
  { value: "COACH", label: "Coach" },
  { value: "MEMBER", label: "Member" },
];

const statusOptions = [
  { value: "all", label: "All Status" },
  { value: "active", label: "Active" },
  { value: "pending", label: "Pending" },
  { value: "suspended", label: "Suspended" },
  { value: "inactive", label: "Inactive" },
];

const ITEMS_PER_PAGE = 8;

export default function AdminUsersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState<"name" | "joinedDate">("joinedDate");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  // Filter users
  const filtered = mockUsers.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === "all" || user.role === roleFilter;
    const matchesStatus = statusFilter === "all" || user.status === statusFilter;
    return matchesSearch && matchesRole && matchesStatus;
  });

  // Sort users
  const sorted = [...filtered].sort((a, b) => {
    if (sortField === "name") {
      return sortDir === "asc"
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name);
    }
    return sortDir === "asc"
      ? new Date(a.joinedDate).getTime() - new Date(b.joinedDate).getTime()
      : new Date(b.joinedDate).getTime() - new Date(a.joinedDate).getTime();
  });

  // Paginate
  const totalPages = Math.ceil(sorted.length / ITEMS_PER_PAGE);
  const paginatedUsers = sorted.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const toggleSort = (field: "name" | "joinedDate") => {
    if (sortField === field) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDir("asc");
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-heading font-bold text-primary">Users</h1>
          <p className="text-sm text-gray-500">
            Manage all users across the platform
          </p>
        </div>
        <Button size="sm">
          <Plus className="mr-2 h-4 w-4" />
          Add User
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-4">
        {[
          { label: "Total Users", value: mockUsers.length, color: "bg-blue-50 text-blue-700" },
          { label: "Active", value: mockUsers.filter((u) => u.status === "active").length, color: "bg-green-50 text-green-700" },
          { label: "Pending", value: mockUsers.filter((u) => u.status === "pending").length, color: "bg-yellow-50 text-yellow-700" },
          { label: "Suspended", value: mockUsers.filter((u) => u.status === "suspended").length, color: "bg-red-50 text-red-700" },
        ].map((stat) => (
          <div key={stat.label} className="rounded-lg border border-gray-200 bg-white p-4">
            <p className="text-sm text-gray-500">{stat.label}</p>
            <p className={cn("mt-1 text-2xl font-heading font-bold", stat.color.split(" ")[1])}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Search by name or email..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="pl-9"
              />
            </div>
            <div className="flex items-center gap-2">
              <Select
                value={roleFilter}
                onValueChange={(v) => {
                  setRoleFilter(v);
                  setCurrentPage(1);
                }}
              >
                <SelectTrigger className="w-36">
                  <SelectValue placeholder="Role" />
                </SelectTrigger>
                <SelectContent>
                  {roleOptions.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select
                value={statusFilter}
                onValueChange={(v) => {
                  setStatusFilter(v);
                  setCurrentPage(1);
                }}
              >
                <SelectTrigger className="w-36">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  {statusOptions.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon" className="h-9 w-9">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="px-5 py-3 text-left">
                    <button
                      onClick={() => toggleSort("name")}
                      className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-gray-400 hover:text-gray-600"
                    >
                      User
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Role
                  </th>
                  <th className="hidden px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-400 md:table-cell">
                    District
                  </th>
                  <th className="hidden px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-400 sm:table-cell">
                    Status
                  </th>
                  <th className="px-5 py-3 text-left">
                    <button
                      onClick={() => toggleSort("joinedDate")}
                      className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-gray-400 hover:text-gray-600"
                    >
                      Joined
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {paginatedUsers.map((user) => (
                  <tr
                    key={user.id}
                    className="transition hover:bg-gray-50/50"
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9">
                          <AvatarFallback className="bg-gray-100 text-xs font-medium text-gray-600">
                            {user.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{user.name}</p>
                          <p className="text-xs text-gray-500">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <Badge
                        variant="outline"
                        className={cn("border text-[10px] font-medium", roleColors[user.role])}
                      >
                        {user.role.replace(/_/g, " ")}
                      </Badge>
                    </td>
                    <td className="hidden px-5 py-3.5 text-sm text-gray-600 md:table-cell">
                      {user.district}
                    </td>
                    <td className="hidden px-5 py-3.5 sm:table-cell">
                      <span
                        className={cn(
                          "inline-flex rounded-full px-2 py-0.5 text-[10px] font-medium",
                          statusColors[user.status]
                        )}
                      >
                        {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-sm text-gray-500">
                      {new Date(user.joinedDate).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8" title="Approve">
                          <UserCheck className="h-4 w-4 text-green-600" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8" title="Suspend">
                          <UserX className="h-4 w-4 text-red-600" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8" title="Email">
                          <Mail className="h-4 w-4 text-blue-600" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8" title="Delete">
                          <Trash2 className="h-4 w-4 text-gray-400" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Empty state */}
          {paginatedUsers.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Shield className="h-12 w-12 text-gray-300" />
              <p className="mt-3 text-sm font-medium text-gray-500">No users found</p>
              <p className="text-xs text-gray-400">
                Try adjusting your search or filter criteria
              </p>
            </div>
          )}
        </CardContent>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="border-t border-gray-100 px-5 py-3">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">
                Showing{" "}
                <span className="font-medium">
                  {(currentPage - 1) * ITEMS_PER_PAGE + 1}
                </span>{" "}
                to{" "}
                <span className="font-medium">
                  {Math.min(currentPage * ITEMS_PER_PAGE, filtered.length)}
                </span>{" "}
                of <span className="font-medium">{filtered.length}</span> users
              </p>
              <div className="flex items-center gap-1">
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <Button
                    key={page}
                    variant={page === currentPage ? "default" : "outline"}
                    size="icon"
                    className="h-8 w-8 text-xs"
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </Button>
                ))}
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
