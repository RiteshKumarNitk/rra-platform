"use client";

import {
  Users,
  UserCheck,
  Trophy,
  Medal,
  Clock,
  IndianRupee,
  Heart,
  TrendingUp,
  TrendingDown,
  Activity,
  Calendar,
  ArrowUpRight,
  MoreHorizontal,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

// Mock stats data
const stats = [
  {
    title: "Total Players",
    value: "5,234",
    change: "+12.5%",
    trend: "up",
    icon: Users,
    color: "blue",
  },
  {
    title: "Total Coaches",
    value: "128",
    change: "+8.2%",
    trend: "up",
    icon: UserCheck,
    color: "green",
  },
  {
    title: "Active Memberships",
    value: "3,847",
    change: "+15.3%",
    trend: "up",
    icon: Medal,
    color: "secondary",
  },
  {
    title: "Tournaments",
    value: "24",
    change: "+4",
    trend: "up",
    icon: Trophy,
    color: "accent",
  },
  {
    title: "Pending Approvals",
    value: "156",
    change: "-8.1%",
    trend: "down",
    icon: Clock,
    color: "warning",
  },
  {
    title: "Revenue (This Year)",
    value: "₹12,45,000",
    change: "+22.3%",
    trend: "up",
    icon: IndianRupee,
    color: "green",
  },
  {
    title: "Donations",
    value: "₹3,82,500",
    change: "+18.7%",
    trend: "up",
    icon: Heart,
    color: "destructive",
  },
  {
    title: "Active Districts",
    value: "28/33",
    change: "84.8%",
    trend: "up",
    icon: Activity,
    color: "blue",
  },
];

const colorMap: Record<string, string> = {
  blue: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  green: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  secondary: "bg-secondary/10 text-secondary",
  accent: "bg-accent/10 text-accent-foreground",
  warning: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
  destructive: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
};

// Mock recent registrations
const recentRegistrations = [
  { name: "Rahul Sharma", type: "Player", district: "Jaipur", status: "Approved", time: "2 min ago" },
  { name: "Priya Patel", type: "Coach", district: "Udaipur", status: "Pending", time: "15 min ago" },
  { name: "Sports Academy", type: "Academy", district: "Jodhpur", status: "Under Review", time: "1 hr ago" },
  { name: "Amit Singh", type: "Player", district: "Kota", status: "Approved", time: "2 hrs ago" },
  { name: "Neha Gupta", type: "Coach", district: "Bikaner", status: "Pending", time: "3 hrs ago" },
  { name: "City Club", type: "Club", district: "Ajmer", status: "Approved", time: "5 hrs ago" },
  { name: "Vikram Joshi", type: "Player", district: "Alwar", status: "Rejected", time: "6 hrs ago" },
];

const statusColors: Record<string, string> = {
  Approved: "bg-green-100 text-green-700 border-green-200",
  Pending: "bg-yellow-100 text-yellow-700 border-yellow-200",
  "Under Review": "bg-blue-100 text-blue-700 border-blue-200",
  Rejected: "bg-red-100 text-red-700 border-red-200",
};

// Mock monthly data for simple chart
const monthlyData = [
  { month: "Jan", registrations: 45, tournaments: 2 },
  { month: "Feb", registrations: 52, tournaments: 3 },
  { month: "Mar", registrations: 68, tournaments: 4 },
  { month: "Apr", registrations: 74, tournaments: 3 },
  { month: "May", registrations: 89, tournaments: 5 },
  { month: "Jun", registrations: 95, tournaments: 4 },
];

const maxRegistrations = Math.max(...monthlyData.map((d) => d.registrations));

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-heading font-bold text-primary">Dashboard</h1>
          <p className="text-sm text-gray-500">
            Welcome back! Here&apos;s what&apos;s happening with your platform.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Calendar className="mr-2 h-4 w-4" />
            Last 30 Days
          </Button>
          <Button size="sm">
            <ArrowUpRight className="mr-2 h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="transition hover:shadow-md">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg", colorMap[stat.color])}>
                  <stat.icon className="h-5 w-5" />
                </div>
                <Badge
                  variant="outline"
                  className={cn(
                    "border-0 text-xs font-medium",
                    stat.trend === "up"
                      ? "bg-green-50 text-green-700"
                      : "bg-red-50 text-red-700"
                  )}
                >
                  {stat.trend === "up" ? (
                    <TrendingUp className="mr-1 h-3 w-3" />
                  ) : (
                    <TrendingDown className="mr-1 h-3 w-3" />
                  )}
                  {stat.change}
                </Badge>
              </div>
              <div className="mt-4">
                <p className="text-sm text-gray-500">{stat.title}</p>
                <p className="mt-1 text-2xl font-heading font-bold text-primary">
                  {stat.value}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts & Activity Row */}
      <div className="grid gap-6 lg:grid-cols-7">
        {/* Monthly Registrations Chart */}
        <Card className="lg:col-span-4">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Monthly Registrations</CardTitle>
                <CardDescription>Player & coach registrations over time</CardDescription>
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-2" style={{ height: 180 }}>
              {monthlyData.map((data) => (
                <div
                  key={data.month}
                  className="flex flex-1 flex-col items-center gap-1"
                >
                  <div className="flex w-full flex-col items-center gap-0.5">
                    <div
                      className="w-full rounded-t-sm bg-secondary/20 transition hover:bg-secondary/30"
                      style={{
                        height: `${(data.registrations / maxRegistrations) * 140}px`,
                      }}
                    />
                    <div
                      className="w-full rounded-t-sm bg-accent/20 transition hover:bg-accent/30"
                      style={{
                        height: `${(data.tournaments / 5) * 60}px`,
                      }}
                    />
                  </div>
                  <span className="text-xs text-gray-400">{data.month}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-6 text-xs text-gray-500">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-sm bg-secondary/30" />
                Registrations
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-sm bg-accent/30" />
                Tournaments
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="lg:col-span-3">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest registrations and applications</CardDescription>
              </div>
              <Button variant="ghost" size="sm" className="text-xs">
                View All
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-gray-100">
              {recentRegistrations.map((item, i) => (
                <div key={i} className="flex items-center gap-3 px-5 py-3 transition hover:bg-gray-50">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-gray-100 text-xs text-gray-600">
                      {item.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="truncate text-sm font-medium text-gray-900">
                      {item.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {item.type} &middot; {item.district}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span
                      className={cn(
                        "inline-flex rounded-full border px-2 py-0.5 text-[10px] font-medium",
                        statusColors[item.status] || ""
                      )}
                    >
                      {item.status}
                    </span>
                    <span className="text-[10px] text-gray-400">{item.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* District Distribution Quick View */}
      <Card>
        <CardHeader>
          <CardTitle>District Distribution</CardTitle>
          <CardDescription>Players and coaches across districts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {["Jaipur", "Jodhpur", "Udaipur", "Kota"].map((district) => (
              <div
                key={district}
                className="rounded-lg border border-gray-100 bg-gray-50 p-4 transition hover:bg-white hover:shadow-sm"
              >
                <p className="font-heading text-sm font-semibold text-primary">{district}</p>
                <div className="mt-2 flex items-center gap-4 text-xs text-gray-500">
                  <span>450 Players</span>
                  <span>12 Coaches</span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-gray-200">
                  <div
                    className="h-full rounded-full bg-secondary"
                    style={{ width: `${Math.random() * 60 + 20}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
