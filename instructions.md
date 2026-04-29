# Metriant SME Onboarding — AI Code Editor Brief

---

## 🧭 Project Context

You are building a **Next.js frontend mock** for **Metriant** — a multi-tenant messaging intelligence SaaS that lets GCC service businesses (salons, clinics, real estate agents, etc.) connect their WhatsApp Business and Instagram accounts. Metriant reads those conversations and uses AI to score leads, show a live pipeline, and surface analytics.

This mock covers the **full SME onboarding journey** only — from landing on the sign-up page through to a completed dashboard that shows the first conversations loaded. It is a UI mock: no real API calls, no real OAuth. All data is hardcoded or simulated with `setTimeout`.

---

## 🎨 Design Direction

**Aesthetic:** Clean, modern B2B SaaS. Think Linear meets Vercel — dark navy sidebar, white content area, teal/cyan as the primary accent. Professional but not corporate-stiff. Feels like a tool a savvy founder would trust.

**Typography:** Use `Geist` (Next.js default) or import `DM Sans` from Google Fonts for UI, and `DM Mono` for any code/token values.

**Colours:**
```
--navy:      #0F172A   (backgrounds, sidebar)
--navy-mid:  #1E293B   (cards, panels)
--teal:      #0EA5E9   (primary CTA, active states)
--teal-dim:  #0C4A6E   (teal hover backgrounds)
--white:     #FFFFFF
--gray-100:  #F1F5F9
--gray-400:  #94A3B8
--gray-600:  #475569
--green:     #22C55E   (success, connected states)
--amber:     #F59E0B   (warning)
--red:       #EF4444   (error, not supported states)
```

**Component style:** Rounded cards (`rounded-xl`), subtle shadows, thin borders (`border border-slate-200`), smooth transitions (`transition-all duration-200`). Use Tailwind CSS throughout.

---

## 📁 Step 1 — Project Setup

**Instruction to code editor:**

> Scaffold a new Next.js 14+ project using the App Router. Use TypeScript. Use Tailwind CSS. Do NOT install any component library — write all components from scratch using Tailwind utility classes. Install `lucide-react` for icons only.
>
> Create the following folder structure:
>
> ```
> app/
>   (auth)/
>     login/page.tsx
>   (onboarding)/
>     layout.tsx
>     step/
>       profile/page.tsx
>       whatsapp/page.tsx
>       instagram/page.tsx
>       done/page.tsx
>   (dashboard)/
>     layout.tsx
>     pipeline/page.tsx
>   page.tsx              ← redirects to /login
> components/
>   onboarding/
>     StepIndicator.tsx
>     ConnectWhatsApp.tsx
>     ConnectInstagram.tsx
>     WhatsAppModal.tsx
>     InstagramModal.tsx
>   dashboard/
>     Sidebar.tsx
>     PipelineCard.tsx
>     ScoreBadge.tsx
>   ui/
>     Button.tsx
>     Input.tsx
>     Badge.tsx
>     Spinner.tsx
> lib/
>   mock-data.ts
> ```

---

## 🔐 Step 2 — Login / Sign-Up Page (`/login`)

**Instruction to code editor:**

> Build the login page at `app/(auth)/login/page.tsx`.
>
> **Layout:** Centred split screen. Left half is a dark navy panel (`#0F172A`) with the Metriant logo, a tagline, and 3 feature bullets. Right half is white with the sign-in form.
>
> **Left panel content:**
> - Logo: a teal circle icon + text "Metriant" in white, bold, large
> - Tagline: "Know which conversations become customers. Before your competitors do."
> - 3 bullets with teal checkmark icons:
>   - "Connect WhatsApp & Instagram in minutes"
>   - "AI scores every lead automatically"
>   - "Live pipeline for your whole team"
>
> **Right panel content:**
> - Heading: "Create your free account"
> - Subheading: "14-day free trial. No credit card required."
> - A single large button: "Continue with Google" — styled with Google's logo (use a simple coloured `G` text or SVG inline), white background, border, full-width, rounded-lg
> - Divider: thin line with "or" text centred
> - Email input field (label: "Work email")
> - Password input field (label: "Password")  
> - Primary CTA button: "Create account" — teal background, white text, full-width
> - Below form: "Already have an account? Sign in"
>
> **Behaviour:** Clicking "Continue with Google" OR "Create account" navigates to `/onboarding/step/profile`. No validation needed — this is a mock.

