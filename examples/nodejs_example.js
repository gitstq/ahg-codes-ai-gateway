/**
 * BlueEagle AI Gateway - Node.js Example
 * 蓝鹰AI网关 Node.js 调用示例
 *
 * Requirements:
 *     npm install openai
 *
 * Official Website: https://ahg.codes
 */

import OpenAI from 'openai';

// ============================================
// 配置 | Configuration
// ============================================
const API_KEY = 'YOUR_API_KEY'; // 替换为您的API Key | Replace with your API key
const BASE_URL = 'https://ahg.codes/v1';

const client = new OpenAI({
  apiKey: API_KEY,
  baseURL: BASE_URL,
});

// ============================================
// GPT-4o Chat Completion 示例
// ============================================
async function chatCompletionExample() {
  console.log('='.repeat(50));
  console.log('GPT-4o Chat Completion Example');
  console.log('='.repeat(50));

  const response = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: 'You are a helpful assistant.' },
      { role: 'user', content: 'What is BlueEagle AI Gateway? Explain in 3 bullet points.' },
    ],
    temperature: 0.7,
    max_tokens: 1024,
  });

  console.log(`Model: ${response.model}`);
  console.log(`Usage:`, response.usage);
  console.log(`Response:\n${response.choices[0].message.content}`);
}

// ============================================
// Claude 3.5 Sonnet 示例
// ============================================
async function claudeExample() {
  console.log('\n' + '='.repeat(50));
  console.log('Claude 3.5 Sonnet Example');
  console.log('='.repeat(50));

  const response = await client.chat.completions.create({
    model: 'claude-sonnet-4-20250514',
    messages: [
      { role: 'user', content: '用中文介绍一下蓝鹰AI网关的核心优势' },
    ],
    max_tokens: 1024,
  });

  console.log(`Model: ${response.model}`);
  console.log(`Response:\n${response.choices[0].message.content}`);
}

// ============================================
// Gemini 2.5 Pro 示例
// ============================================
async function geminiExample() {
  console.log('\n' + '='.repeat(50));
  console.log('Gemini 2.5 Pro Example');
  console.log('='.repeat(50));

  const response = await client.chat.completions.create({
    model: 'gemini-2.5-pro',
    messages: [
      { role: 'user', content: 'Explain quantum computing in simple terms.' },
    ],
    max_tokens: 1024,
  });

  console.log(`Model: ${response.model}`);
  console.log(`Response:\n${response.choices[0].message.content}`);
}

// ============================================
// 流式输出示例 | Streaming Example
// ============================================
async function streamingExample() {
  console.log('\n' + '='.repeat(50));
  console.log('Streaming Example (GPT-4o)');
  console.log('='.repeat(50));

  const stream = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'user', content: 'Write a short poem about AI.' },
    ],
    stream: true,
  });

  for await (const chunk of stream) {
    const content = chunk.choices[0]?.delta?.content || '';
    process.stdout.write(content);
  }
  console.log();
}

// ============================================
// 查询可用模型列表 | List Available Models
// ============================================
async function modelsListExample() {
  console.log('\n' + '='.repeat(50));
  console.log('Available Models');
  console.log('='.repeat(50));

  const models = await client.models.list();
  models.data.slice(0, 20).forEach((model) => {
    console.log(`  - ${model.id}`);
  });
}

// ============================================
// 运行所有示例 | Run all examples
// ============================================
async function main() {
  try {
    await chatCompletionExample();
    await claudeExample();
    await geminiExample();
    await streamingExample();
    await modelsListExample();

    console.log('\n' + '='.repeat(50));
    console.log('All examples completed!');
    console.log('Visit https://ahg.codes for more information.');
    console.log('='.repeat(50));
  } catch (error) {
    console.error('Error:', error.message);
  }
}

main();
