import os
import requests
from dotenv import load_dotenv

from tools.google_places import API_KEY

load_dotenv()

API_KEY = os.getenv("GOOGLE_PLACES_API_KEY")
    
def geocode_address(address):
    """
    Geocode an address using the Google Geocoding API.

    :param address: The address to geocode.
    :return: A dictionary containing the latitude and longitude of the address.
    """
    url = "https://maps.googleapis.com/maps/api/geocode/json"
    params = {
        "address": address,
        "key": API_KEY
    }

    response = requests.get(url, params=params)

    if response.status_code == 200:
        results = response.json().get("results", [])
        if results:
            location = results[0]["geometry"]["location"]
            return {
                "latitude": location["lat"],
                "longitude": location["lng"]
            }
        else:
            print(f"No results found for address: {address}")
            return None
    else:
        print(f"Error: {response.status_code} - {response.text}")
        return None