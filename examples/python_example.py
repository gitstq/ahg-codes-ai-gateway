"""
BlueEagle AI Gateway - Python Example
蓝鹰AI网关 Python 调用示例

Requirements:
    pip install openai

Official Website: https://ahg.codes
"""

from openai import OpenAI

# ============================================
# 配置 | Configuration
# ============================================
API_KEY = "YOUR_API_KEY"  # 替换为您的API Key | Replace with your API key
BASE_URL = "https://ahg.codes/v1"

client = OpenAI(
    api_key=API_KEY,
    base_url=BASE_URL
)


def chat_completion_example():
    """GPT-4o Chat Completion 示例"""
    print("=" * 50)
    print("GPT-4o Chat Completion Example")
    print("=" * 50)

    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": "You are a helpful assistant."},
            {"role": "user", "content": "What is BlueEagle AI Gateway? Explain in 3 bullet points."}
        ],
        temperature=0.7,
        max_tokens=1024
    )

    print(f"Model: {response.model}")
    print(f"Usage: {response.usage}")
    print(f"Response:\n{response.choices[0].message.content}")


def claude_example():
    """Claude 3.5 Sonnet 示例"""
    print("\n" + "=" * 50)
    print("Claude 3.5 Sonnet Example")
    print("=" * 50)

    response = client.chat.completions.create(
        model="claude-3-5-sonnet-20241022",
        messages=[
            {"role": "user", "content": "用中文介绍一下蓝鹰AI网关的核心优势"}
        ],
        max_tokens=1024
    )

    print(f"Model: {response.model}")
    print(f"Response:\n{response.choices[0].message.content}")


def gemini_example():
    """Gemini 2.5 Pro 示例"""
    print("\n" + "=" * 50)
    print("Gemini 2.5 Pro Example")
    print("=" * 50)

    response = client.chat.completions.create(
        model="gemini-2.5-pro",
        messages=[
            {"role": "user", "content": "Explain quantum computing in simple terms."}
        ],
        max_tokens=1024
    )

    print(f"Model: {response.model}")
    print(f"Response:\n{response.choices[0].message.content}")


def streaming_example():
    """流式输出示例 | Streaming Example"""
    print("\n" + "=" * 50)
    print("Streaming Example (GPT-4o)")
    print("=" * 50)

    stream = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "user", "content": "Write a short poem about AI."}
        ],
        stream=True
    )

    for chunk in stream:
        if chunk.choices[0].delta.content is not None:
            print(chunk.choices[0].delta.content, end="", flush=True)
    print()


def models_list_example():
    """查询可用模型列表 | List Available Models"""
    print("\n" + "=" * 50)
    print("Available Models")
    print("=" * 50)

    models = client.models.list()
    for model in models.data[:20]:  # 显示前20个模型
        print(f"  - {model.id}")


if __name__ == "__main__":
    # 运行所有示例 | Run all examples
    chat_completion_example()
    claude_example()
    gemini_example()
    streaming_example()
    models_list_example()

    print("\n" + "=" * 50)
    print("All examples completed!")
    print(f"Visit https://ahg.codes for more information.")
    print("=" * 50)
