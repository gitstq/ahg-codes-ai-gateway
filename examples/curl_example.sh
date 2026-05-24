#!/bin/bash
# ============================================
# BlueEagle AI Gateway - cURL Examples
# 蓝鹰AI网关 cURL 调用示例
#
# Official Website: https://ahg.codes
# ============================================

# 配置 | Configuration
API_KEY="YOUR_API_KEY"  # 替换为您的API Key | Replace with your API key
BASE_URL="https://ahg.codes/v1"

echo "=========================================="
echo "BlueEagle AI Gateway - cURL Examples"
echo "=========================================="

# ============================================
# 1. GPT-4o Chat Completion
# ============================================
echo ""
echo ">>> Example 1: GPT-4o Chat Completion"
echo "------------------------------------------"

curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "system", "content": "You are a helpful assistant."},
      {"role": "user", "content": "What is BlueEagle AI Gateway? Explain in 3 bullet points."}
    ],
    "temperature": 0.7,
    "max_tokens": 1024
  }' | python3 -m json.tool 2>/dev/null || echo "Run with your API key to see results."

# ============================================
# 2. Claude 3.5 Sonnet
# ============================================
echo ""
echo ">>> Example 2: Claude 3.5 Sonnet"
echo "------------------------------------------"

curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "claude-sonnet-4-20250514",
    "messages": [
      {"role": "user", "content": "用中文介绍一下蓝鹰AI网关的核心优势"}
    ],
    "max_tokens": 1024
  }' | python3 -m json.tool 2>/dev/null || echo "Run with your API key to see results."

# ============================================
# 3. Gemini 2.5 Pro
# ============================================
echo ""
echo ">>> Example 3: Gemini 2.5 Pro"
echo "------------------------------------------"

curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gemini-2.5-pro",
    "messages": [
      {"role": "user", "content": "Explain quantum computing in simple terms."}
    ],
    "max_tokens": 1024
  }' | python3 -m json.tool 2>/dev/null || echo "Run with your API key to see results."

# ============================================
# 4. GPT-4o Streaming
# ============================================
echo ""
echo ">>> Example 4: GPT-4o Streaming"
echo "------------------------------------------"

curl -s "${BASE_URL}/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_KEY}" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "user", "content": "Say hello in 5 languages."}
    ],
    "stream": true
  }' 2>/dev/null || echo "Run with your API key to see streaming results."

# ============================================
# 5. List Models
# ============================================
echo ""
echo ">>> Example 5: List Available Models"
echo "------------------------------------------"

curl -s "${BASE_URL}/models" \
  -H "Authorization: Bearer ${API_KEY}" | python3 -m json.tool 2>/dev/null || echo "Run with your API key to see model list."

echo ""
echo "=========================================="
echo "Examples completed!"
echo "Visit https://ahg.codes for more information."
echo "=========================================="
