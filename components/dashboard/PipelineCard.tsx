import { MessageCircle, Send } from "lucide-react"
import type { MockConversation } from "@/lib/mock-data"
import { ScoreBadge } from "@/components/dashboard/ScoreBadge"

export function PipelineCard({
  conversation,
  onClick
}: {
  conversation: MockConversation
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <p className="font-semibold text-slate-900">{conversation.contact}</p>
        {conversation.channel === "whatsapp" ? (
          <MessageCircle className="h-4 w-4 text-green-500" />
        ) : (
          <Send className="h-4 w-4 text-fuchsia-500" />
        )}
      </div>
      <p className="mt-1 truncate text-sm text-slate-500">{conversation.lastMessage}</p>
      <p className="mt-2 text-right text-xs text-slate-400">{conversation.lastMessageTime}</p>
      <div className="mt-3 flex items-center justify-between gap-2 text-xs text-slate-600">
        <ScoreBadge score={conversation.intentScore} />
        <span>{conversation.conversionProbability}%</span>
        <span>AED {conversation.revenueEstimate}</span>
      </div>
    </button>
  )
}
