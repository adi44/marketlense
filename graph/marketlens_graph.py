from langgraph.graph import StateGraph, END

from graph.state import MarketLensState

from graph.nodes.competitor_search import competitor_search
from graph.nodes.filter_compititors import filter_competitors_node
from graph.nodes.threat_scoring import threat_scoring_node
from graph.nodes.analysis import analysis_node
from graph.nodes.competitor_ranking import competitor_ranking_node
from graph.nodes.llm_insights import llm_insights_node
from graph.nodes.promotion_search import promotion_search

builder = StateGraph(MarketLensState)

builder.add_node("competitor_search", competitor_search)
builder.add_node("filter_competitors", filter_competitors_node)
builder.add_node("threat_scoring", threat_scoring_node)
builder.add_node("analysis", analysis_node)
builder.add_node("competitor_ranking", competitor_ranking_node)
builder.add_node("llm_insights", llm_insights_node)
builder.add_node("promotion_search", promotion_search)

builder.set_entry_point("competitor_search")
builder.add_edge("competitor_search", "filter_competitors")
builder.add_edge("filter_competitors", "threat_scoring")
builder.add_edge("threat_scoring", "competitor_ranking")
builder.add_edge("competitor_ranking", "promotion_search")
builder.add_edge("promotion_search", "analysis")
builder.add_edge("analysis", "llm_insights")
builder.add_edge("llm_insights", END)

market_lens_graph = builder.compile()

