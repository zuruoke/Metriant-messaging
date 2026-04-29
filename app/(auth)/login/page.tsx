"use client"

import { CheckCircle2 } from "lucide-react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { PageLoader } from "@/components/ui/PageLoader"
import { useToast } from "@/components/ui/ToastProvider"

export default function LoginPage() {
  const router = useRouter()
  const { showToast } = useToast()

  const goToProfile = () => {
    showToast("Google sign-in successful")
    router.push("/onboarding/step/profile")
  }

  return (
    <PageLoader>
      <div className="grid min-h-screen md:grid-cols-2">
        <section className="hidden bg-slate-900 p-10 text-white md:flex md:flex-col md:justify-center">
          <div className="max-w-md space-y-8">
            <div className="flex items-center gap-3">
              <span className="h-10 w-10 rounded-full bg-sky-500" />
              <h1 className="text-3xl font-bold">Metriant</h1>
            </div>
            <p className="text-xl font-medium text-slate-100">
              Know which conversations become customers. Before your competitors do.
            </p>
            <ul className="space-y-3 text-slate-200">
              {[
                "Connect WhatsApp & Instagram in minutes",
                "AI scores every lead automatically",
                "Live pipeline for your whole team"
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-sky-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="flex items-center justify-center bg-white p-6">
          <div className="w-full max-w-md rounded-xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900">Create your free account</h2>
            <p className="mt-1 text-sm text-slate-500">14-day free trial. No credit card required.</p>
            <div className="mt-6 space-y-4">
              <Button variant="outline" className="w-full" onClick={goToProfile}>
                <span className="mr-2 text-lg font-bold text-sky-500">G</span>
                Continue with Google
              </Button>
              <div className="flex items-center gap-3 text-sm text-slate-400">
                <span className="h-px flex-1 bg-slate-200" />
                or
                <span className="h-px flex-1 bg-slate-200" />
              </div>
              <label className="space-y-1 text-sm">
                <span className="text-slate-600">Work email</span>
                <Input placeholder="you@company.com" />
              </label>
              <label className="space-y-1 text-sm">
                <span className="text-slate-600">Password</span>
                <Input type="password" placeholder="••••••••" />
              </label>
              <Button className="w-full" onClick={goToProfile}>
                Create account
              </Button>
              <p className="text-center text-sm text-slate-500">
                Already have an account? <span className="text-sky-600">Sign in</span>
              </p>
            </div>
          </div>
        </section>
      </div>
    </PageLoader>
  )
}
