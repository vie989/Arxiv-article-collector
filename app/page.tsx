'use client'

import { useState, useEffect } from 'react'
import CategoryButtons from '@/components/SearchBar'
import PaperList from '@/components/PaperList'
import SavedPapers from '@/components/SavedPapers'

export default function Home() {
  const [papers, setPapers] = useState([])
  const [savedPapers, setSavedPapers] = useState([])
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState('search')

  useEffect(() => {
    const saved = localStorage.getItem('savedPapers')
    if (saved) {
      setSavedPapers(JSON.parse(saved))
    }
  }, [])

  const handleFetchAndSummarize = async (category: string) => {
    setLoading(true)
    try {
      // 获取论文
      const response = await fetch(`/api/search?category=${category}`)
      const data = await response.json()
      const fetchedPapers = data.papers || []

      // 先显示论文
      setPapers(fetchedPapers)

      // 批量生成总结
      const papersWithSummaries = await Promise.all(
        fetchedPapers.map(async (paper: any) => {
          try {
            const summaryResponse = await fetch('/api/summarize', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                title: paper.title,
                summary: paper.summary,
                authors: paper.authors,
              }),
            })

            if (summaryResponse.ok) {
              const summaryData = await summaryResponse.json()
              return { ...paper, aiSummary: summaryData.summary }
            }
          } catch (error) {
            console.error('Summary failed for paper:', paper.id)
          }
          return paper
        })
      )

      setPapers(papersWithSummaries)
    } catch (error) {
      console.error('Fetch failed:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSave = (paper: any) => {
    const updated = [...savedPapers, paper]
    setSavedPapers(updated)
    localStorage.setItem('savedPapers', JSON.stringify(updated))
  }

  const handleRemove = (paperId: string) => {
    const updated = savedPapers.filter((p: any) => p.id !== paperId)
    setSavedPapers(updated)
    localStorage.setItem('savedPapers', JSON.stringify(updated))
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Arxiv 论文收集器</h1>
        <p className="text-gray-600 mb-8">自动获取最新论文并生成 AI 总结</p>

        <div className="mb-6 border-b border-gray-200">
          <nav className="flex space-x-8">
            <button
              onClick={() => setActiveTab('search')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'search'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              最新论文
            </button>
            <button
              onClick={() => setActiveTab('saved')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'saved'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              已保存 ({savedPapers.length})
            </button>
          </nav>
        </div>

        {activeTab === 'search' ? (
          <>
            <CategoryButtons onFetch={handleFetchAndSummarize} loading={loading} />
            <PaperList
              papers={papers}
              onSave={handleSave}
              savedPapers={savedPapers}
            />
          </>
        ) : (
          <SavedPapers papers={savedPapers} onRemove={handleRemove} />
        )}
      </div>
    </main>
  )
}
