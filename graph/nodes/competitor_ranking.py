def competitor_ranking_node(state):
    """
    Node that ranks competitors based on their threat score and other relevant factors.
    """
    competitors = state.get("competitors", [])
    
    # Sort competitors by threat score in descending order
    ranked_competitors = sorted(competitors, key=lambda x: x.get("threat_score", 0), reverse=True)
    
    return {
        "top_competitors": ranked_competitors[:5]  # Return top 5 competitors
    }