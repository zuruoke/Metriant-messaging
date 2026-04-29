"use client"

import { AlertTriangle, CheckCircle2 } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { InstagramModal } from "@/components/onboarding/InstagramModal"
import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { PageLoader } from "@/components/ui/PageLoader"
import { Spinner } from "@/components/ui/Spinner"

type InstagramState =
  | "idle"
  | "checking"
  | "no-page"
  | "personal-account"
  | "modal-open"
  | "connecting"
  | "connected"

export default function InstagramStepPage() {
  const router = useRouter()
  const [state, setState] = useState<InstagramState>("idle")
  const [showHelp, setShowHelp] = useState(false)

  const beginConnect = () => {
    setState("checking")
    window.setTimeout(() => setState("modal-open"), 1500)
  }

  return (
    <PageLoader>
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Connect your Instagram Business account</h1>
          <p className="text-sm text-slate-500">
            Metriant will read your Instagram DMs to score leads from both channels in one place.
          </p>
        </div>

        {(state === "idle" || state === "personal-account") && (
          <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold">Instagram Business</h2>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>✓ Instagram Business or Creator account (not Personal)</li>
              <li>✓ Linked to a Facebook Page</li>
              <li>✓ Admin access to both</li>
            </ul>
            <Button variant="gradient" className="w-full" onClick={beginConnect}>
              Connect Instagram
            </Button>
            <button
              type="button"
              className="text-sm text-slate-500 underline"
              onClick={() => setShowHelp((p) => !p)}
            >
              Don&apos;t have a Business account?
            </button>
            {showHelp && (
              <div className="rounded-lg border border-slate-200 p-3 text-sm text-slate-600">
                <p>
                  Switch for free: Instagram app → Profile → ☰ Menu → Settings → Account → Switch to Professional
                  Account
                </p>
                <p className="mt-2">Takes 2 minutes. You keep all followers, posts, and DMs.</p>
              </div>
            )}
            <button className="text-xs text-amber-600 underline" onClick={() => setState("no-page")}>
              I have no Facebook Page
            </button>
          </div>
        )}

        {state === "checking" && (
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <Spinner />
            <p className="mt-3 text-sm text-slate-600">Checking your Instagram account type...</p>
          </div>
        )}

        {state === "connecting" && (
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <Spinner />
            <p className="mt-3 text-sm text-slate-600">Granting Metriant access to your Instagram DMs...</p>
          </div>
        )}

        {state === "connected" && (
          <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="text-center">
              <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                <CheckCircle2 className="h-10 w-10 text-green-600" />
              </div>
              <h2 className="text-xl font-semibold">Instagram Connected!</h2>
              <p className="text-sm text-slate-500">
                Metriant is now subscribed to your Instagram DMs in real time.
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Badge>@linasalon.ae</Badge>
              <Badge variant="success">Business Account</Badge>
              <Badge variant="success">Active</Badge>
            </div>
            <p className="text-sm text-slate-600">
              New DMs will appear in your Metriant pipeline within seconds. Historical Instagram DMs are not
              available — only new messages going forward.
            </p>
            <Button className="w-full" onClick={() => router.push("/onboarding/step/done")}>
              Finish setup →
            </Button>
            <button type="button" className="w-full text-sm text-slate-400">
              Skip for now
            </button>
          </div>
        )}

        {state === "no-page" && (
          <div className="space-y-3 rounded-xl border border-amber-200 bg-amber-50 p-5">
            <p className="flex items-center gap-2 font-semibold text-amber-900">
              <AlertTriangle className="h-4 w-4" />
              Your Instagram Business account needs a Facebook Page
            </p>
            <ol className="list-decimal space-y-1 pl-5 text-sm text-amber-900">
              <li>Go to business.facebook.com</li>
              <li>Create a new Page (2 minutes — business name, category, photo)</li>
              <li>In Instagram: Settings &gt; Account &gt; Linked Accounts &gt; Facebook</li>
            </ol>
            <p className="text-sm text-amber-800">Once linked, click &quot;Try Again&quot; below</p>
            <Button className="w-full" onClick={() => setState("idle")}>
              Try Again
            </Button>
          </div>
        )}

        {state === "modal-open" && (
          <InstagramModal
            onClose={() => setState("idle")}
            onGrant={() => {
              setState("connecting")
              window.setTimeout(() => setState("connected"), 1500)
            }}
          />
        )}
      </div>
    </PageLoader>
  )
}
