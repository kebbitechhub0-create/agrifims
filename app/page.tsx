"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { DashboardView } from "@/components/dashboard-view"
import { FarmersDatabase } from "@/components/farmers-database"
import { Analytics } from "@/components/analytics"
import { RegionalPanel } from "@/components/regional-panel"
import { FarmerDetails } from "@/components/farmer-details"

type NavigationItem = "dashboard" | "farmers" | "analytics" | "regions"

export default function Home() {
  const [activeNav, setActiveNav] = useState<NavigationItem>("dashboard")
  const [dashboardView, setDashboardView] = useState<"cards" | "grid" | "analytics">("cards")
  const [selectedRegion, setSelectedRegion] = useState<"sokoto" | "katsina" | "all">("all")
  const [selectedFarmerId, setSelectedFarmerId] = useState<string | null>(null)

  const renderContent = () => {
    if (selectedFarmerId) {
      return <FarmerDetails farmerId={selectedFarmerId} onBack={() => setSelectedFarmerId(null)} />
    }

    switch (activeNav) {
      case "dashboard":
        return <DashboardView view={dashboardView} region={selectedRegion} />
      case "farmers":
        return <FarmersDatabase region={selectedRegion} onSelectFarmer={setSelectedFarmerId} />
      case "analytics":
        // @ts-ignore: Analytics component doesn't declare props for 'region' yet
        return <Analytics region={selectedRegion} />
      case "regions":
        return <RegionalPanel selectedRegion={selectedRegion} onSelectRegion={setSelectedRegion} />
      default:
        return <DashboardView view={dashboardView} region={selectedRegion} />
    }
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar
        activeNav={activeNav}
        onNavigate={(nav: string) => setActiveNav(nav as NavigationItem)}
        dashboardView={dashboardView}
        onDashboardViewChange={setDashboardView}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header selectedRegion={selectedRegion} onRegionChange={setSelectedRegion} />
        <main className="flex-1 overflow-auto">{renderContent()}</main>
      </div>
    </div>
  )
}
