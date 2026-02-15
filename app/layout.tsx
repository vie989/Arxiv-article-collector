import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Arxiv 论文收集器',
  description: '自动获取最新 Arxiv 论文并生成 AI 总结',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}