---

## 🧭 Step 3 — Onboarding Layout (`/onboarding/layout.tsx`)

**Instruction to code editor:**

> Build a shared layout for all onboarding steps at `app/(onboarding)/layout.tsx`.
>
> **Layout structure:**
> - Fixed top navbar: Metriant logo left, "Sign out" link right (grey text, no action needed)
> - Below navbar: centred container max-width 640px, full height
> - `StepIndicator` component sits at the top of this container
> - Children render below it
>
> **`StepIndicator` component** (`components/onboarding/StepIndicator.tsx`):
> - Shows 4 steps horizontally: "Business Profile", "WhatsApp", "Instagram", "Done"
> - Each step has a numbered circle. Completed steps show a teal circle with white checkmark. The current step shows a teal ring with teal number. Future steps show grey ring with grey number.
> - Steps are connected by a thin horizontal line that fills teal as steps complete
> - Accept a `currentStep` prop (1–4) and derive the display from it
> - Read `currentStep` from a simple URL-based approach: check `usePathname()` and map `/profile` → 1, `/whatsapp` → 2, `/instagram` → 3, `/done` → 4

---

## 👤 Step 4 — Onboarding Step 1: Business Profile (`/onboarding/step/profile`)

**Instruction to code editor:**

> Build the Business Profile step at `app/(onboarding)/step/profile/page.tsx`.
>
> **Header:** "Tell us about your business" (h1, bold, dark). Subtext: "This helps our AI understand what a good lead looks like for you."
>
> **Form fields** (all required, but no real validation — mock only):
>
> 1. **Business Name** — text input, placeholder "e.g. Lina Beauty Salon"
> 2. **Industry** — dropdown select with options: Beauty & Wellness, Healthcare & Clinics, Real Estate, Cleaning & Home Services, F&B / Restaurants, Legal & Consulting, Automotive, Education, Other
> 3. **Primary Goal** — text input, placeholder "e.g. Book more in-person appointments"
> 4. **What does a HOT lead look like?** — textarea, 3 rows, placeholder "e.g. Customer asks about availability for a specific date, requests a price list, or mentions a specific service by name"
> 5. **What does a CONVERTED lead look like?** — textarea, 3 rows, placeholder "e.g. Customer confirms an appointment or says yes to a quote"
> 6. **Average deal value (AED)** — number input, placeholder "e.g. 350"
>
> Below the form, an info box (light teal background, teal left border, rounded): "This information trains your AI scoring model. You can update it anytime in Settings."
>
> **CTA:** Full-width teal button "Continue →" — navigates to `/onboarding/step/whatsapp` on click.

---

## 📱 Step 5 — Onboarding Step 2: Connect WhatsApp (`/onboarding/step/whatsapp`)

**Instruction to code editor:**

