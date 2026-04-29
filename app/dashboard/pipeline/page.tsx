"use client"

import { useMemo, useState } from "react"
import { PipelineCard } from "@/components/dashboard/PipelineCard"
import { ScoreBadge } from "@/components/dashboard/ScoreBadge"
import { Button } from "@/components/ui/Button"
import { PageLoader } from "@/components/ui/PageLoader"
import { mockConversations, type MockConversation } from "@/lib/mock-data"
import { useToast } from "@/components/ui/ToastProvider"
import { cn } from "@/lib/utils"

const columns: Array<{ tier: MockConversation["tier"]; title: string; color: string }> = [
  { tier: "hot", title: "Hot Leads", color: "text-red-500" },
  { tier: "warm", title: "Warm Leads", color: "text-amber-500" },
  { tier: "cold", title: "Cold Leads", color: "text-sky-500" },
  { tier: "closed", title: "Closed", color: "text-slate-500" }
]

const thread = [
  { side: "left", text: "Hi, do you have bridal package availability this weekend?" },
  { side: "right", text: "Yes, we have two slots available. Would you like Friday or Saturday?" },
  { side: "left", text: "Saturday afternoon works. Can you confirm pricing?" },
  { side: "right", text: "Absolutely. I can share package options and secure the booking now." }
]

export default function PipelinePage() {
  const { showToast } = useToast()
  const [channel, setChannel] = useState("all")
  const [tier, setTier] = useState("all")
  const [selected, setSelected] = useState<MockConversation | null>(null)
  const [showTierFix, setShowTierFix] = useState(false)

  const filtered = useMemo(() => {
    return mockConversations.filter((item) => {
      const channelMatch = channel === "all" || item.channel === channel
      const tierMatch = tier === "all" || item.tier === tier
      return channelMatch && tierMatch
    })
  }, [channel, tier])

  const grouped = useMemo(
    () => ({
      hot: filtered.filter((item) => item.tier === "hot"),
      warm: filtered.filter((item) => item.tier === "warm"),
      cold: filtered.filter((item) => item.tier === "cold"),
      closed: filtered.filter((item) => item.tier === "closed")
    }),
    [filtered]
  )

  return (
    <PageLoader>
      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-slate-900">Lead Pipeline</h1>
          <p className="text-slate-500">Conversations scored by AI, ranked by intent</p>
          <div className="flex flex-wrap gap-3">
            <select
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
              value={channel}
              onChange={(e) => setChannel(e.target.value)}
            >
              <option value="all">Channel: All</option>
              <option value="whatsapp">WhatsApp</option>
              <option value="instagram">Instagram</option>
            </select>
            <select
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
              value={tier}
              onChange={(e) => setTier(e.target.value)}
            >
              <option value="all">Tier: All</option>
              <option value="hot">Hot</option>
              <option value="warm">Warm</option>
              <option value="cold">Cold</option>
              <option value="closed">Dead</option>
            </select>
            <select className="rounded-lg border border-slate-200 px-3 py-2 text-sm">
              <option>Sort: Last message ▾</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <div className="grid min-w-[980px] grid-cols-4 gap-4">
            {columns.map((column) => (
              <div key={column.tier} className="rounded-xl bg-slate-50 p-3">
                <h2 className={cn("mb-3 font-semibold", column.color)}>
                  {column.title} ({grouped[column.tier].length})
                </h2>
                <div className="space-y-3">
                  {grouped[column.tier].map((conversation) => (
                    <PipelineCard
                      key={conversation.id}
                      conversation={conversation}
                      onClick={() => {
                        setSelected(conversation)
                        setShowTierFix(false)
                      }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className={cn(
            "fixed inset-y-0 right-0 z-40 w-[400px] border-l border-slate-200 bg-white p-5 shadow-2xl transition-all duration-300",
            selected ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
          )}
        >
          {selected && (
            <div className="flex h-full flex-col">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-semibold">{selected.contact}</h3>
                  <p className="text-xs text-slate-500">
                    {selected.channel} • Last active {selected.lastMessageTime}
                  </p>
                </div>
                <button onClick={() => setSelected(null)} className="text-sm text-slate-400">
                  Close
                </button>
              </div>

              <div className="mt-4 flex-1 space-y-2 overflow-y-auto rounded-xl bg-slate-50 p-3">
                {thread.map((item, index) => (
                  <div
                    key={index}
                    className={cn(
                      "max-w-[85%] rounded-xl p-2 text-sm",
                      item.side === "left" ? "bg-white text-slate-700" : "ml-auto bg-sky-500 text-white"
                    )}
                  >
                    {item.text}
                  </div>
                ))}

                <div className="rounded-xl bg-white p-3">
                  <p className="text-sm font-medium">AI Scoring</p>
                  <div className="mt-2 space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span>Intent Score</span>
                      <ScoreBadge score={selected.intentScore} />
                    </div>
                    <div className="h-2 rounded-full bg-slate-200">
                      <div className="h-full rounded-full bg-sky-500" style={{ width: `${selected.intentScore * 10}%` }} />
                    </div>
                    <p>Conversion Probability: {selected.conversionProbability}%</p>
                    <div className="h-2 rounded-full bg-slate-200">
                      <div className="h-full rounded-full bg-green-500" style={{ width: `${selected.conversionProbability}%` }} />
                    </div>
                    <p>Revenue Estimate: AED {selected.revenueEstimate}</p>
                    <div className="rounded-lg bg-slate-100 p-2 text-xs text-slate-600">{selected.rationale}</div>
                    <div className="flex flex-wrap gap-2">
                      <button className="rounded-full border border-slate-200 px-2 py-1 text-xs">
                        Follow up: Share package details
                      </button>
                      <button className="rounded-full border border-slate-200 px-2 py-1 text-xs">
                        Follow up: Offer limited slot
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-sm">
                <p>Was this score accurate?</p>
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1 border-green-300 text-green-700">
                    ✓ Yes, correct
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1 border-red-300 text-red-700"
                    onClick={() => setShowTierFix((prev) => !prev)}
                  >
                    ✗ No, fix it
                  </Button>
                </div>
                {showTierFix && (
                  <div className="grid grid-cols-2 gap-2">
                    {["Hot", "Warm", "Cold", "Dead"].map((item) => (
                      <button
                        key={item}
                        className="rounded-lg border border-slate-200 px-2 py-1 text-xs hover:bg-slate-50"
                        onClick={() => showToast("Feedback saved. AI will learn from this.")}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </PageLoader>
  )
}
