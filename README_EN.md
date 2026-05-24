# 🦅 BlueEagle AI Gateway

**The Unified API Gateway for All Leading AI Models — One API, Unlimited Possibilities**

[![0.09x Ultra-Low Rate](https://img.shields.io/badge/Rate-0.09x-ff6b35?style=for-the-badge)](https://ahg.codes)
[![1:1 Recharge](https://img.shields.io/badge/Recharge-1%3A1-00b894?style=for-the-badge)](https://ahg.codes)
[![100% Authentic](https://img.shields.io/badge/API_Pool-100%25_Original-6c5ce7?style=for-the-badge)](https://ahg.codes)
[![Free Trial](https://img.shields.io/badge/Free_Trial-Available-0984e3?style=for-the-badge)](https://ahg.codes)
[![OpenAI Compatible](https://img.shields.io/badge/API-OpenAI_Compatible-2d3436?style=for-the-badge)](https://ahg.codes)

> **Access GPT-4o, Claude 4, Gemini 2.5 and more — at just 9% of official pricing.**

[🌐 Official Website](https://ahg.codes) | [🚀 Get Started](#-quick-start) | [💰 Pricing](#-pricing--billing)

---

## About

BlueEagle AI Gateway is a premium AI model API relay service providing developers with **unified, stable, and ultra-low-cost** access to the world's leading AI models.

## Why BlueEagle?

| Feature | Description |
|:---|:---|
| 💰 **0.09x Rate** | Only **9%** of official pricing. GPT-4o at ~$0.45/1M tokens |
| 💵 **1:1 Recharge** | 1 CNY = 1 USD equivalent credits |
| 🏦 **100% Original Pool** | No fake models, no shared accounts, no double relay |
| 🔁 **Smart Load Balancing** | Multi-account scheduling + millisecond auto-failover |
| 🔌 **OpenAI Compatible** | Drop-in replacement — just change `base_url` |
| 🎁 **Free Trial** | Test credits on registration |
| ♾️ **Credits Never Expire** | Pay-as-you-go, balance lasts forever |

## Supported Models

### Available Now ✅

| Provider | Models |
|:---|:---|
| **OpenAI** | GPT-4o, GPT-4o-mini, GPT-4-Turbo, GPT-4, GPT-3.5-Turbo, o1, o1-mini, o1-pro, o3-mini, DALL·E 3, TTS, Whisper |
| **Anthropic** | Claude 4 Sonnet, Claude 4 Opus, Claude 3.5 Sonnet, Claude 3.5 Haiku, Claude 3 Opus, Claude 3 Sonnet, Claude 3 Haiku |
| **Google** | Gemini 2.5 Pro, Gemini 2.5 Flash, Gemini 2.0 Flash, Gemini 1.5 Pro, Gemini 1.5 Flash |
| **Antigravity** | Antigravity series |

### Coming Soon 🔜

DeepSeek-V3/R1, Qwen series, Llama 3/4 series

## Quick Start

### 1. Get Your API Key

Register at [https://ahg.codes](https://ahg.codes) and get your API key instantly.

### 2. Python

```python
from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://ahg.codes/v1"
)

response = client.chat.completions.create(
    model="gpt-4o",
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": "Hello!"}
    ]
)

print(response.choices[0].message.content)
```

### 3. cURL

```bash
curl https://ahg.codes/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "gpt-4o",
    "messages": [{"role": "user", "content": "Hello!"}]
  }'
```

### 4. Node.js

```javascript
import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: 'YOUR_API_KEY',
  baseURL: 'https://ahg.codes/v1'
});

const response = await client.chat.completions.create({
  model: 'gpt-4o',
  messages: [{ role: 'user', content: 'Hello!' }]
});

console.log(response.choices[0].message.content);
```

## Pricing & Billing

| Model | Official Price | BlueEagle Price | Savings |
|:---|:---:|:---:|:---:|
| GPT-4o | $5.00/1M tokens | **$0.45**/1M tokens | **91%** |
| GPT-4o-mini | $0.60/1M tokens | **$0.054**/1M tokens | **91%** |
| Claude 3.5 Sonnet | $3.00/1M tokens | **$0.27**/1M tokens | **91%** |
| Claude 3 Opus | $15.00/1M tokens | **$1.35**/1M tokens | **91%** |
| Gemini 1.5 Pro | $3.50/1M tokens | **$0.315**/1M tokens | **91%** |

**Billing**: Pay-as-you-go | 1 CNY = 1 USD | Credits never expire

## Comparison

| Feature | BlueEagle | OpenAI Official | Other Relays |
|:---|:---:|:---:|:---:|
| **Rate** | **0.09x** ✅ | 1x | 0.3x~1.5x |
| **Recharge** | **1:1** ✅ | FX rate | 1:5~1:10 |
| **API Pool** | **100% Original** ✅ | Original | Mixed |
| **Failover** | **Auto ms-level** ✅ | Manual | None/Slow |
| **Models** | **GPT+Claude+Gemini** ✅ | OpenAI only | Partial |
| **Expiry** | **Never** ✅ | N/A | 30d~1y |

## Contact

🌐 **Website**: [https://ahg.codes](https://ahg.codes)

---

<div align="center">

**⭐ If this helps you, please give it a Star! ⭐**

Made with ❤️ by [BlueEagle AI Gateway](https://ahg.codes)

</div>
