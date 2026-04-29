"use client"

import { Lock } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"

type ModalStep = "facebook" | "portfolio" | "phone"

export function WhatsAppModal({
  onClose,
  onSendCode
}: {
  onClose: () => void
  onSendCode: () => void
}) {
  const [step, setStep] = useState<ModalStep>("facebook")

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
      <div className="w-full max-w-[480px] rounded-xl bg-white shadow-2xl">
        <div className="flex items-center gap-2 rounded-t-xl border-b border-slate-200 px-4 py-2 text-xs text-slate-500">
          <Lock className="h-3 w-3" />
          <span className="font-mono">facebook.com</span>
        </div>
        <div className="space-y-4 p-5">
          {step === "facebook" && (
            <>
              <div>
                <p className="text-xl font-bold text-blue-600">meta</p>
                <h3 className="mt-2 text-lg font-semibold">Log in with Facebook</h3>
                <p className="text-sm text-slate-500">
                  Metriant is requesting access to manage your WhatsApp Business account
                </p>
              </div>
              <Input defaultValue="owner@linasalon.ae" />
              <Input defaultValue="••••••••" />
              <Button
                className="w-full bg-blue-600 hover:bg-blue-700"
                onClick={() => window.setTimeout(() => setStep("portfolio"), 1000)}
              >
                Log In
              </Button>
              <p className="text-xs text-slate-500">
                By continuing, you agree to Meta&apos;s Terms of Service and Privacy Policy.
              </p>
            </>
          )}

          {step === "portfolio" && (
            <>
              <h3 className="text-lg font-semibold">Select or create a Business Portfolio</h3>
              <div className="space-y-2">
                <div className="rounded-xl border-2 border-sky-500 p-3">
                  <p className="font-medium">Lina Beauty Salon</p>
                  <p className="text-sm text-slate-500">Already verified</p>
                </div>
                <div className="rounded-xl border border-dashed border-slate-300 p-3 text-sm text-slate-600">
                  + Create new portfolio
                </div>
              </div>
              <Button className="w-full" onClick={() => setStep("phone")}>
                Continue
              </Button>
            </>
          )}

          {step === "phone" && (
            <>
              <h3 className="text-lg font-semibold">Connect your WhatsApp Business number</h3>
              <p className="text-sm text-slate-500">
                Enter the phone number registered in your WhatsApp Business app
              </p>
              <Input defaultValue="🇦🇪 +971 50 123 4567" />
              <div className="rounded-lg bg-sky-50 p-3 text-sm text-sky-800">
                You&apos;ll receive a verification code inside your WhatsApp Business app
              </div>
              <Button className="w-full" onClick={() => onSendCode()}>
                Send code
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
