'use client'

interface Paper {
  id: string
  title: string
  summary: string
  authors: string[]
  published: string
  link: string
  aiSummary?: string
}

interface PaperListProps {
  papers: Paper[]
  onSave: (paper: Paper) => void
  savedPapers: Paper[]
}

export default function PaperList({ papers, onSave, savedPapers }: PaperListProps) {
  const isSaved = (paperId: string) => {
    return savedPapers.some(p => p.id === paperId)
  }

  if (papers.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        点击上方按钮获取最新论文
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {papers.map((paper) => (
        <div key={paper.id} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-semibold text-gray-900 flex-1">{paper.title}</h3>
            <button
              onClick={() => onSave(paper)}
              disabled={isSaved(paper.id)}
              className={`ml-4 px-4 py-2 rounded-lg text-sm font-medium ${
                isSaved(paper.id)
                  ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {isSaved(paper.id) ? '已保存' : '保存'}
            </button>
          </div>

          <p className="text-sm text-gray-600 mb-2">
            {paper.authors.join(', ')} • {paper.published}
          </p>

          <p className="text-gray-700 mb-4 line-clamp-3">{paper.summary}</p>

          {paper.aiSummary && (
            <div className="mb-4 p-4 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg">
              <h4 className="font-semibold text-blue-900 mb-2 flex items-center">
                🤖 AI 总结
              </h4>
              <p className="text-gray-800 whitespace-pre-line">{paper.aiSummary}</p>
            </div>
          )}

          <a
            href={paper.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline text-sm font-medium"
          >
            在 Arxiv 查看 →
          </a>
        </div>
      ))}
    </div>
  )
}
