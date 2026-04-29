"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/Button"
import { PageLoader } from "@/components/ui/PageLoader"

export default function DoneStepPage() {
  const router = useRouter()

  return (
    <PageLoader>
      <div className="-mt-6 flex min-h-[75vh] flex-col items-center justify-center rounded-xl bg-slate-900 p-8 text-center text-white">
        <div className="text-6xl">✅</div>
        <h1 className="mt-4 text-4xl font-bold">You&apos;re all set, Lina!</h1>
        <p className="mt-2 text-slate-400">Metriant is already scoring your conversations.</p>
        <div className="mt-8 grid w-full max-w-2xl gap-3 md:grid-cols-3">
          <div className="rounded-xl bg-slate-800 p-4">
            <p className="text-2xl font-bold">1,840</p>
            <p className="text-sm text-slate-300">Conversations imported</p>
          </div>
          <div className="rounded-xl bg-slate-800 p-4">
            <p className="text-2xl font-bold">247</p>
            <p className="text-sm text-slate-300">Contacts synced</p>
          </div>
          <div className="rounded-xl bg-slate-800 p-4">
            <p className="text-2xl font-bold">~3 min</p>
            <p className="text-sm text-slate-300">Until first AI scores</p>
          </div>
        </div>
        <Button className="mt-8 w-full max-w-sm" onClick={() => router.push("/dashboard/pipeline")}>
          Open my dashboard →
        </Button>
        <p className="mt-4 text-sm text-slate-400">
          You can add more WhatsApp numbers or Instagram accounts later in Settings.
        </p>
      </div>
    </PageLoader>
  )
}
