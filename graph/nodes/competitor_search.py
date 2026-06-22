from services.compititor_service import normalize_competitor
from tools.google_places import search_places
from tools.geocoding import geocode_address

def competitor_search(state: dict) -> list[str]:
    """
    Search for competitors based on the user's query and return a list of competitor names.
    """
    user_query = state.get("user_query", "")
    if not user_query:
        return []
    
    geocoded_location = geocode_address(user_query)
    if geocoded_location:
        location = f"{geocoded_location['latitude']},{geocoded_location['longitude']}"
        print(f"Geocoded location for query '{user_query}': {location}")
        competitors = search_places(user_query, location=location)
    else:
        competitors = search_places(user_query)
    print(f"Found {len(competitors)} competitors for query: '{user_query}'")
    return {
        "competitors": [normalize_competitor(place) for place in competitors]
    }