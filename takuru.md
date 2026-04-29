# TAKURU — Open Revenue & Brand Intelligence Toolkit
### Technical Specification v0.1

---

## Overview

TAKURU is a loosely coupled, modular sales and growth framework for indie SaaS founders.
Plug any product in. Each module handles one growth job. All modules are independent.
None requires another to function.

**Core principle:** one shared data layer, many independent modules.

---

## Architecture

```
┌─────────────────────────────────────────┐
│              TAKURU CORE                 │
│         (shared event bus +             │
│           product registry)             │
└────────────┬────────────────────────────┘
             │
    ┌────────┴─────────────────────────────────────────┐
    │                                                  │
┌───▼──────┐ ┌─────────┐ ┌──────────┐ ┌───────────┐  ┌──────────┐ ┌──────────┐
│ /SEO     │ │ /SOCIAL │ │  /LEADS  │ │ /FEEDBACK │  │/EXPERIMENTS│ │ /RIVALS  │
└──────────┘ └─────────┘ └──────────┘ └───────────┘  └──────────┘ └──────────┘
```

Each module is an independent node. Modules communicate via the event bus.
A product registers once. All enabled modules activate automatically.

---

## Product Registry

Every product plugged into TAKURU registers a config:

```json
{
  "product_id": "fpl-oracle",
  "name": "FPL Oracle AI",
  "url": "https://fploracle.team",
  "keywords": ["fantasy premier league", "FPL tips", "FPL AI"],
  "competitors": ["fplreview.com", "livefpl.net"],
  "email_list": "fpl-oracle-list",
  "modules_enabled": ["SEO", "SOCIAL", "LEADS", "FEEDBACK", "EXPERIMENTS", "RIVALS"]
}
```

One config. All modules inherit from it.

---

## Modules

---

### TAKURU/SEO

**Job:** get the product found on Google and AI search engines.

**Features:**
- Keyword discovery — pull keywords by topic, volume, difficulty
- Competitor keyword gap — find what competitors rank for that you don't
- AI content generation — produce SEO-optimised pages and blog posts from keyword list
- Programmatic SEO — generate bulk landing pages from a template + data source
- Auto-publish — push generated content to CMS or static site
- Rank tracker — monitor keyword positions over time
- AI SEO — optimise pages for LLM-based search (ChatGPT, Perplexity, Google AI Overviews)
- Backlink monitor — track new and lost backlinks

**Inputs:** product URL, seed keywords, competitor domains
**Outputs:** ranked keyword list, generated content, published pages, rank reports

---

### TAKURU/SOCIAL

**Job:** build audience and distribute product updates without manual effort.

**Features:**
- Build-in-public post generator — turn product updates, metrics, and milestones into post drafts
- Multi-platform formatter — adapt content for Twitter/X, LinkedIn, Reddit
- Scheduler — queue and publish posts at optimal times
- Engagement tracker — monitor likes, reposts, replies, follower growth
- Top post analyser — identify which content formats and topics perform best
- Thread generator — expand a single insight into a full Twitter thread

**Inputs:** product updates, revenue screenshots, feature releases
**Outputs:** scheduled posts, engagement reports, top content insights

---

### TAKURU/LEADS

**Job:** capture visitors, convert them to email subscribers, nurture toward paid.

**Features:**
- Lead capture — embed forms on free tools, landing pages, blog posts
- Email list management — segment by product, source, behaviour
- Drip sequence builder — create automated onboarding and nurture sequences
- Cross-product promotion — introduce subscribers to other products in the portfolio
- Free tool integration — auto-capture emails from any TAKURU-registered free tool
- Broadcast sender — send one-off emails to a segment (launch announcements, updates)

**Inputs:** visitor email, source, product they came from
**Outputs:** segmented lists, active drip sequences, email performance metrics

---

### TAKURU/FEEDBACK

**Job:** continuously listen to users and surface what to fix or build next.

**Features:**
- Feedback aggregator — pull from email replies, Twitter mentions, support inbox, app reviews
- AI theme extractor — cluster feedback into recurring topics automatically
- Complaint tracker — flag the most common pain points with frequency count
- Feature request board — ranked list of user-requested features
- Sentiment monitor — track sentiment trend over time (improving or degrading)
- Mom Test prompt generator — produce non-leading customer interview questions based on current themes

