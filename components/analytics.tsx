"use client"

import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown } from "lucide-react"

const yieldData = [
  { month: "Jan", yield: 2.1, target: 2.5, region: "Sokoto" },
  { month: "Feb", yield: 2.3, target: 2.5, region: "Sokoto" },
  { month: "Mar", yield: 2.8, target: 2.5, region: "Sokoto" },
  { month: "Apr", yield: 3.1, target: 2.5, region: "Sokoto" },
  { month: "May", yield: 3.4, target: 2.5, region: "Sokoto" },
  { month: "Jun", yield: 3.8, target: 2.5, region: "Sokoto" },
]

const cropPerformance = [
  { crop: "Millet", value: 87, efficiency: 92 },
  { crop: "Sorghum", value: 79, efficiency: 85 },
  { crop: "Groundnut", value: 91, efficiency: 88 },
  { crop: "Cotton", value: 75, efficiency: 80 },
  { crop: "Others", value: 72, efficiency: 78 },
]

const farmerDistribution = [
  { size: "Small", farmers: 890 },
  { size: "Medium", farmers: 1045 },
  { size: "Large", farmers: 912 },
]

const performanceMetrics = [
  { metric: "Yield", value: 85 },
  { metric: "Cost Efficiency", value: 78 },
  { metric: "Quality", value: 92 },
  { metric: "Sustainability", value: 88 },
  { metric: "Market Reach", value: 76 },
]

export function Analytics() {
  return (
    <div className="p-8 space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">Analytics & Insights</h1>
        <p className="text-muted-foreground">In-depth analysis of agricultural performance</p>
      </div>

      {/* Key Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="fade-in">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Avg Yield Improvement</p>
                <p className="text-3xl font-bold text-primary">+18.2%</p>
              </div>
              <TrendingUp className="w-6 h-6 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="fade-in">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Cost Reduction</p>
                <p className="text-3xl font-bold text-primary">-12.5%</p>
              </div>
              <TrendingDown className="w-6 h-6 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="fade-in">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Revenue Growth</p>
                <p className="text-3xl font-bold text-primary">+24.8%</p>
              </div>
              <TrendingUp className="w-6 h-6 text-green-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Yield vs Target */}
        <Card className="fade-in">
          <CardHeader>
            <CardTitle>Yield Performance vs Target</CardTitle>
            <CardDescription>Monthly yield tracking</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={yieldData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="yield" stroke="#507a48" strokeWidth={2} name="Actual" />
                <Line
                  type="monotone"
                  dataKey="target"
                  stroke="#d4a574"
                  strokeWidth={2}
                  name="Target"
                  strokeDasharray="5 5"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Crop Performance */}
        <Card className="fade-in">
          <CardHeader>
            <CardTitle>Crop Performance Score</CardTitle>
            <CardDescription>Efficiency ratings by crop type</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={cropPerformance}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="crop" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#507a48" name="Performance" />
                <Bar dataKey="efficiency" fill="#a4d65e" name="Efficiency" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Performance Radar */}
        <Card className="fade-in">
          <CardHeader>
            <CardTitle>Overall Performance Metrics</CardTitle>
            <CardDescription>Multi-dimensional analysis</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={performanceMetrics}>
                <PolarGrid />
                <PolarAngleAxis dataKey="metric" />
                <PolarRadiusAxis angle={90} domain={[0, 100]} />
                <Radar name="Score" dataKey="value" stroke="#507a48" fill="#507a48" fillOpacity={0.6} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Farm Size Distribution */}
        <Card className="fade-in">
          <CardHeader>
            <CardTitle>Farm Size Distribution</CardTitle>
            <CardDescription>Farmer categorization</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={farmerDistribution}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="size" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="farmers" fill="#507a48" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
