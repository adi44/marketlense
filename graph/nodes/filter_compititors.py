EXCLUDED_TYPES = [
    "shopping_mall",
    "movie_theater",
]

EXCLUDED_NAMES = {
    "Nexus Select CityWalk",
    "DLF Avenue Saket",
    "Southern Park Mall"
}

def filter_competitors_node(state):
    """
    Node that filters out competitors based on certain criteria, such as type or relevance.
    """
    competitors = state.get("competitors", [])
    filtered_competitors = [comp for comp in competitors if comp.get("type") not in EXCLUDED_TYPES]
    filtered_competitors = [comp for comp in filtered_competitors if comp.get("name") not in EXCLUDED_NAMES]
    print(f"Filtered competitors: {len(filtered_competitors)} out of {len(competitors)}")
    
    return {
        "competitors": filtered_competitors
    }