> Build the WhatsApp connection step at `app/(onboarding)/step/whatsapp/page.tsx`. This is the most important and most complex step. It must show all real-world scenarios clearly.
>
> **Page header:** "Connect your WhatsApp Business account" (h1). Subtext: "Metriant reads your conversations to score leads. We never send, edit, or delete messages."
>
> **State machine:** The page has these states managed with `useState`:
> - `idle` — initial state, showing the connect button
> - `modal-open` — the WhatsApp connect modal is open
> - `connecting` — simulating Meta OAuth (spinner, 2 seconds)
> - `verifying` — simulating the phone verification step
> - `syncing` — simulating the 24-hour historical sync (progress bar ticking up)
> - `connected` — success state
>
> ---
>
> **`idle` state UI:**
>
> Show a card with:
> - WhatsApp green icon (🟢 or a coloured WA icon using CSS) + "WhatsApp Business"
> - Description: "Connect the WhatsApp Business app on your phone. Your existing chat history will be imported automatically."
> - A requirements checklist (static, just visual):
>   - ✓ WhatsApp Business app installed (not regular WhatsApp)
>   - ✓ App version 2.24.17 or higher
>   - ✓ A Facebook account for verification
>   - ✓ Your business phone number ready
> - Large teal CTA button: "Connect WhatsApp" — clicking opens the modal
>
> Below the card, show a collapsible "What if I'm using a different setup?" section. When expanded, show 3 scenario rows:
> - Row 1: "I use regular WhatsApp (not Business)" → orange badge "Not Supported" + text "Download the free WhatsApp Business app first, then return here."
> - Row 2: "My number is already on the Cloud API" → blue badge "Different flow" + text "Select your existing WABA during the connection popup."
> - Row 3: "My business number is on personal WhatsApp" → amber badge "Migration needed" + text "WhatsApp will guide you through migrating your number."
>
> ---
>
> **`WhatsAppModal` component** (`components/onboarding/WhatsAppModal.tsx`):
>
> Build a full-screen overlay modal that simulates Meta's Embedded Signup popup.
>
> Style the modal itself as a white rounded card (max-width 480px, centred), with a dark overlay backdrop. It should look like a browser popup from Meta — add a thin top bar with a padlock icon + "facebook.com" in grey monospace text to simulate a browser chrome.
>
> The modal has internal steps controlled by local state:
>
> **Modal Step A — Facebook Login:**
> - Meta logo (use "meta" in their rounded blue style — just text styled appropriately or a simple blue `f` Facebook icon)
> - Heading: "Log in with Facebook"
> - Subtext: "Metriant is requesting access to manage your WhatsApp Business account"
> - Email input + Password input (prefilled with fake values: `owner@linasalon.ae` / `••••••••`)
> - Blue "Log In" button → advances to Modal Step B after 1s delay (simulating)
> - Fine print: "By continuing, you agree to Meta's Terms of Service and Privacy Policy."
>
> **Modal Step B — Business Portfolio:**
> - Heading: "Select or create a Business Portfolio"
> - Show two options as selectable cards:
>   - Option 1: "Lina Beauty Salon" (pre-existing portfolio) — show a building icon, subtext "Already verified"
>   - Option 2: "+ Create new portfolio" — dashed border card
> - "Lina Beauty Salon" is pre-selected (teal ring)
> - "Continue" button → advances to Modal Step C
>
> **Modal Step C — Phone Number:**
> - Heading: "Connect your WhatsApp Business number"
> - Subtext: "Enter the phone number registered in your WhatsApp Business app"
> - Phone input with country code dropdown (pre-filled: 🇦🇪 +971 50 123 4567)
> - Info box (light blue bg): "You'll receive a verification code inside your WhatsApp Business app"
> - "Send code" button → closes modal, parent page moves to `verifying` state
>
> ---
>
> **`verifying` state UI (back on the main page, modal closed):**
>
> Show a step-by-step instruction card with numbered steps:
> 1. "Open your WhatsApp Business app on your phone" — with phone icon
> 2. "You'll see a message from Facebook Business" — with message bubble icon  
> 3. "Tap 'Connect to Business Platform'" — with tap/click icon
> 4. "Tap 'Confirm' to share your chat history" — with checkmark icon
> 5. "Copy the code and paste it below" — with copy icon
>
> Below: a 6-digit OTP input (6 separate single-character boxes, styled like verification code inputs). Pre-fill with "· · · · · ·" initially.
>
> A "Verify & Connect" teal button. Clicking it (regardless of input) triggers the `syncing` state after a 1-second delay.
>
> ---
>
> **`syncing` state UI:**
>
> Show a progress card:
> - Green pulsing dot + "Importing your conversation history..."
> - Progress bar that animates from 0% to 100% over 4 seconds (use `setInterval` or CSS animation)
> - 3 status lines that appear sequentially:
>   - (immediately) "✓ WhatsApp account connected"
>   - (at 30%) "✓ Contacts synced — 247 contacts imported"
>   - (at 75%) "✓ Messages importing — 1,840 conversations found"
> - After 100%, auto-advance to `connected` state
>
> ---
>
> **`connected` state UI:**
>
> Show a success card:
> - Large green checkmark circle animation (scale in)
> - "WhatsApp Connected!" heading in dark
> - Subtext: "1,840 conversations imported. AI scoring will begin shortly."
> - A summary row: phone number pill (📱 +971 50 123 4567), status badge (green "Active"), sync badge ("Last synced: just now")
>
> Below: a note box (amber background): "Keep your WhatsApp Business app open for the next 10 minutes to ensure the full sync completes."
>
> CTA: "Continue to Instagram →" — navigates to `/onboarding/step/instagram`
> Secondary link: "Skip for now" in grey

