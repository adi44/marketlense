def analysis_node(state):

    competitors = state["top_competitors"]

    lines = []

    for competitor in competitors[:5]:

        lines.append(
            f"{competitor['name']} "
            f"(Threat Score: {competitor['threat_score']})"
        )

    return {
        "analysis": "\n".join(lines)
    }