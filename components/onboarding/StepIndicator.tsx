"use client"

import { Check } from "lucide-react"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const steps = ["Business Profile", "WhatsApp", "Instagram", "Done"]

function mapPathToStep(pathname: string) {
  if (pathname.includes("/profile")) return 1
  if (pathname.includes("/whatsapp")) return 2
  if (pathname.includes("/instagram")) return 3
  if (pathname.includes("/done")) return 4
  return 1
}

export function StepIndicator() {
  const pathname = usePathname()
  if (pathname.includes("/done")) return null
  const currentStep = mapPathToStep(pathname)

  return (
    <div className="mb-8 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        {steps.map((step, index) => {
          const stepNumber = index + 1
          const completed = stepNumber < currentStep
          const active = stepNumber === currentStep

          return (
            <div key={step} className="flex flex-1 items-center">
              <div className="flex flex-col items-center gap-2">
                <div
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-full border text-xs font-semibold",
                    completed && "border-sky-500 bg-sky-500 text-white",
                    active && "border-sky-500 text-sky-600 ring-2 ring-sky-100",
                    !completed && !active && "border-slate-300 text-slate-400"
                  )}
                >
                  {completed ? <Check className="h-4 w-4" /> : stepNumber}
                </div>
                <span className="text-center text-[11px] text-slate-500">{step}</span>
              </div>
              {stepNumber !== steps.length && (
                <div className="mx-2 h-[2px] flex-1 rounded bg-slate-200">
                  <div
                    className={cn("h-full rounded bg-sky-500", stepNumber < currentStep ? "w-full" : "w-0")}
                  />
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
