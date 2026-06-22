from dotenv import load_dotenv
from langchain_anthropic import ChatAnthropic

load_dotenv()

class AnthropicClient:
    def __init__(self):
        self.client = ChatAnthropic(
                model="claude-sonnet-4-5",
                temperature=0.7,
                max_tokens=1000,
        )

    def chat(self, messages):
        response = self.client.invoke(
           input=messages
        )
        return response.content
    
