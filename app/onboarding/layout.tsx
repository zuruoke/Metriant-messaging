import Link from "next/link"
import { StepIndicator } from "@/components/onboarding/StepIndicator"

export default function OnboardingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="fixed inset-x-0 top-0 z-30 border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-6 w-6 rounded-full bg-sky-500" />
            <span className="font-semibold text-slate-900">Metriant</span>
          </div>
          <Link href="/login" className="text-sm text-slate-500 hover:text-slate-700">
            Sign out
          </Link>
        </div>
      </header>
      <main className="mx-auto min-h-screen w-full max-w-[640px] px-4 pb-10 pt-24">
        <StepIndicator />
        {children}
      </main>
    </div>
  )
}
