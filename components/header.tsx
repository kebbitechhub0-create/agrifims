"use client"

import { Bell, Settings } from "lucide-react"

interface HeaderProps {
  selectedRegion: "sokoto" | "katsina" | "all"
  onRegionChange: (region: "sokoto" | "katsina" | "all") => void
}

export function Header({ selectedRegion, onRegionChange }: HeaderProps) {
  const regions = [
    { id: "all", label: "All Regions", icon: "🌍" },
    { id: "sokoto", label: "Sokoto State", icon: "🏜️" },
    { id: "katsina", label: "Katsina State", icon: "🌾" },
  ] as const

  return (
    <header className="h-20 bg-card border-b border-border shadow-sm flex items-center justify-between px-8 fade-in">
      <div className="flex items-center gap-4">
        <h2 className="text-2xl font-bold text-foreground">AgriFIMS</h2>
        <div className="flex gap-2">
          {regions.map((region) => (
            <button
              key={region.id}
              onClick={() => onRegionChange(region.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                selectedRegion === region.id
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "bg-muted text-foreground hover:bg-muted/80"
              }`}
            >
              <span>{region.icon}</span>
              <span className="text-sm">{region.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-muted rounded-lg transition-colors text-foreground">
          <Bell className="w-5 h-5" />
        </button>
        <button className="p-2 hover:bg-muted rounded-lg transition-colors text-foreground">
          <Settings className="w-5 h-5" />
        </button>
      </div>
    </header>
  )
}
