# MarketLense

> AI-powered competitive intelligence platform for location-based businesses.

MarketLense helps businesses discover nearby competitors, analyze market threats, identify promotional activity, and generate strategic insights using AI.

> **MVP Status** — MarketLense is currently an experimental MVP focused on fashion retail competitor intelligence around physical locations.

## Features

### Competitor Discovery

Discover nearby competitors using Google Places APIs.

- Location-based search
- Competitor filtering
- Store normalization
- Category-aware discovery

### Threat Scoring

Automatically score competitors based on:

- Customer ratings
- Review volume
- Market presence

### Promotion Intelligence

Discover active promotions and discount campaigns using web search.

Examples:

- Seasonal sales
- Coupon campaigns
- Promotional offers
- Discount events

### AI-Powered Insights

Generate strategic market intelligence using Claude.

Insights include:

- Top competitors
- Competitive threats
- Market observations
- Strategic recommendations

## Architecture

```
User Query
    │
    ▼
Geocoding
    │
    ▼
Competitor Search
    │
    ▼
Competitor Filter
    │
    ▼
Promotion Search
    │
    ▼
Threat Scoring
    │
    ▼
Competitor Ranking
    │
    ▼
Claude Insights
```

Built using:

- LangGraph
- FastAPI
- Google Places API
- Serper API
- Anthropic Claude

## Project Structure

```
marketlense/

├── apps/
│   └── api/
│
├── graph/
│   ├── nodes/
│   ├── state.py
│   └── marketlens_graph.py
│
├── tools/
│   ├── geocoding.py
│   ├── google_places.py
│   └── serper.py
│
├── services/
│   └── scoring_service.py
│
├── llm/
│   ├── anthropic_client.py
│   └── prompts/
│
├── tests/
│
└── README.md
```

## Threat Score Calculation

Current threat score combines:

```
Threat Score = Rating Score + Review Score
```

Future versions will incorporate:

- Promotion intensity
- Sentiment analysis
- Competitor growth signals
- Market share indicators

## Environment Variables

Create a `.env` file:

```
GOOGLE_PLACES_API_KEY=YOUR_KEY
SERPER_API_KEY=YOUR_KEY
ANTHROPIC_API_KEY=YOUR_KEY
```

## Installation

Create virtual environment:

```bash
python -m venv .venv
```

Activate:

```bash
source .venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

## Running the API

```bash
uvicorn apps.api.main:app --reload
```

Health check:

```bash
curl http://localhost:8000/health
```

Response:

```json
{
  "status": "ok"
}
```

## Example Analysis

**Input:**

> Find clothing stores near Select City Walk Delhi

**Output:**

Top Competitors

1. Pantaloons
2. Shoppers Stop
3. Manyavar

Key Findings

- Pantaloons leads in customer engagement.
- Shoppers Stop benefits from active promotions.
- Manyavar dominates the premium ethnic wear segment.

Recommendations

- Avoid direct discount wars.
- Focus on niche differentiation.
- Target underserved customer segments.

## Current Status

### Completed

- LangGraph workflow
- Competitor discovery
- Geocoding
- Threat scoring
- Competitor ranking
- Promotion detection
- Claude analysis

### In Progress

- Competitor summaries
- Dynamic categories
- Monitoring workflows
- Scheduled intelligence reports

### Planned

- Competitor monitoring
- Area-level market reports
- Alert generation
- Dashboard UI
- Multi-category intelligence

## Vision

MarketLense aims to become an AI-powered competitive intelligence platform that helps businesses understand:

- Who their competitors are
- What competitors are doing
- How market conditions are changing
- What actions should be taken
