"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Users, Leaf, TrendingUp, Droplet, Sun } from "lucide-react"

interface RegionalPanelProps {
  selectedRegion: "sokoto" | "katsina" | "all"
  onSelectRegion: (region: "sokoto" | "katsina" | "all") => void
}

const regionData = {
  sokoto: {
    name: "Sokoto State",
    farmers: 1423,
    crops: ["Millet", "Groundnut", "Cotton"],
    totalYield: 1925,
    rainfall: "400-600mm",
    temperature: "24-35°C",
    description: "Major agricultural hub in Northwestern Nigeria",
    performance: 87,
  },
  katsina: {
    name: "Katsina State",
    farmers: 1424,
    crops: ["Sorghum", "Millet", "Groundnut"],
    totalYield: 1922,
    rainfall: "450-650mm",
    temperature: "25-36°C",
    description: "Key farming region with diverse crop production",
    performance: 85,
  },
}

export function RegionalPanel({ selectedRegion, onSelectRegion }: RegionalPanelProps) {
  const regions = ["sokoto", "katsina"] as const

  return (
    <div className="p-8 space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">Regional Management</h1>
        <p className="text-muted-foreground">Sokoto and Katsina agricultural data</p>
      </div>

      {/* Region Selection */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {regions.map((region) => {
          const data = regionData[region]
          const isSelected = selectedRegion === region || selectedRegion === "all"

          return (
            <Card
              key={region}
              className={`fade-in cursor-pointer transition-all ${isSelected ? "ring-2 ring-primary shadow-lg" : ""}`}
              onClick={() => onSelectRegion(region)}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl">{data.name}</CardTitle>
                    <CardDescription>{data.description}</CardDescription>
                  </div>
                  <MapPin className="w-8 h-8 text-primary" />
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-muted p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Users className="w-4 h-4 text-primary" />
                      <p className="text-xs text-muted-foreground">Total Farmers</p>
                    </div>
                    <p className="text-2xl font-bold text-foreground">{data.farmers.toLocaleString()}</p>
                  </div>
                  <div className="bg-muted p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Leaf className="w-4 h-4 text-primary" />
                      <p className="text-xs text-muted-foreground">Total Yield</p>
                    </div>
                    <p className="text-2xl font-bold text-foreground">{data.totalYield.toLocaleString()} tons</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-semibold text-foreground mb-2">Primary Crops</p>
                    <div className="flex gap-2">
                      {data.crops.map((crop) => (
                        <span
                          key={crop}
                          className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary font-medium"
                        >
                          {crop}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-3 border-t border-border">
                    <div className="flex items-center gap-2">
                      <Droplet className="w-4 h-4 text-accent" />
                      <div>
                        <p className="text-xs text-muted-foreground">Annual Rainfall</p>
                        <p className="text-sm font-semibold text-foreground">{data.rainfall}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Sun className="w-4 h-4 text-accent" />
                      <div>
                        <p className="text-xs text-muted-foreground">Temperature</p>
                        <p className="text-sm font-semibold text-foreground">{data.temperature}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-border">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-green-500" />
                    <span className="text-sm text-muted-foreground">Performance Score</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-24 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-primary" style={{ width: `${data.performance}%` }} />
                    </div>
                    <span className="text-sm font-bold text-primary">{data.performance}%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Comparison Table */}
      <Card className="fade-in">
        <CardHeader>
          <CardTitle>Regional Comparison</CardTitle>
          <CardDescription>Side-by-side metrics analysis</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Metric</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Sokoto</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Katsina</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Combined</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border hover:bg-muted/50">
                  <td className="py-3 px-4 text-foreground">Farmers</td>
                  <td className="py-3 px-4 text-foreground">1,423</td>
                  <td className="py-3 px-4 text-foreground">1,424</td>
                  <td className="py-3 px-4 font-bold text-primary">2,847</td>
                </tr>
                <tr className="border-b border-border hover:bg-muted/50">
                  <td className="py-3 px-4 text-foreground">Total Yield (tons)</td>
                  <td className="py-3 px-4 text-foreground">1,925</td>
                  <td className="py-3 px-4 text-foreground">1,922</td>
                  <td className="py-3 px-4 font-bold text-primary">3,847</td>
                </tr>
                <tr className="border-b border-border hover:bg-muted/50">
                  <td className="py-3 px-4 text-foreground">Avg Yield/Farmer (tons)</td>
                  <td className="py-3 px-4 text-foreground">1.35</td>
                  <td className="py-3 px-4 text-foreground">1.35</td>
                  <td className="py-3 px-4 font-bold text-primary">1.35</td>
                </tr>
                <tr className="border-b border-border hover:bg-muted/50">
                  <td className="py-3 px-4 text-foreground">Performance Score</td>
                  <td className="py-3 px-4 text-foreground">87%</td>
                  <td className="py-3 px-4 text-foreground">85%</td>
                  <td className="py-3 px-4 font-bold text-primary">86%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