**Inputs:** raw feedback from multiple sources
**Outputs:** themed clusters, ranked complaint list, feature request board, sentiment score

---

### TAKURU/EXPERIMENTS

**Job:** systematically test what works and kill what doesn't.

**Features:**
- A/B test manager — create and track variants for landing pages, CTAs, pricing, email subjects
- Traffic splitter — route visitors to variants automatically
- Conversion tracker — measure signups, upgrades, clicks per variant
- Statistical significance calculator — flag when a result is reliable enough to act on
- Winner deployer — auto-promote winning variant to 100% traffic
- Experiment log — record all past tests, results, and decisions

**Inputs:** page URL or email, variant content, traffic split percentage
**Outputs:** conversion rates per variant, significance score, winner recommendation

---

### TAKURU/RIVALS

**Job:** monitor competitors so you always know what they're doing.

**Features:**
- Competitor keyword tracker — monitor their SEO rankings over time
- Pricing monitor — alert when a competitor changes pricing
- Feature tracker — detect new features from changelog pages or release notes
- Social monitor — track their posting frequency and engagement trends
- Traffic estimator — estimate competitor monthly traffic via SEO tools
- Gap report — weekly summary of opportunities based on competitor weaknesses

**Inputs:** competitor domains registered in product config
**Outputs:** competitor change alerts, keyword gap list, weekly gap report

---

## Shared Event Bus

Modules communicate by emitting and listening to events. No module calls another directly.

| Event | Emitted by | Consumed by |
|-------|-----------|-------------|
| `new_signup` | LEADS | FEEDBACK, EXPERIMENTS |
| `keyword_found` | SEO | RIVALS |
| `competitor_changed` | RIVALS | EXPERIMENTS, SOCIAL |
| `feedback_theme_detected` | FEEDBACK | SEO, SOCIAL |
| `experiment_winner` | EXPERIMENTS | SEO, LEADS |
| `post_published` | SOCIAL | LEADS |

Modules only act on events they care about. Adding a new module never breaks existing ones.

---

## Data Layer

All modules read and write to a shared store. Minimal schema:

```
products        — registered products and their config
keywords        — keyword data per product
content         — generated pages and posts
leads           — email subscribers and their source
sequences       — drip email sequences
feedback        — raw and processed user feedback
experiments     — A/B tests and results
competitors     — competitor snapshots over time
events          — event bus log
```

Storage: Postgres (primary). Redis for event bus. S3-compatible for generated content files.

---

## Integration Points

TAKURU is not opinionated about your stack. It connects via:

- **Webhooks** — receive events from your product (new signup, upgrade, cancellation)
- **REST API** — query any module's data from your product or dashboard
- **n8n / Make** — trigger TAKURU workflows from external automation
- **CLI** — run any module locally for testing or one-off tasks

---

## Monetisation Model (n8n-style)

| Tier | Description | Price |
|------|-------------|-------|
| Open source core | Self-hosted, all 6 modules, full code | Free |
| TAKURU Cloud | Managed hosting, no setup, automatic updates | £29/month |
| Pro modules | RIVALS + EXPERIMENTS as enhanced cloud-only features | £59/month |
| Template marketplace | Community-built workflow templates | Revenue share |

---

## What TAKURU is NOT

- Not a CRM
- Not a paid ads manager
- Not a customer support tool
- Not a code deployment pipeline

TAKURU handles one job: getting people to find, try, and pay for your SaaS product. Everything else is out of scope.

---

## Current Status

`v0.1 — specification only`

Modules to build first (priority order):
1. TAKURU/SEO — highest leverage, compounding returns
2. TAKURU/LEADS — converts SEO traffic into owned audience
3. TAKURU/FEEDBACK — informs what to build and write about
4. TAKURU/SOCIAL — amplifies everything above
5. TAKURU/EXPERIMENTS — optimises once traffic exists
6. TAKURU/RIVALS — adds intelligence layer last

---

*TAKURU — build once, plug in everything.*

Find demand (SEO/RIVALS) 
→ Build something small 
→ Tell people (SOCIAL) 
→ Capture them (LEADS) 
→ Listen hard (FEEDBACK) 
→ Test what converts (EXPERIMENTS) 
→ Loop back to find more demand