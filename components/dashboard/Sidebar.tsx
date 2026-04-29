import Link from "next/link"
import { BarChart3, Settings, Users, Workflow } from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { label: "Pipeline", href: "/dashboard/pipeline", icon: Workflow, active: true },
  { label: "Analytics", href: "#", icon: BarChart3 },
  { label: "Team", href: "#", icon: Users },
  { label: "Settings", href: "#", icon: Settings }
]

export function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 flex h-screen w-[240px] flex-col justify-between bg-slate-950 p-5 text-white">
      <div>
        <div className="mb-8 flex items-center gap-2">
          <span className="inline-flex h-6 w-6 rounded-full bg-sky-500" />
          <div>
            <p className="font-semibold">Metriant</p>
            <p className="text-xs text-slate-400">Lina Beauty Salon</p>
          </div>
        </div>
        <nav className="space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-300 transition-all duration-200 hover:bg-slate-800",
                item.active && "bg-sky-900/60 text-sky-300"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-900 p-3">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-700 text-sm font-semibold">
            LO
          </div>
          <div>
            <p className="text-sm font-medium">Lina Owner</p>
            <p className="inline-flex rounded-full bg-slate-800 px-2 py-0.5 text-[10px] text-slate-300">
              owner
            </p>
          </div>
        </div>
      </div>
    </aside>
  )
}
