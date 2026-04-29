export interface MockConversation {
  id: string
  contact: string
  channel: "whatsapp" | "instagram"
  tier: "hot" | "warm" | "cold" | "closed"
  intentScore: number
  conversionProbability: number
  revenueEstimate: number
  lastMessage: string
  lastMessageTime: string
  rationale: string
}

export const mockConversations: MockConversation[] = [
  { id: "1", contact: "Fatima Al Rashidi", channel: "whatsapp", tier: "hot", intentScore: 9, conversionProbability: 88, revenueEstimate: 1400, lastMessage: "Can I book the bridal package for Friday evening?", lastMessageTime: "2 min ago", rationale: "Asked for specific package and date with urgency." },
  { id: "2", contact: "Sara Mohammed", channel: "instagram", tier: "hot", intentScore: 8, conversionProbability: 81, revenueEstimate: 980, lastMessage: "Do you have availability for keratin treatment tomorrow?", lastMessageTime: "6 min ago", rationale: "Strong intent with near-term scheduling question." },
  { id: "3", contact: "Ahmed K.", channel: "whatsapp", tier: "hot", intentScore: 8, conversionProbability: 77, revenueEstimate: 1200, lastMessage: "Please send the full bridal package pricing.", lastMessageTime: "11 min ago", rationale: "Pricing request for high-value service indicates buying stage." },
  { id: "4", contact: "Noor Al Mazrouei", channel: "instagram", tier: "warm", intentScore: 7, conversionProbability: 64, revenueEstimate: 620, lastMessage: "What is included in your hair treatment plan?", lastMessageTime: "20 min ago", rationale: "Service clarification with medium purchase readiness." },
  { id: "5", contact: "Mariam Jaber", channel: "whatsapp", tier: "warm", intentScore: 6, conversionProbability: 58, revenueEstimate: 430, lastMessage: "Can you share nail appointment timings this weekend?", lastMessageTime: "39 min ago", rationale: "Timing inquiry suggests moderate commitment." },
  { id: "6", contact: "Reem Al Hashmi", channel: "instagram", tier: "warm", intentScore: 6, conversionProbability: 52, revenueEstimate: 540, lastMessage: "Is your lash extension offer still running?", lastMessageTime: "1 hr ago", rationale: "Offer-based interest; needs follow-up to convert." },
  { id: "7", contact: "Huda Al Nuaimi", channel: "whatsapp", tier: "warm", intentScore: 5, conversionProbability: 48, revenueEstimate: 350, lastMessage: "How long does the treatment take?", lastMessageTime: "1 hr ago", rationale: "General service question, not yet ready to book." },
  { id: "8", contact: "Aisha Al Ketbi", channel: "instagram", tier: "warm", intentScore: 5, conversionProbability: 45, revenueEstimate: 390, lastMessage: "Can I do both manicure and pedicure together?", lastMessageTime: "2 hrs ago", rationale: "Bundled service interest but no schedule confirmation." },
  { id: "9", contact: "Salma Farooq", channel: "whatsapp", tier: "cold", intentScore: 4, conversionProbability: 32, revenueEstimate: 220, lastMessage: "Where are you located in Dubai?", lastMessageTime: "2 hrs ago", rationale: "Discovery stage question without service commitment." },
  { id: "10", contact: "Yasmin Adel", channel: "instagram", tier: "cold", intentScore: 4, conversionProbability: 27, revenueEstimate: 250, lastMessage: "Do you handle curly hair treatments?", lastMessageTime: "3 hrs ago", rationale: "Qualification question, early funnel behavior." },
  { id: "11", contact: "Layla Al Suwaidi", channel: "whatsapp", tier: "cold", intentScore: 3, conversionProbability: 22, revenueEstimate: 300, lastMessage: "Can you send your service menu?", lastMessageTime: "4 hrs ago", rationale: "Broad menu request with weak immediacy signals." },
  { id: "12", contact: "Nadia Rahman", channel: "instagram", tier: "cold", intentScore: 3, conversionProbability: 20, revenueEstimate: 180, lastMessage: "What are your weekday opening hours?", lastMessageTime: "5 hrs ago", rationale: "Operational inquiry only; no booking cue yet." },
  { id: "13", contact: "Omar Al Falasi", channel: "whatsapp", tier: "cold", intentScore: 2, conversionProbability: 15, revenueEstimate: 200, lastMessage: "Do you have parking?", lastMessageTime: "6 hrs ago", rationale: "Low-intent logistical question." },
  { id: "14", contact: "Hanan Saleh", channel: "instagram", tier: "closed", intentScore: 1, conversionProbability: 5, revenueEstimate: 0, lastMessage: "Thanks, I already booked elsewhere.", lastMessageTime: "1 day ago", rationale: "Explicitly lost lead." },
  { id: "15", contact: "Rasha Ismail", channel: "whatsapp", tier: "closed", intentScore: 0, conversionProbability: 2, revenueEstimate: 0, lastMessage: "Please stop messaging this number.", lastMessageTime: "2 days ago", rationale: "Conversation closed with opt-out signal." },
  { id: "16", contact: "Dina Abbas", channel: "instagram", tier: "closed", intentScore: 1, conversionProbability: 7, revenueEstimate: 0, lastMessage: "I postponed this plan for next month.", lastMessageTime: "3 days ago", rationale: "Deferred purchase outside immediate window." }
]
