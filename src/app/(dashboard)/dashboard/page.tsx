"use client"

import { DollarSign, Users, Activity, CreditCard, ArrowUpRight, ArrowDownRight, FileText, UserPlus, ShoppingCart, Settings, Bell, Shield } from "lucide-react"
import { formatDistanceToNow } from "date-fns"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { AreaChartComponent } from "@/components/charts/area-chart"
import { BarChartComponent } from "@/components/charts/bar-chart"

// ---------------------------------------------------------------------------
// Mock data
// ---------------------------------------------------------------------------

const kpiCards = [
  {
    title: "Total Revenue",
    value: "$45,231.89",
    change: "+20.1% from last month",
    changeValue: 20.1,
    icon: DollarSign,
    iconBg: "bg-[#10B981]/10",
    iconColor: "text-[#10B981]",
  },
  {
    title: "Users",
    value: "+2,350",
    change: "+180.1% from last month",
    changeValue: 180.1,
    icon: Users,
    iconBg: "bg-[#3B82F6]/10",
    iconColor: "text-[#3B82F6]",
  },
  {
    title: "Active Now",
    value: "+573",
    change: "+201 since last hour",
    changeValue: 201,
    icon: Activity,
    iconBg: "bg-[#8B5CF6]/10",
    iconColor: "text-[#8B5CF6]",
  },
  {
    title: "Subscriptions",
    value: "+12,234",
    change: "+19% from last month",
    changeValue: 19,
    icon: CreditCard,
    iconBg: "bg-[#F59E0B]/10",
    iconColor: "text-[#F59E0B]",
  },
]

const revenueData = [
  { name: "Jan", revenue: 4200 },
  { name: "Feb", revenue: 5800 },
  { name: "Mar", revenue: 4900 },
  { name: "Apr", revenue: 7200 },
  { name: "May", revenue: 6800 },
  { name: "Jun", revenue: 9100 },
  { name: "Jul", revenue: 8400 },
  { name: "Aug", revenue: 10200 },
  { name: "Sep", revenue: 9600 },
  { name: "Oct", revenue: 11800 },
  { name: "Nov", revenue: 10900 },
  { name: "Dec", revenue: 14500 },
]

const recentActivity = [
  {
    icon: UserPlus,
    iconBg: "bg-[#3B82F6]/10",
    iconColor: "text-[#3B82F6]",
    description: "New user registered: Sarah Connor",
    timestamp: new Date(Date.now() - 1000 * 60 * 5),
  },
  {
    icon: ShoppingCart,
    iconBg: "bg-[#10B981]/10",
    iconColor: "text-[#10B981]",
    description: "New subscription: Pro Plan ($49/mo)",
    timestamp: new Date(Date.now() - 1000 * 60 * 23),
  },
  {
    icon: FileText,
    iconBg: "bg-[#8B5CF6]/10",
    iconColor: "text-[#8B5CF6]",
    description: "Invoice #1042 has been paid",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 1.5),
  },
  {
    icon: Settings,
    iconBg: "bg-[#F59E0B]/10",
    iconColor: "text-[#F59E0B]",
    description: "System settings updated by admin",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3),
  },
  {
    icon: Shield,
    iconBg: "bg-[#EF4444]/10",
    iconColor: "text-[#EF4444]",
    description: "Failed login attempt from 192.168.1.42",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
  },
  {
    icon: Bell,
    iconBg: "bg-[#10B981]/10",
    iconColor: "text-[#10B981]",
    description: "Monthly report generated successfully",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 8),
  },
]

const trafficSources = [
  { name: "Direct", visitors: 4520, percentage: 35 },
  { name: "Google", visitors: 3870, percentage: 30 },
  { name: "GitHub", visitors: 2060, percentage: 16 },
  { name: "Twitter", visitors: 1290, percentage: 10 },
  { name: "Other", visitors: 1160, percentage: 9 },
]

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Dashboard
        </h1>
        <p className="text-sm text-muted-foreground">
          Overview of your workspace
        </p>
      </div>

      {/* KPI stat cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {kpiCards.map((kpi) => {
          const Icon = kpi.icon
          const isPositive = kpi.changeValue >= 0
          return (
            <Card key={kpi.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-1">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {kpi.title}
                </CardTitle>
                <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${kpi.iconBg}`}>
                  <Icon className={`h-4 w-4 ${kpi.iconColor}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">
                  {kpi.value}
                </div>
                <div className="mt-1 flex items-center gap-1 text-xs">
                  {isPositive ? (
                    <ArrowUpRight className="h-3 w-3 text-[#10B981]" />
                  ) : (
                    <ArrowDownRight className="h-3 w-3 text-[#EF4444]" />
                  )}
                  <span className={isPositive ? "text-[#10B981]" : "text-[#EF4444]"}>
                    {kpi.change}
                  </span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Revenue chart */}
      <Card>
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle>Revenue Overview</CardTitle>
          <Tabs defaultValue={0}>
            <TabsList className="h-8">
              <TabsTrigger value={0} className="px-3 text-xs">
                7D
              </TabsTrigger>
              <TabsTrigger value={1} className="px-3 text-xs">
                30D
              </TabsTrigger>
              <TabsTrigger value={2} className="px-3 text-xs">
                90D
              </TabsTrigger>
            </TabsList>
            {/* All tabs show the same data; panels hidden since chart is always visible */}
            <TabsContent value={0} className="hidden" />
            <TabsContent value={1} className="hidden" />
            <TabsContent value={2} className="hidden" />
          </Tabs>
        </CardHeader>
        <CardContent>
          <AreaChartComponent
            data={revenueData}
            dataKey="revenue"
            xAxisKey="name"
            color="#10B981"
            height={350}
          />
        </CardContent>
      </Card>

      {/* Bottom 2-column layout */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((item, index) => {
                const Icon = item.icon
                return (
                  <div key={index} className="flex items-start gap-3">
                    <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${item.iconBg}`}>
                      <Icon className={`h-4 w-4 ${item.iconColor}`} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-foreground">
                        {item.description}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatDistanceToNow(item.timestamp, {
                          addSuffix: true,
                        })}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Top Sources */}
        <Card>
          <CardHeader>
            <CardTitle>Top Sources</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {trafficSources.map((source) => (
                <div key={source.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-foreground">{source.name}</span>
                    <span className="text-muted-foreground">
                      {source.visitors.toLocaleString()} ({source.percentage}%)
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/5">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#3B82F6] to-[#10B981] transition-all duration-500"
                      style={{ width: `${source.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            {/* Alternative: small horizontal bar chart below the list */}
            <div className="mt-6 border-t border-white/5 pt-4">
              <BarChartComponent
                data={trafficSources}
                dataKey="visitors"
                xAxisKey="name"
                color="#3B82F6"
                layout="vertical"
                height={200}
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
