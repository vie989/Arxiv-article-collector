import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { title, summary, authors } = await request.json()

    if (!title || !summary) {
      return NextResponse.json({ error: 'Title and summary required' }, { status: 400 })
    }

    const apiKey = process.env.DEEPSEEK_API_KEY || ''

    if (!apiKey) {
      return NextResponse.json({
        error: 'DeepSeek API key not configured. Please set DEEPSEEK_API_KEY in .env.local'
      }, { status: 500 })
    }

    const prompt = `请分析以下论文并提供简洁的总结，重点关注创新点和核心思路：

论文标题：${title}
作者：${authors?.join(', ') || 'N/A'}
摘要：${summary}

请用中文回答，包含以下内容：
1. 核心创新点（2-3点）
2. 主要思路和方法
3. 潜在应用价值

保持简洁，总字数控制在300字以内。`

    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.7,
        max_tokens: 800,
      }),
    })

    if (!response.ok) {
      const errorData = await response.json()
      return NextResponse.json({
        error: `DeepSeek API error: ${errorData.error?.message || 'Unknown error'}`
      }, { status: response.status })
    }

    const data = await response.json()
    const aiSummary = data.choices?.[0]?.message?.content || 'Failed to generate summary'

    return NextResponse.json({ summary: aiSummary })
  } catch (error) {
    console.error('Summarize error:', error)
    return NextResponse.json({
      error: error instanceof Error ? error.message : 'Summarization failed'
    }, { status: 500 })
  }
}
