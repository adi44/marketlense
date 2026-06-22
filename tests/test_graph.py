from graph.marketlens_graph import market_lens_graph

result = market_lens_graph.invoke(
    {
        "user_query": "Find clothing stores near Select City Walk Delhi"
    }
)

print(result)