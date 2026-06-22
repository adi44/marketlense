from tools.serper import search_promotions

def promotion_search(state: dict) -> list[dict]:
    """
    Search for current promotions based on the user's query and return a list of promotions.
    """
    
    competitors = state.get("top_competitors", [])
    enriched_competitors = []
    for competitor in competitors:
        competitor_name = competitor.get("name", "")
        if competitor_name:
            print(f"Searching promotions for competitor: {competitor_name}")
            competitor_promotions = search_promotions(competitor_name)
            print(f"Found {len(competitor_promotions)} promotions for competitor: {competitor_name}")
        competitor["promotions"] = competitor_promotions
        enriched_competitors.append(competitor)
    return {
        "top_competitors": enriched_competitors
    }