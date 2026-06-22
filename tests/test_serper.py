from tools.serper import search_promotions  

results = search_promotions("The Souled Store")

for result in results:
    print(f"Title: {result['title']}")
    print(f"Link: {result['link']}")
    print(f"Snippet: {result['snippet']}")
    print("-" * 50)