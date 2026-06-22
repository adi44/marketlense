# MarketLense — Full Market Research Agent Design

## Overview

Transform MarketLense from a competitor lookup tool into a complete AI-powered market research agent that plans its own research strategy, executes multiple research streams in parallel, and synthesizes findings into a comprehensive report.

---

## Architecture

```
User Query
    │
    ▼
┌─────────────────┐
│  PLANNER NODE   │  ← LLM decides what research to run
│  (Claude)       │
└────────┬────────┘
         │
         ▼
┌─────────────────────────────────────────────┐
│         PARALLEL RESEARCH BRANCHES          │
├──────────┬──────────┬──────────┬────────────┤
│Competitor│  Market  │Sentiment │  Pricing   │
│Discovery │  Trends  │ Analysis │Intelligence│
│          │          │          │            │
│• Geocode │• Web     │• Reviews │• Web search│
│• Places  │  search  │• Social  │• Compare   │
│• Filter  │• News    │  signals │• Position  │
│• Score   │• Reports │• Themes  │            │
└──────────┴──────────┴──────────┴────────────┘
         │
         ▼
┌─────────────────┐
│  SWOT ANALYSIS  │  ← Synthesize all research into SWOT
│  (Claude)       │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ REPORT SYNTHESIS│  ← Final comprehensive report
│  (Claude)       │
└─────────────────┘
```

---

## State Schema

```python
class MarketLensState(TypedDict, total=False):
    # Input
    user_query: str

    # Planning
    plan: MarketResearchPlan

    # Competitor Discovery
    competitors: list[CompetitorData]
    top_competitors: list[CompetitorData]

    # Research Streams
    trends: list[TrendData]
    sentiment: list[SentimentData]
    pricing: list[PricingData]

    # Synthesis
    swot: SWOTEntry
    report: ResearchReport

    # Legacy / intermediate
    analysis: str
    current_step: str
    error: str
```

### Sub-Types

```python
class CompetitorData(TypedDict, total=False):
    name: str
    rating: float
    reviews: int
    types: list[str]
    address: str
    place_id: str
    threat_score: float
    promotions: list[dict]

class MarketResearchPlan(TypedDict, total=False):
    research_paths: list[str]   # e.g. ["competitors", "trends", "sentiment", "pricing"]
    industry: str               # extracted from query
    location: str               # extracted from query
    business_type: str          # extracted from query
    focus_areas: list[str]      # specific areas to investigate

class TrendData(TypedDict, total=False):
    trend: str
    source: str
    relevance: str
    snippet: str

class SentimentData(TypedDict, total=False):
    competitor_name: str
    sentiment: str              # positive / negative / neutral
    key_themes: list[str]
    summary: str

class PricingData(TypedDict, total=False):
    competitor_name: str
    pricing_strategy: str
    price_range: str
    positioning: str            # budget / mid / premium

class SWOTEntry(TypedDict, total=False):
    strengths: list[str]
    weaknesses: list[str]
    opportunities: list[str]
    threats: list[str]

class ResearchReport(TypedDict, total=False):
    executive_summary: str
    market_overview: str
    competitive_landscape: str
    trends_analysis: str
    sentiment_insights: str
    pricing_analysis: str
    swot: dict
    recommendations: list[str]
    raw_markdown: str
```

---

## Node Designs

### 1. Planner Node

**Purpose:** Parse user query and decide which research paths to execute.

**Input:** `user_query`
**Output:** `plan`

**LLM Prompt Strategy:**
```
Given a market research query, extract:
- Industry/category
- Location
- Business type
- Which research streams are relevant

Return structured JSON with research_paths to execute.
```

**Routing Logic:** Based on `plan.research_paths`, conditionally route to each research branch.

---

### 2. Competitor Discovery (existing, enhanced)

**Nodes:** geocoding → places_search → filter → threat_scoring → ranking → promotions

**Enhancements:**
- Accept dynamic category from planner (not hardcoded)
- Better filtering using LLM (not just excluded names list)
- Richer threat scoring incorporating promotion intensity

---

### 3. Market Trends Node (NEW)

**Purpose:** Discover market trends relevant to the industry and location.

**Tool:** Serper web search with targeted queries:
- "{industry} market trends {location} 2024"
- "{industry} growth forecast {location}"
- "{business_type} consumer trends"

**LLM Processing:** Claude extracts structured trend data from raw search results.

---

### 4. Sentiment Analysis Node (NEW)

**Purpose:** Analyze public sentiment about top competitors.

**Tool:** Serper web search:
- "{competitor_name} reviews"
- "{competitor_name} customer complaints"
- "{competitor_name} reputation"

**LLM Processing:** Claude analyzes snippets and extracts sentiment + themes.

---

### 5. Pricing Intelligence Node (NEW)

**Purpose:** Understand competitor pricing strategies.

**Tool:** Serper web search:
- "{competitor_name} prices"
- "{competitor_name} pricing vs competitors"
- "{industry} price comparison {location}"

**LLM Processing:** Claude extracts pricing positioning and strategy.

---

### 6. SWOT Analysis Node (NEW)

**Purpose:** Synthesize all collected data into a SWOT framework.

**Input:** competitors, trends, sentiment, pricing
**Output:** swot

