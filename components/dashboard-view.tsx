"use client"

import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Leaf, BarChart3, Activity } from "lucide-react"

interface DashboardViewProps {
  view: "cards" | "grid" | "analytics"
  region: "sokoto" | "katsina" | "all"
}

// Sample data
const farmerStats = {
  total: 2847,
  active: 2156,
  inactive: 691,
  trend: 12.5,
}

const cropsData = [
  { name: "Millet", value: 545, color: "#507a48" },
  { name: "Sorghum", value: 423, color: "#6fa55d" },
  { name: "Groundnut", value: 389, color: "#a4d65e" },
  { name: "Cotton", value: 312, color: "#d4a574" },
  { name: "Others", value: 178, color: "#c4b59a" },
]

const monthlyData = [
  { month: "Jan", farmers: 280, production: 45, revenue: 52 },
  { month: "Feb", farmers: 310, production: 52, revenue: 58 },
  { month: "Mar", farmers: 295, production: 48, revenue: 55 },
  { month: "Apr", farmers: 340, production: 61, revenue: 65 },
  { month: "May", farmers: 385, production: 72, revenue: 78 },
  { month: "Jun", farmers: 420, production: 85, revenue: 92 },
]

const COLORS = ["#507a48", "#6fa55d", "#a4d65e", "#d4a574", "#c4b59a"]

const StatCard = ({ icon: Icon, label, value, trend, unit }: any) => (
  <Card className="fade-in">
    <CardContent className="pt-6">
      <div className="flex items-start justify-between mb-4">
        <div className="bg-primary/10 p-3 rounded-lg">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        {trend && <span className="text-green-600 font-semibold text-sm">+{trend}%</span>}
      </div>
      <p className="text-sm text-muted-foreground mb-1">{label}</p>
      <p className="text-2xl font-bold text-foreground">{value.toLocaleString()}</p>
      {unit && <p className="text-xs text-muted-foreground mt-2">{unit}</p>}
    </CardContent>
  </Card>
)

export function DashboardView({ view, region }: DashboardViewProps) {
  if (view === "cards") {
    return (
      <div className="p-8 space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-foreground">Dashboard Overview</h1>
          <p className="text-muted-foreground">
            {region === "all" ? "All regions" : region.charAt(0).toUpperCase() + region.slice(1)} - Real-time farmer
            statistics
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            icon={Users}
            label="Total Farmers"
            value={farmerStats.total}
            trend={farmerStats.trend}
            unit="Registered in system"
          />
          <StatCard
            icon={Activity}
            label="Active Farmers"
            value={farmerStats.active}
            trend={8.2}
            unit="Currently engaged"
          />
          <StatCard icon={Leaf} label="Crop Types" value={5} trend={0} unit="Varieties tracked" />
          <StatCard icon={BarChart3} label="Yield (Tons)" value={3847} trend={15.3} unit="Total production" />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Crops Distribution */}
          <Card className="fade-in">
            <CardHeader>
              <CardTitle>Crop Distribution</CardTitle>
              <CardDescription>Primary crops by farmer count</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={cropsData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {cropsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Monthly Trends */}
          <Card className="fade-in">
            <CardHeader>
              <CardTitle>Monthly Activity Trends</CardTitle>
              <CardDescription>Farmers, production, and revenue</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip contentStyle={{ backgroundColor: "#fff", border: "1px solid #e5e7eb" }} />
                  <Legend />
                  <Line type="monotone" dataKey="farmers" stroke="#507a48" strokeWidth={2} />
                  <Line type="monotone" dataKey="production" stroke="#a4d65e" strokeWidth={2} />
                  <Line type="monotone" dataKey="revenue" stroke="#d4a574" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  if (view === "grid") {
    return (
      <div className="p-8 space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-foreground">Analytics Grid View</h1>
          <p className="text-muted-foreground">Detailed metrics and performance indicators</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Revenue Chart */}
          <Card className="fade-in md:col-span-2">
            <CardHeader>
              <CardTitle>Revenue Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="revenue" fill="#507a48" stroke="#6fa55d" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card className="fade-in">
            <CardHeader>
              <CardTitle>Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Avg Yield/Farmer</p>
                <p className="text-2xl font-bold text-primary">1.35 tons</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Growth Rate</p>
                <p className="text-2xl font-bold text-accent">12.5%</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Regions Active</p>
                <p className="text-2xl font-bold text-primary">2</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Production Bar Chart */}
        <Card className="fade-in">
          <CardHeader>
            <CardTitle>Production by Region</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="production" fill="#507a48" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="p-8 space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">Advanced Analytics</h1>
        <p className="text-muted-foreground">Comprehensive data analysis and insights</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <Card className="fade-in lg:col-span-2">
          <CardHeader>
            <CardTitle>Performance Metrics</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Legend />
                <Area yAxisId="left" type="monotone" dataKey="farmers" fill="#507a48" stroke="#6fa55d" />
                <Area yAxisId="right" type="monotone" dataKey="revenue" fill="#d4a574" stroke="#c4b59a" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Metrics */}
        <Card className="fade-in">
          <CardHeader>
            <CardTitle>Key Metrics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-muted rounded-lg">
              <p className="text-xs text-muted-foreground mb-1">Total Revenue</p>
              <p className="text-2xl font-bold text-primary">₦245.8M</p>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <p className="text-xs text-muted-foreground mb-1">Avg Farm Size</p>
              <p className="text-2xl font-bold text-accent">2.4 hectares</p>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <p className="text-xs text-muted-foreground mb-1">Success Rate</p>
              <p className="text-2xl font-bold text-primary">87.5%</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
