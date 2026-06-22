import os
import requests
from dotenv import load_dotenv

load_dotenv()

SERPER_API_KEY = os.getenv("SERPER_API_KEY")

def search_web(query):
    """
    Search the web using the Serper API.

    :param query: The search query (e.g., "clothing stores near Select City Walk Delhi").
    :return: A list of search results.
    """
    url = "https://google.serper.dev/search"
    headers = {
        "X-API-KEY": SERPER_API_KEY,
        "Content-Type": "application/json"
    }
    data = {
        "q": query,
        "gl": "us",
        "hl": "en"
    }

    response = requests.post(url, json=data, headers=headers)

    if response.status_code == 200:
        return response.json().get("organic", [])
    else:
        print(f"Error: {response.status_code} - {response.text}")
        return []
    

def search_promotions(query):
    """
    Search for promotions using the Serper API.

    :param query: The search query (e.g., "current promotions for clothing stores near Select City Walk Delhi").
    :return: A list of promotion results.
    """
    results = search_web(f"{query} current promotions")
    promotions = []
    for result in results:
        if "promotion" in result.get("title", "").lower() or "offer" in result.get("title", "").lower():
            promotions.append({
                "title": result.get("title"),
                "link": result.get("link"),
                "snippet": result.get("snippet")
            })
    return promotions