**LLM Prompt:** Full context from all research streams → structured SWOT.

---

### 7. Report Synthesis Node (NEW)

**Purpose:** Generate the final comprehensive market research report.

**Input:** All state data (competitors, trends, sentiment, pricing, swot)
**Output:** report (with raw_markdown for frontend rendering)

**Report Structure:**
1. Executive Summary
2. Market Overview
3. Competitive Landscape (table of competitors with scores)
4. Market Trends
5. Consumer Sentiment
6. Pricing Analysis
7. SWOT Matrix
8. Strategic Recommendations

---

## LangGraph Design

```python
builder = StateGraph(MarketLensState)

# Nodes
builder.add_node("planner", planner_node)
builder.add_node("competitor_discovery", competitor_discovery_node)
builder.add_node("market_trends", market_trends_node)
builder.add_node("sentiment_analysis", sentiment_analysis_node)
builder.add_node("pricing_intel", pricing_intel_node)
builder.add_node("swot_analysis", swot_analysis_node)
builder.add_node("report_synthesis", report_synthesis_node)

# Entry
builder.set_entry_point("planner")

# Conditional routing after planner
builder.add_conditional_edges(
    "planner",
    route_research_paths,
    {
        "competitor_discovery": "competitor_discovery",
        "market_trends": "market_trends",
        "sentiment_analysis": "sentiment_analysis",
        "pricing_intel": "pricing_intel",
    }
)

# All research paths converge at SWOT
builder.add_edge("competitor_discovery", "swot_analysis")
builder.add_edge("market_trends", "swot_analysis")
builder.add_edge("sentiment_analysis", "swot_analysis")
builder.add_edge("pricing_intel", "swot_analysis")

# SWOT → Report
builder.add_edge("swot_analysis", "report_synthesis")
builder.add_edge("report_synthesis", END)
```

---

## API Changes

### New Streaming Events

```json
{"type": "step", "step": "planning"}
{"type": "step", "step": "competitor_discovery"}
{"type": "step", "step": "market_trends"}
{"type": "step", "step": "sentiment_analysis"}
{"type": "step", "step": "pricing_intel"}
{"type": "step", "step": "swot_analysis"}
{"type": "step", "step": "report_synthesis"}
{"type": "partial", "section": "competitors", "data": [...]}
{"type": "partial", "section": "trends", "data": [...]}
{"type": "result", "payload": { full report }}
```

### New Endpoint

```
POST /api/research
Body: { "query": "..." }
Response: SSE stream with progress + final report
```

---

## Frontend Changes

### New Components

1. **ResearchPlanDisplay** — shows what the agent decided to research
2. **ProgressTracker** — parallel progress bars for each research stream
3. **TrendsPanel** — display market trends with sources
4. **SentimentPanel** — sentiment cards per competitor
5. **PricingTable** — pricing comparison table
6. **SWOTMatrix** — 4-quadrant SWOT visualization
7. **ReportView** — full markdown report with sections

### Layout

```
┌─────────────────────────────────────────────┐
│  Search Bar                                 │
├─────────────────────────────────────────────┤
│  Research Plan (what the agent will do)      │
├─────────────────────────────────────────────┤
│  Progress Tracker (parallel streams)        │
├──────────────────────┬──────────────────────┤
│  Competitors         │  Market Trends       │
│  (cards + scores)    │  (trend cards)       │
├──────────────────────┼──────────────────────┤
│  Sentiment           │  Pricing Intel       │
│  (sentiment bars)    │  (comparison table)  │
├──────────────────────┴──────────────────────┤
│  SWOT Matrix                                │
├─────────────────────────────────────────────┤
│  Full Report (expandable markdown)          │
├─────────────────────────────────────────────┤
│  Download Report (PDF / Markdown)           │
└─────────────────────────────────────────────┘
```

---

## Implementation Order

1. **State redesign** — new TypedDicts
2. **LLM client upgrade** — structured output, JSON mode
3. **Planner node** — query parsing + path selection
4. **Market trends node** — web search + extraction
5. **Sentiment node** — review search + analysis
6. **Pricing node** — price search + positioning
7. **SWOT node** — synthesis
8. **Report node** — final markdown generation
9. **Graph redesign** — conditional edges + parallel
10. **API update** — new events + endpoint
11. **Frontend rebuild** — new panels + report view

---

## Environment Variables Required

```
GOOGLE_PLACES_API_KEY=...
SERPER_API_KEY=...
ANTHROPIC_API_KEY=...
```

No new API keys needed — all new research uses Serper + Claude.

---

## Token Budget Estimate

Per research query (worst case, all paths active):
- Planner: ~500 input + ~200 output tokens
- Trends extraction: ~2000 input + ~500 output
- Sentiment analysis: ~2000 input + ~500 output
- Pricing extraction: ~2000 input + ~500 output
- SWOT synthesis: ~3000 input + ~800 output
- Report generation: ~4000 input + ~2000 output

**Total: ~13,500 input + ~4,500 output ≈ $0.08 per query** (with Claude Sonnet)

---

## What Stays the Same

- Google Places integration (competitor discovery)
- Serper integration (extended to new use cases)
- Geocoding logic
- Threat scoring formula (enhanced but backwards compatible)
- FastAPI framework
- React + Vite + Tailwind frontend stack
