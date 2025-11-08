"use client"

import { useState } from "react"
import { Search, Filter, ChevronDown, MapPin, Leaf } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface FarmerData {
  id: string
  name: string
  region: string
  crops: string[]
  farmSize: number
  phone: string
  email: string
  status: "active" | "inactive"
  yield: number
  joinDate: string
}

const sampleFarmers: FarmerData[] = [
  {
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
  },
  {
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
  },
  {
    id: "3",
    name: "Bala Muhammad",
    region: "Sokoto",
    crops: ["Millet"],
    farmSize: 1.8,
    phone: "+234 809 876 5432",
    email: "bala@farm.ng",
    status: "active",
    yield: 2.1,
    joinDate: "2023-03-10",
  },
  {
    id: "4",
    name: "Hauwa Hassan",
    region: "Katsina",
    crops: ["Groundnut", "Sorghum"],
    farmSize: 2.9,
    phone: "+234 801 234 5678",
    email: "hauwa@farm.ng",
    status: "inactive",
    yield: 2.4,
    joinDate: "2023-04-05",
  },
  {
    id: "5",
    name: "Ali Kabir",
    region: "Sokoto",
    crops: ["Cotton", "Millet"],
    farmSize: 3.5,
    phone: "+234 807 345 6789",
    email: "ali@farm.ng",
    status: "active",
    yield: 3.8,
    joinDate: "2023-05-12",
  },
]

interface FarmersDatabaseProps {
  region: "sokoto" | "katsina" | "all"
  onSelectFarmer?: (farmerId: string) => void
}

export function FarmersDatabase({ region, onSelectFarmer }: FarmersDatabaseProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [expandedFarmer, setExpandedFarmer] = useState<string | null>(null)
  const [filters, setFilters] = useState({ crop: "all", status: "all", minYield: 0 })

  const filteredFarmers = sampleFarmers.filter((farmer) => {
    const regionMatch = region === "all" || farmer.region.toLowerCase() === region
    const searchMatch = farmer.name.toLowerCase().includes(searchQuery.toLowerCase())
    const cropMatch = filters.crop === "all" || farmer.crops.includes(filters.crop)
    const statusMatch = filters.status === "all" || farmer.status === filters.status
    const yieldMatch = farmer.yield >= filters.minYield

    return regionMatch && searchMatch && cropMatch && statusMatch && yieldMatch
  })

  return (
    <div className="p-8 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">Farmers Database</h1>
        <p className="text-muted-foreground">Complete list of registered farmers with detailed information</p>
      </div>

      {/* Search and Filter Section */}
      <Card className="fade-in">
        <CardContent className="pt-6">
          <div className="space-y-4">
            {/* Search Bar */}
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search by farmer name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button className="bg-primary hover:bg-primary/90">
                <Filter className="w-4 h-4 mr-2" />
                Search
              </Button>
            </div>

            {/* Filters */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Crop Type</label>
                <select
                  value={filters.crop}
                  onChange={(e) => setFilters({ ...filters, crop: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-card text-foreground"
                >
                  <option value="all">All Crops</option>
                  <option value="Millet">Millet</option>
                  <option value="Sorghum">Sorghum</option>
                  <option value="Groundnut">Groundnut</option>
                  <option value="Cotton">Cotton</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Status</label>
                <select
                  value={filters.status}
                  onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-card text-foreground"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Min. Yield (tons)</label>
                <Input
                  type="number"
                  min="0"
                  step="0.5"
                  value={filters.minYield}
                  onChange={(e) => setFilters({ ...filters, minYield: Number.parseFloat(e.target.value) })}
                  placeholder="0"
                />
              </div>
            </div>

            <div className="text-sm text-muted-foreground">Showing {filteredFarmers.length} farmer(s)</div>
          </div>
        </CardContent>
      </Card>

      {/* Farmers List */}
      <div className="space-y-4">
        {filteredFarmers.length > 0 ? (
          filteredFarmers.map((farmer) => (
            <Card
              key={farmer.id}
              className="fade-in hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => onSelectFarmer?.(farmer.id)}
            >
              <CardContent className="pt-6">
                <div
                  onClick={() => setExpandedFarmer(expandedFarmer === farmer.id ? null : farmer.id)}
                  className="cursor-pointer"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center flex-shrink-0">
                        <Leaf className="w-6 h-6 text-primary-foreground" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-foreground">{farmer.name}</h3>
                        <div className="flex items-center gap-4 mt-2">
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <MapPin className="w-4 h-4" />
                            {farmer.region}
                          </div>
                          <div className="text-sm text-muted-foreground">Farm: {farmer.farmSize} ha</div>
                          <div
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${farmer.status === "active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"}`}
                          >
                            {farmer.status === "active" ? "✓ Active" : "Inactive"}
                          </div>
                        </div>
                        <div className="flex gap-2 mt-3">
                          {farmer.crops.map((crop) => (
                            <span key={crop} className="px-2 py-1 text-xs rounded-lg bg-muted text-foreground">
                              {crop}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-primary">{farmer.yield} tons</p>
                      <p className="text-xs text-muted-foreground">avg yield</p>
                      <ChevronDown
                        className={`w-5 h-5 mt-2 transition-transform ${expandedFarmer === farmer.id ? "rotate-180" : ""}`}
                      />
                    </div>
                  </div>

                  {/* Expanded Details */}
                  {expandedFarmer === farmer.id && (
                    <div className="mt-6 pt-6 border-t border-border space-y-4">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="bg-muted p-3 rounded-lg">
                          <p className="text-xs text-muted-foreground mb-1">Phone</p>
                          <p className="text-sm font-semibold text-foreground">{farmer.phone}</p>
                        </div>
                        <div className="bg-muted p-3 rounded-lg">
                          <p className="text-xs text-muted-foreground mb-1">Email</p>
                          <p className="text-sm font-semibold text-foreground">{farmer.email}</p>
                        </div>
                        <div className="bg-muted p-3 rounded-lg">
                          <p className="text-xs text-muted-foreground mb-1">Join Date</p>
                          <p className="text-sm font-semibold text-foreground">{farmer.joinDate}</p>
                        </div>
                        <div className="bg-muted p-3 rounded-lg">
                          <p className="text-xs text-muted-foreground mb-1">Farmer ID</p>
                          <p className="text-sm font-semibold text-foreground">#{farmer.id.padStart(4, "0")}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card className="fade-in">
            <CardContent className="pt-12 pb-12 text-center">
              <Leaf className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-muted-foreground">No farmers found matching your criteria</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
