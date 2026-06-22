import json
import asyncio
from fastapi import FastAPI
from fastapi.responses import StreamingResponse
from pydantic import BaseModel

from graph.marketlens_graph import market_lens_graph

app = FastAPI()

NODE_TO_STEP = {
    "competitor_search": "competitor_search",
    "filter_competitors": "filter",
    "threat_scoring": "threat_scoring",
    "competitor_ranking": "threat_scoring",
    "promotion_search": "promotions",
    "analysis": "insights",
    "llm_insights": "insights",
}


class AnalyzeRequest(BaseModel):
    query: str


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/api/analyze")
async def analyze(request: AnalyzeRequest):
    async def event_stream():
        try:
            yield f"data: {json.dumps({'type': 'step', 'step': 'geocoding'})}\n\n"

            last_step = None
            accumulated = {}

            for event in market_lens_graph.stream(
                {"user_query": request.query},
                stream_mode="updates",
            ):
                for node_name, node_output in event.items():
                    step = NODE_TO_STEP.get(node_name)
                    if step and step != last_step:
                        last_step = step
                        yield f"data: {json.dumps({'type': 'step', 'step': step})}\n\n"
                        await asyncio.sleep(0)

                    if isinstance(node_output, dict):
                        accumulated.update(node_output)

            payload = {
                "top_competitors": accumulated.get("top_competitors", []),
                "analysis": accumulated.get("analysis", ""),
            }
            yield f"data: {json.dumps({'type': 'result', 'payload': payload})}\n\n"
        except Exception as e:
            yield f"data: {json.dumps({'type': 'error', 'message': str(e)})}\n\n"

    return StreamingResponse(event_stream(), media_type="text/event-stream")
