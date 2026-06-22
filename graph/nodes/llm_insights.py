from llm.antrhopic_client import AnthropicClient
from llm.prompts.competitor_analysis import COMPETITOR_ANALYSIS_PROMPT

def llm_insights_node(state):

    competitors = state["top_competitors"]

    client = AnthropicClient()

    response = client.chat(
        COMPETITOR_ANALYSIS_PROMPT.format(competitors=competitors)
    )

    return {
        "analysis": response
    }