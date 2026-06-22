from typing import TypedDict

class MarketLensState(TypedDict):
    """
    State of the market lens, which includes the current market data and any relevant information.
    """
    user_query: str
    competitors: list[str]
    top_competitors: list[str]
    analysis: str