---

## 📸 Step 6 — Onboarding Step 3: Connect Instagram (`/onboarding/step/instagram`)

**Instruction to code editor:**

> Build the Instagram connection step at `app/(onboarding)/step/instagram/page.tsx`.
>
> **Page header:** "Connect your Instagram Business account" (h1). Subtext: "Metriant will read your Instagram DMs to score leads from both channels in one place."
>
> **State machine:** `idle` | `checking` | `no-page` | `personal-account` | `modal-open` | `connecting` | `connected`
>
> ---
>
> **`idle` state UI:**
>
> Show a card with:
> - Instagram gradient icon + "Instagram Business"
> - Requirements checklist:
>   - ✓ Instagram Business or Creator account (not Personal)
>   - ✓ Linked to a Facebook Page
>   - ✓ Admin access to both
> - Large gradient button (Instagram pink-to-orange gradient): "Connect Instagram"
>   - On click → moves to `checking` state (1.5 second spinner) → then moves to `modal-open` state
>
> Below the card, a collapsible "Don't have a Business account?" section, expanding to show:
> - "Switch for free: Instagram app → Profile → ☰ Menu → Settings → Account → Switch to Professional Account"
> - "Takes 2 minutes. You keep all followers, posts, and DMs."
>
> ---
>
> **`checking` state:** Show a centred spinner with text "Checking your Instagram account type..."
>
> ---
>
> **`modal-open` state — `InstagramModal` component** (`components/onboarding/InstagramModal.tsx`):
>
> Same browser chrome style as WhatsApp modal (but show "facebook.com" still — Instagram OAuth goes through Meta infrastructure). Max-width 480px white card.
>
> **Modal Step A — Facebook Login:**
> - Meta/Facebook branding
> - "Log in to connect Instagram"
> - Subtext: "Metriant is requesting access to your Instagram messages"
> - Pre-filled email + password fields
> - "Continue" button → Modal Step B after 0.8s
>
> **Modal Step B — Select Instagram Account:**
> - Heading: "Which Instagram account do you want to connect?"
> - Show 2 selectable account cards:
>   - Card 1: A circular avatar (use a gradient circle with initials "LS") + "@linasalon.ae" + "Business Account" badge (green) + "Linked to: Lina Beauty Salon Page" (teal text, small)
>   - Card 2: "@lina.personal" + "Personal Account" badge (grey) + warning icon + "Cannot connect — Personal accounts are not supported" in red small text. This card is greyed out and not selectable.
> - Card 1 is pre-selected (teal ring)
> - "Grant Access" button → closes modal, moves to `connecting` (1.5s) then `connected`
>
> ---
>
> **`connecting` state:** Spinner + "Granting Metriant access to your Instagram DMs..."
>
> ---
>
> **`connected` state:**
>
> Success card:
> - Large green checkmark (same animation as WhatsApp)
> - "Instagram Connected!" heading
> - Subtext: "Metriant is now subscribed to your Instagram DMs in real time."
> - Account row: "@linasalon.ae" + "Business Account" + "Active" badge
> - Note: "New DMs will appear in your Metriant pipeline within seconds. Historical Instagram DMs are not available — only new messages going forward."
>
> CTA: "Finish setup →" → navigates to `/onboarding/step/done`
> Secondary link: "Skip for now"
>
> ---
>
> **Handle the `no-page` scenario** (optional extra state — show if user clicks a "I have no Facebook Page" link in idle state):
>
> Show an inline guided card (no modal):
> - Warning icon, amber background
> - "Your Instagram Business account needs a Facebook Page"
> - 3 numbered steps:
>   1. "Go to business.facebook.com"
>   2. "Create a new Page (2 minutes — business name, category, photo)"
>   3. "In Instagram: Settings > Account > Linked Accounts > Facebook"
> - "Once linked, click 'Try Again' below"
> - "Try Again" button → returns to `idle`

