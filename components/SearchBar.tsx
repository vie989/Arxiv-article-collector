'use client'

interface CategoryButtonsProps {
  onFetch: (category: string) => void
  loading: boolean
}

const CATEGORIES = [
  { value: 'robotics', label: '🤖 机器人', color: 'bg-purple-600 hover:bg-purple-700' },
  { value: 'nlp', label: '💬 自然语言处理', color: 'bg-blue-600 hover:bg-blue-700' },
  { value: 'cv', label: '👁️ 计算机视觉', color: 'bg-green-600 hover:bg-green-700' },
  { value: 'agent', label: '🤝 智能体', color: 'bg-orange-600 hover:bg-orange-700' },
  { value: 'ml', label: '🧠 机器学习', color: 'bg-pink-600 hover:bg-pink-700' },
  { value: 'rl', label: '🎮 强化学习', color: 'bg-indigo-600 hover:bg-indigo-700' },
]

export default function CategoryButtons({ onFetch, loading }: CategoryButtonsProps) {
  return (
    <div className="mb-8">
      <h2 className="text-lg font-semibold text-gray-700 mb-4">选择研究方向获取最新论文：</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.value}
            onClick={() => onFetch(cat.value)}
            disabled={loading}
            className={`${cat.color} text-white px-6 py-4 rounded-lg font-medium text-lg transition-all disabled:bg-gray-400 disabled:cursor-not-allowed shadow-md hover:shadow-lg`}
          >
            {cat.label}
          </button>
        ))}
      </div>
      {loading && (
        <div className="mt-4 text-center text-gray-600">
          正在获取论文并生成 AI 总结，请稍候...
        </div>
      )}
    </div>
  )
}
