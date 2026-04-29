"use client"

import { Lock } from "lucide-react"
import { useState } from "react"
import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"

type Step = "login" | "account"

export function InstagramModal({
  onClose,
  onGrant
}: {
  onClose: () => void
  onGrant: () => void
}) {
  const [step, setStep] = useState<Step>("login")

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
      <div className="w-full max-w-[480px] rounded-xl bg-white shadow-2xl">
        <div className="flex items-center gap-2 rounded-t-xl border-b border-slate-200 px-4 py-2 text-xs text-slate-500">
          <Lock className="h-3 w-3" />
          <span className="font-mono">facebook.com</span>
        </div>
        <div className="space-y-4 p-5">
          {step === "login" && (
            <>
              <p className="text-xl font-bold text-blue-600">meta</p>
              <h3 className="text-lg font-semibold">Log in to connect Instagram</h3>
              <p className="text-sm text-slate-500">Metriant is requesting access to your Instagram messages</p>
              <Input defaultValue="owner@linasalon.ae" />
              <Input defaultValue="••••••••" />
              <Button onClick={() => window.setTimeout(() => setStep("account"), 800)} className="w-full">
                Continue
              </Button>
            </>
          )}
          {step === "account" && (
            <>
              <h3 className="text-lg font-semibold">Which Instagram account do you want to connect?</h3>
              <div className="space-y-3">
                <div className="rounded-xl border-2 border-sky-500 p-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-500 to-orange-400 text-sm font-semibold text-white">
                      LS
                    </div>
                    <div>
                      <p className="font-medium">@linasalon.ae</p>
                      <div className="flex items-center gap-2">
                        <Badge variant="success">Business Account</Badge>
                        <span className="text-xs text-sky-700">Linked to: Lina Beauty Salon Page</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 opacity-70">
                  <p className="font-medium">@lina.personal</p>
                  <div className="mt-1">
                    <Badge variant="muted">Personal Account</Badge>
                  </div>
                  <p className="mt-1 text-xs text-red-600">
                    Cannot connect — Personal accounts are not supported
                  </p>
                </div>
              </div>
              <Button className="w-full" onClick={() => onGrant()}>
                Grant Access
              </Button>
            </>
          )}
          <button type="button" className="w-full text-xs text-slate-400" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}