---

## 🎉 Step 7 — Onboarding Step 4: Done (`/onboarding/step/done`)

**Instruction to code editor:**

> Build the completion screen at `app/(onboarding)/step/done/page.tsx`.
>
> **Full-page celebration layout** — centred, navy background, white text. No step indicator needed here (exclude from layout or override).
>
> Content:
> - Large animated emoji or icon: use CSS to animate a sparkle/star or just a large ✅
> - Heading (white, large): "You're all set, Lina!" 
> - Subheading (grey-400): "Metriant is already scoring your conversations."
> - A 3-stat row (white cards with navy bg):
>   - "1,840" + "Conversations imported"
>   - "247" + "Contacts synced"
>   - "~3 min" + "Until first AI scores"
> - CTA button (teal, large): "Open my dashboard →" → navigates to `/dashboard/pipeline`
> - Below: grey small text — "You can add more WhatsApp numbers or Instagram accounts later in Settings."

---

## 📊 Step 8 — Dashboard Layout + Pipeline Page

**Instruction to code editor:**

> Build a minimal dashboard to land on after onboarding completes.
>
> **`app/(dashboard)/layout.tsx`:**
> - Fixed left sidebar (`Sidebar.tsx`) — navy background, 240px wide
> - Sidebar content:
>   - Top: Metriant logo + workspace name "Lina Beauty Salon" in small grey text below
>   - Navigation links with lucide icons:
>     - Pipeline (active — teal highlight)
>     - Analytics
>     - Team
>     - Settings
>   - Bottom: User avatar circle (initials "LO") + "Lina Owner" + "owner" badge
> - Main content area: white, scrollable, `ml-[240px]`
>
> ---
>
> **`app/(dashboard)/pipeline/page.tsx`:**
>
> **Top bar:** "Lead Pipeline" heading + subtitle "Conversations scored by AI, ranked by intent" + a filter bar row (Channel: All | WhatsApp | Instagram dropdown; Tier: All | Hot | Warm | Cold | Dead dropdown; Sort: Last message ▾)
>
> **4-column Kanban board** (horizontal scroll if needed):
> - Column headers with counts:
>   - 🔴 Hot Leads (3) — red/coral header
>   - 🟡 Warm Leads (5) — amber header
>   - 🔵 Cold Leads (8) — blue/slate header
>   - ⚫ Closed (12) — grey header
>
> **Create mock data in `lib/mock-data.ts`** — an array of 16 conversation objects:
> ```typescript
> interface MockConversation {
>   id: string
>   contact: string
>   channel: 'whatsapp' | 'instagram'
>   tier: 'hot' | 'warm' | 'cold' | 'closed'
>   intentScore: number         // 0-10
>   conversionProbability: number  // 0-100
>   revenueEstimate: number     // AED
>   lastMessage: string         // preview text
>   lastMessageTime: string     // e.g. "2 min ago"
>   rationale: string           // AI explanation
> }
> ```
>
> Populate with realistic GCC beauty salon data — Arabic names like "Fatima Al Rashidi", "Sara Mohammed", "Ahmed K.", service mentions like "hair treatment", "bridal package", "nail appointment".
>
> **`PipelineCard` component** (`components/dashboard/PipelineCard.tsx`):
> - White card, rounded-xl, subtle shadow, border
> - Contact name (bold) + channel icon (green WA icon or IG gradient icon, small)
> - Last message preview (grey, truncated to 1 line)
> - Last message time (right-aligned, small grey)
> - Bottom row: `ScoreBadge` (intent score coloured pill) + Conversion % text + AED revenue
> - On hover: slight shadow lift, cursor pointer
> - On click: open a side panel (right drawer) showing the full conversation detail
>
> **`ScoreBadge` component**: coloured pill — red for 8-10, amber for 5-7, blue for 2-4, grey for 0-1. Shows the number + tier label.
>
> **Side panel (conversation detail):** When a card is clicked, a 400px panel slides in from the right:
> - Contact name + channel + last active time
> - A mock conversation thread (alternating left/right bubbles — inbound customer messages left, outbound SME replies right)
>   - Use the `rationale` from mock data and fabricate 4-6 message bubbles
> - AI Scoring section below the thread:
>   - Intent Score: large coloured number + progress bar
>   - Conversion Probability: percentage + progress bar
>   - Revenue Estimate: AED value
>   - Rationale: the rationale text in a light grey box
>   - Suggested Follow-ups: 2 draft reply chips (click to copy)
> - Feedback row at the bottom: "Was this score accurate?" + two buttons: "✓ Yes, correct" (green outline) and "✗ No, fix it" (red outline)
>   - Clicking "No, fix it" shows a dropdown: Hot / Warm / Cold / Dead → clicking any saves with a toast "Feedback saved. AI will learn from this."

