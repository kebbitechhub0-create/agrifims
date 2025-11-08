"use client"
import { ArrowLeft, Download, Edit, MapPin, Phone, Mail, Calendar, Award } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import { ReactElement, JSXElementConstructor, ReactNode, ReactPortal, Key } from "react"

interface FarmerDetailsProps {
  farmerId: string | null
  onBack: () => void
}

// Extended farmer data structure
const farmerProfiles: Record<string, any> = {
  "1": {
    id: "1",
    name: "Musa Ibrahim",
    region: "Sokoto",
    crops: ["Millet", "Groundnut"],
    farmSize: 2.5,
    phone: "+234 803 456 7890",
    email: "musa@farm.ng",
    status: "active",
    yield: 2.8,
    joinDate: "2023-01-15",
    avatar: "🌾",
    totalHarvests: 8,
    totalRevenue: 845000,
    certifications: ["Organic", "FairTrade"],
    monthlyYield: [
      { month: "Jan", yield: 0.25 },
      { month: "Feb", yield: 0.28 },
      { month: "Mar", yield: 0.31 },
      { month: "Apr", yield: 0.34 },
      { month: "May", yield: 0.36 },
      { month: "Jun", yield: 0.38 },
    ],
    cropDistribution: [
      { name: "Millet", value: 60 },
      { name: "Groundnut", value: 40 },
    ],
    performance: { yield: 88, quality: 92, efficiency: 85, sustainability: 90 },
  },
  "2": {
    id: "2",
    name: "Fatima Adamu",
    region: "Katsina",
    crops: ["Sorghum", "Cotton"],
    farmSize: 3.2,
    phone: "+234 805 123 4567",
    email: "fatima@farm.ng",
    status: "active",
    yield: 3.5,
    joinDate: "2023-02-20",
    avatar: "🌻",
    totalHarvests: 7,
    totalRevenue: 1125000,
    certifications: ["Organic"],
    monthlyYield: [
      { month: "Jan", yield: 0.45 },
      { month: "Feb", yield: 0.48 },
      { month: "Mar", yield: 0.52 },
      { month: "Apr", yield: 0.54 },
      { month: "May", yield: 0.56 },
      { month: "Jun", yield: 0.58 },
    ],
    cropDistribution: [
      { name: "Sorghum", value: 65 },
      { name: "Cotton", value: 35 },
    ],
    performance: { yield: 92, quality: 95, efficiency: 90, sustainability: 88 },
  },
}

const COLORS = ["#507a48", "#a4d65e"]

export function FarmerDetails({ farmerId, onBack }: FarmerDetailsProps) {
  if (!farmerId || !farmerProfiles[farmerId]) {
    return null
  }

  const farmer = farmerProfiles[farmerId]

  return (
    <div className="p-8 space-y-8 fade-in">
      {/* Header with Back Button */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-muted rounded-lg transition-colors" aria-label="Go back">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">{farmer.name}</h1>
            <p className="text-muted-foreground">
              {farmer.region} State • Farmer ID: #{farmer.id.padStart(4, "0")}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Edit className="w-4 h-4 mr-2" />
            Edit Profile
          </Button>
          <Button>
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Profile Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="fade-in">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-2">Farm Size</p>
            <p className="text-2xl font-bold text-primary">{farmer.farmSize} ha</p>
            <p className="text-xs text-muted-foreground mt-2">Hectares under cultivation</p>
          </CardContent>
        </Card>

        <Card className="fade-in">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-2">Total Revenue</p>
            <p className="text-2xl font-bold text-primary">₦{(farmer.totalRevenue / 1000).toFixed(0)}k</p>
            <p className="text-xs text-muted-foreground mt-2">All-time earnings</p>
          </CardContent>
        </Card>

        <Card className="fade-in">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-2">Total Harvests</p>
            <p className="text-2xl font-bold text-primary">{farmer.totalHarvests}</p>
            <p className="text-xs text-muted-foreground mt-2">Recorded seasons</p>
          </CardContent>
        </Card>

        <Card className="fade-in">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground mb-2">Avg. Yield</p>
            <p className="text-2xl font-bold text-primary">{farmer.yield} tons</p>
            <p className="text-xs text-muted-foreground mt-2">Per harvest cycle</p>
          </CardContent>
        </Card>
      </div>

      {/* Contact & Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="fade-in">
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Phone</p>
                <p className="text-sm font-semibold text-foreground">{farmer.phone}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Email</p>
                <p className="text-sm font-semibold text-foreground">{farmer.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-4 h-4 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Location</p>
                <p className="text-sm font-semibold text-foreground">{farmer.region} State, Nigeria</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Calendar className="w-4 h-4 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground">Joined</p>
                <p className="text-sm font-semibold text-foreground">{farmer.joinDate}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="fade-in">
          <CardHeader>
            <CardTitle>Crops Cultivated</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {farmer.crops.map((crop: string, idx: number) => (
              <div key={`${crop}-${idx}`} className="flex items-center justify-between p-2 bg-muted rounded-lg">
                <span className="text-sm font-medium text-foreground">{crop}</span>
                <Award className="w-4 h-4 text-accent" />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="fade-in">
          <CardHeader>
            <CardTitle>Certifications</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {farmer.certifications.map((cert: string, idx: number) => (
              <div key={`${cert}-${idx}`} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-sm font-medium text-foreground">{cert}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Yield Trend */}
        <Card className="fade-in">
          <CardHeader>
            <CardTitle>Yield Trend</CardTitle>
            <CardDescription>Last 6 months performance</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={farmer.monthlyYield}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="yield" stroke="#507a48" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Crop Distribution */}
        <Card className="fade-in">
          <CardHeader>
            <CardTitle>Crop Distribution</CardTitle>
            <CardDescription>Land usage breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={farmer.cropDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name} ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {farmer.cropDistribution.map((_entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Performance Metrics */}
      <Card className="fade-in">
        <CardHeader>
          <CardTitle>Performance Metrics</CardTitle>
          <CardDescription>Overall farm performance assessment</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {Object.entries(farmer.performance).map(([key, value]: [string, any]) => (
              <div key={key} className="space-y-2">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-foreground capitalize">{key}</p>
                  <span className="text-sm font-bold text-primary">{value}%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: `${value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
