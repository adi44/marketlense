import os
import requests
from dotenv import load_dotenv

load_dotenv()

API_KEY = os.getenv("GOOGLE_PLACES_API_KEY")

def search_places(query, location=None, radius=5000):
    """
    Search for places using the Google Places API.

    :param query: The search query (e.g., "restaurants in New York").
    :param location: The location to search around (latitude,longitude).
    :param radius: The radius (in meters) to search within.
    :return: A list of places matching the query.
    """
    url = "https://maps.googleapis.com/maps/api/place/textsearch/json"
    params = {
        "query": f"{query} near {location}" if location else query,
        "key": API_KEY,
        "radius": radius
    }
    
    if location:
        params["location"] = location

    response = requests.get(url, params=params)
    
    if response.status_code == 200:
        return response.json().get("results", [])
    else:
        print(f"Error: {response.status_code} - {response.text}")
        return []