---

## ⚙️ Step 9 — Polish & Final Wiring

**Instruction to code editor:**

> Apply the following polish across all pages:
>
> 1. **Loading states:** Every page transition should show a full-page loading spinner for 0.5s (use a `Suspense` boundary or a simple `useEffect` + `useState` loading flag).
>
> 2. **Toast notifications:** Implement a minimal toast system (fixed bottom-right, auto-dismiss after 3s). Trigger toasts for:
>    - "Google sign-in successful" on login
>    - "Business profile saved" on profile step continue
>    - "Feedback saved. AI will learn from this." on pipeline feedback
>
> 3. **Responsive basics:** The onboarding wizard should be readable on mobile (stack the login split-screen vertically on mobile, hide the left panel below md breakpoint). The dashboard does not need to be mobile-optimised.
>
> 4. **`/` root page:** Add a simple `page.tsx` that does `redirect('/login')`.
>
> 5. **Animations:** Use Tailwind's `animate-pulse` on the syncing state progress bar. Use `transition-all duration-300` on the side panel slide-in. Use `opacity-0 → opacity-100` fade transitions between onboarding states (manage with `useState` + a CSS class toggle).
>
> 6. **No external UI libraries** — every component is hand-built with Tailwind. Lucide-react for icons only.
>
> 7. **No real API calls** — all data from `lib/mock-data.ts`. Simulate async with `setTimeout`.
>
> 8. Ensure all `'use client'` directives are at the top of any component that uses `useState`, `useEffect`, or browser APIs.

---

## ✅ Acceptance Checklist

Tell your code editor to verify these before considering the task done:

- [ ] `/login` renders, both buttons navigate to `/onboarding/step/profile`
- [ ] Step indicator shows correct active step on each page
- [ ] Business profile form submits and navigates forward
- [ ] WhatsApp flow walks through all 5 states: idle → modal (3 modal steps) → verifying → syncing (progress bar) → connected
- [ ] Instagram flow walks through: idle → checking → modal (2 modal steps) → connecting → connected
- [ ] Done page shows stats and navigates to `/dashboard/pipeline`
- [ ] Dashboard sidebar renders with nav links
- [ ] Pipeline board shows 4 columns with cards from mock data
- [ ] Clicking a card opens the side panel with conversation detail + AI scores + feedback buttons
- [ ] Feedback buttons show a toast on click