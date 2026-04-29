import { cn } from "@/lib/utils"

export function ScoreBadge({ score }: { score: number }) {
  const tone =
    score >= 8
      ? "bg-red-100 text-red-700"
      : score >= 5
        ? "bg-amber-100 text-amber-800"
        : score >= 2
          ? "bg-sky-100 text-sky-700"
          : "bg-slate-200 text-slate-600"

  const tier = score >= 8 ? "hot" : score >= 5 ? "warm" : score >= 2 ? "cold" : "closed"

  return <span className={cn("rounded-full px-2 py-1 text-xs font-semibold", tone)}>{score}/10 {tier}</span>
}
