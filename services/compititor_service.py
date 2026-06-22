
from services.compititor_threatscore_service import threat_score


def normalize_competitor(place):

    return {
        "name": place.get("name"),
        "rating": place.get("rating", 0),
        "reviews": place.get("user_ratings_total", 0),
        "types": place.get("types", []),
        "address": place.get("formatted_address"),
        "place_id": place.get("place_id"),
    }