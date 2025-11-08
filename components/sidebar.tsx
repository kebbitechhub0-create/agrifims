"use client"

import { BarChart3, Map, TrendingUp, Leaf } from "lucide-react"

interface SidebarProps {
  activeNav: string
  onNavigate: (nav: string) => void
  dashboardView: "cards" | "grid" | "analytics"
  onDashboardViewChange: (view: "cards" | "grid" | "analytics") => void
}

export function Sidebar({ activeNav, onNavigate, dashboardView, onDashboardViewChange }: SidebarProps) {
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "farmers", label: "Farmers Database", icon: Leaf },
    { id: "analytics", label: "Analytics", icon: TrendingUp },
    { id: "regions", label: "Regional Data", icon: Map },
  ]

  return (
    <aside className="w-64 bg-sidebar text-sidebar-foreground border-r border-sidebar-border flex flex-col shadow-lg slide-in">
      {/* Logo Section */}
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
            <Leaf className="w-6 h-6 text-sidebar-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-sidebar-foreground">AgriFIMS</h1>
            <p className="text-xs text-sidebar-foreground/60">Farmer Management</p>
          </div>
        </div>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 px-3 py-6 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                activeNav === item.id
                  ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-md"
                  : "text-sidebar-foreground hover:bg-sidebar-border/50"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          )
        })}
      </nav>

      {/* Dashboard View Options - Only show when on dashboard */}
      {activeNav === "dashboard" && (
        <div className="p-4 border-t border-sidebar-border space-y-2">
          <p className="text-xs font-semibold text-sidebar-foreground/60 uppercase tracking-wider">View Options</p>
          <div className="flex gap-2">
            {(["cards", "grid", "analytics"] as const).map((view) => (
              <button
                key={view}
                onClick={() => onDashboardViewChange(view)}
                className={`flex-1 px-2 py-2 text-xs rounded transition-all capitalize ${
                  dashboardView === view
                    ? "bg-sidebar-accent text-sidebar-accent-foreground font-semibold"
                    : "bg-sidebar-border/50 text-sidebar-foreground/70 hover:bg-sidebar-border"
                }`}
              >
                {view}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-border text-center text-xs text-sidebar-foreground/60">
        <p>© 2025 AgriFIMS</p>
      </div>
    </aside>
  )
}
