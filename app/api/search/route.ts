import { NextResponse } from 'next/server'
import axios from 'axios'

const CATEGORY_QUERIES: Record<string, string> = {
  robotics: 'cat:cs.RO',
  nlp: 'cat:cs.CL',
  cv: 'cat:cs.CV',
  agent: 'all:agent',
  ml: 'cat:cs.LG',
  rl: 'all:"reinforcement learning"',
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category')

  if (!category || !CATEGORY_QUERIES[category]) {
    return NextResponse.json({ error: 'Valid category required' }, { status: 400 })
  }

  try {
    const searchQuery = CATEGORY_QUERIES[category]

    const response = await axios.get('http://export.arxiv.org/api/query', {
      params: {
        search_query: searchQuery,
        start: 0,
        max_results: 20,
        sortBy: 'submittedDate',
        sortOrder: 'descending',
      },
    })

    const papers = parseArxivXML(response.data)
    return NextResponse.json({ papers })
  } catch (error) {
    return NextResponse.json({ error: 'Fetch failed' }, { status: 500 })
  }
}

function parseArxivXML(xml: string) {
  const papers = []
  const entryRegex = /<entry>([\s\S]*?)<\/entry>/g
  let match

  while ((match = entryRegex.exec(xml)) !== null) {
    const entry = match[1]

    const id = entry.match(/<id>(.*?)<\/id>/)?.[1] || ''
    const title = entry.match(/<title>([\s\S]*?)<\/title>/)?.[1]?.trim().replace(/\s+/g, ' ') || ''
    const summary = entry.match(/<summary>([\s\S]*?)<\/summary>/)?.[1]?.trim().replace(/\s+/g, ' ') || ''
    const published = entry.match(/<published>(.*?)<\/published>/)?.[1] || ''

    const authors = []
    const authorRegex = /<author>[\s\S]*?<name>(.*?)<\/name>[\s\S]*?<\/author>/g
    let authorMatch
    while ((authorMatch = authorRegex.exec(entry)) !== null) {
      authors.push(authorMatch[1])
    }

    papers.push({
      id: id.split('/').pop(),
      title,
      summary,
      authors,
      published: published.split('T')[0],
      link: id,
    })
  }

  return papers
}
