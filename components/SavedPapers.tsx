'use client'

interface Paper {
  id: string
  title: string
  summary: string
  authors: string[]
  published: string
  link: string
}

interface SavedPapersProps {
  papers: Paper[]
  onRemove: (paperId: string) => void
}

export default function SavedPapers({ papers, onRemove }: SavedPapersProps) {
  if (papers.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        还没有保存的论文。浏览论文后点击保存按钮收藏。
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
              onClick={() => onRemove(paper.id)}
              className="ml-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 text-sm font-medium"
            >
              删除
            </button>
          </div>

          <p className="text-sm text-gray-600 mb-2">
            {paper.authors.join(', ')} • {paper.published}
          </p>

          <p className="text-gray-700 mb-4">{paper.summary}</p>

          <a
            href={paper.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline text-sm"
          >
            在 Arxiv 查看 →
          </a>
        </div>
      ))}
    </div>
  )
}
