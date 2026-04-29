"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { PageLoader } from "@/components/ui/PageLoader"
import { useToast } from "@/components/ui/ToastProvider"

const industries = [
  "Beauty & Wellness",
  "Healthcare & Clinics",
  "Real Estate",
  "Cleaning & Home Services",
  "F&B / Restaurants",
  "Legal & Consulting",
  "Automotive",
  "Education",
  "Other"
]

export default function ProfileStepPage() {
  const router = useRouter()
  const { showToast } = useToast()

  const onContinue = () => {
    showToast("Business profile saved")
    router.push("/onboarding/step/whatsapp")
  }

  return (
    <PageLoader>
      <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Tell us about your business</h1>
          <p className="mt-1 text-sm text-slate-500">
            This helps our AI understand what a good lead looks like for you.
          </p>
        </div>
        <div className="space-y-4">
          <label className="block space-y-1 text-sm">
            <span className="text-slate-600">Business Name</span>
            <Input placeholder="e.g. Lina Beauty Salon" />
          </label>
          <label className="block space-y-1 text-sm">
            <span className="text-slate-600">Industry</span>
            <select className="h-11 w-full rounded-lg border border-slate-200 px-3 text-sm text-slate-700 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-100">
              {industries.map((industry) => (
                <option key={industry}>{industry}</option>
              ))}
            </select>
          </label>
          <label className="block space-y-1 text-sm">
            <span className="text-slate-600">Primary Goal</span>
            <Input placeholder="e.g. Book more in-person appointments" />
          </label>
          <label className="block space-y-1 text-sm">
            <span className="text-slate-600">What does a HOT lead look like?</span>
            <textarea
              rows={3}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-100"
              placeholder="e.g. Customer asks about availability for a specific date..."
            />
          </label>
          <label className="block space-y-1 text-sm">
            <span className="text-slate-600">What does a CONVERTED lead look like?</span>
            <textarea
              rows={3}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-100"
              placeholder="e.g. Customer confirms an appointment..."
            />
          </label>
          <label className="block space-y-1 text-sm">
            <span className="text-slate-600">Average deal value (AED)</span>
            <Input type="number" placeholder="e.g. 350" />
          </label>
        </div>
        <div className="rounded-xl border-l-4 border-sky-500 bg-sky-50 p-4 text-sm text-sky-800">
          This information trains your AI scoring model. You can update it anytime in Settings.
        </div>
        <Button className="w-full" onClick={onContinue}>
          Continue →
        </Button>
      </div>
    </PageLoader>
  )
}
