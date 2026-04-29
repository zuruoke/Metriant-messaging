"use client"

import { CheckCircle2, CircleDot, Copy, MessageSquareText, Smartphone, Touchpad } from "lucide-react"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { WhatsAppModal } from "@/components/onboarding/WhatsAppModal"
import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { PageLoader } from "@/components/ui/PageLoader"
import { Spinner } from "@/components/ui/Spinner"

type WhatsAppState = "idle" | "modal-open" | "connecting" | "verifying" | "syncing" | "connected"

export default function WhatsAppStepPage() {
  const router = useRouter()
  const [state, setState] = useState<WhatsAppState>("idle")
  const [progress, setProgress] = useState(0)
  const [openSetupHelp, setOpenSetupHelp] = useState(false)

  useEffect(() => {
    if (state === "connecting") {
      const timer = window.setTimeout(() => setState("verifying"), 2000)
      return () => window.clearTimeout(timer)
    }
    if (state === "syncing") {
      const interval = window.setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            window.clearInterval(interval)
            setState("connected")
            return 100
          }
          return prev + 5
        })
      }, 200)
      return () => window.clearInterval(interval)
    }
  }, [state])

  const otpBoxes = Array.from({ length: 6 }, (_, index) => (
    <div
      key={index}
      className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 text-slate-400"
    >
      ·
    </div>
  ))

  return (
    <PageLoader>
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Connect your WhatsApp Business account</h1>
          <p className="text-sm text-slate-500">
            Metriant reads your conversations to score leads. We never send, edit, or delete messages.
          </p>
        </div>

        <div className="transition-all duration-300">
          {state === "idle" && (
            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="space-y-1">
                <p className="text-lg font-semibold">🟢 WhatsApp Business</p>
                <p className="text-sm text-slate-500">
                  Connect the WhatsApp Business app on your phone. Your existing chat history will be imported
                  automatically.
                </p>
              </div>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>✓ WhatsApp Business app installed (not regular WhatsApp)</li>
                <li>✓ App version 2.24.17 or higher</li>
                <li>✓ A Facebook account for verification</li>
                <li>✓ Your business phone number ready</li>
              </ul>
              <Button className="w-full" onClick={() => setState("modal-open")}>
                Connect WhatsApp
              </Button>
              <button
                type="button"
                onClick={() => setOpenSetupHelp((prev) => !prev)}
                className="text-sm text-slate-500 underline"
              >
                What if I&apos;m using a different setup?
              </button>
              {openSetupHelp && (
                <div className="space-y-3 rounded-xl border border-slate-200 p-4 text-sm">
                  <div className="flex items-center justify-between">
                    <p>I use regular WhatsApp (not Business)</p>
                    <Badge variant="warning">Not Supported</Badge>
                  </div>
                  <p className="text-slate-500">Download the free WhatsApp Business app first, then return here.</p>
                  <div className="flex items-center justify-between">
                    <p>My number is already on the Cloud API</p>
                    <Badge variant="info">Different flow</Badge>
                  </div>
                  <p className="text-slate-500">Select your existing WABA during the connection popup.</p>
                  <div className="flex items-center justify-between">
                    <p>My business number is on personal WhatsApp</p>
                    <Badge variant="warning">Migration needed</Badge>
                  </div>
                  <p className="text-slate-500">WhatsApp will guide you through migrating your number.</p>
                </div>
              )}
            </div>
          )}

          {state === "connecting" && (
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <Spinner />
            </div>
          )}

          {state === "verifying" && (
            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="space-y-3 text-sm text-slate-700">
                <p className="flex items-center gap-2">
                  <Smartphone className="h-4 w-4 text-sky-500" />1. Open your WhatsApp Business app on your phone
                </p>
                <p className="flex items-center gap-2">
                  <MessageSquareText className="h-4 w-4 text-sky-500" />
                  2. You&apos;ll see a message from Facebook Business
                </p>
                <p className="flex items-center gap-2">
                  <Touchpad className="h-4 w-4 text-sky-500" />
                  3. Tap &quot;Connect to Business Platform&quot;
                </p>
                <p className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-sky-500" />
                  4. Tap &quot;Confirm&quot; to share your chat history
                </p>
                <p className="flex items-center gap-2">
                  <Copy className="h-4 w-4 text-sky-500" />
                  5. Copy the code and paste it below
                </p>
              </div>
              <div className="flex gap-2">{otpBoxes}</div>
              <Button
                className="w-full"
                onClick={() =>
                  window.setTimeout(() => {
                    setProgress(0)
                    setState("syncing")
                  }, 1000)
                }
              >
                Verify & Connect
              </Button>
            </div>
          )}

          {state === "syncing" && (
            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <CircleDot className="h-4 w-4 animate-pulse text-green-500" />
                Importing your conversation history...
              </p>
              <div className="h-3 rounded-full bg-slate-200">
                <div className="h-full animate-pulse rounded-full bg-sky-500" style={{ width: `${progress}%` }} />
              </div>
              <div className="space-y-2 text-sm text-slate-600">
                <p>✓ WhatsApp account connected</p>
                {progress >= 30 && <p>✓ Contacts synced — 247 contacts imported</p>}
                {progress >= 75 && <p>✓ Messages importing — 1,840 conversations found</p>}
              </div>
            </div>
          )}

          {state === "connected" && (
            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="text-center">
                <div className="mx-auto mb-3 flex h-16 w-16 scale-100 items-center justify-center rounded-full bg-green-100 transition-all duration-300">
                  <CheckCircle2 className="h-10 w-10 text-green-600" />
                </div>
                <h2 className="text-xl font-semibold">WhatsApp Connected!</h2>
                <p className="text-sm text-slate-500">1,840 conversations imported. AI scoring will begin shortly.</p>
              </div>
              <div className="flex flex-wrap gap-2 text-sm">
                <Badge>📱 +971 50 123 4567</Badge>
                <Badge variant="success">Active</Badge>
                <Badge variant="info">Last synced: just now</Badge>
              </div>
              <div className="rounded-xl bg-amber-100 p-3 text-sm text-amber-900">
                Keep your WhatsApp Business app open for the next 10 minutes to ensure the full sync completes.
              </div>
              <Button className="w-full" onClick={() => router.push("/onboarding/step/instagram")}>
                Continue to Instagram →
              </Button>
              <button type="button" className="w-full text-sm text-slate-400">
                Skip for now
              </button>
            </div>
          )}
        </div>

        {state === "modal-open" && (
          <WhatsAppModal
            onClose={() => setState("idle")}
            onSendCode={() => {
              setState("connecting")
              setProgress(0)
            }}
          />
        )}
      </div>
    </PageLoader>
  )
}
