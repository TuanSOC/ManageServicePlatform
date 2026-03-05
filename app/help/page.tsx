'use client'

import { useState } from 'react'
import {
  Book,
  Search,
  HelpCircle,
  FileText,
  Video,
  MessageCircle,
  ChevronRight,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react'
import Breadcrumbs from '@/components/Breadcrumbs'

const categories = [
  {
    id: 'getting-started',
    title: 'Bắt đầu',
    icon: Book,
    articles: [
      { id: 1, title: 'Giới thiệu về nền tảng', views: 1234 },
      { id: 2, title: 'Hướng dẫn đăng nhập lần đầu', views: 856 },
      { id: 3, title: 'Cấu hình cơ bản', views: 642 },
    ],
  },
  {
    id: 'monitoring',
    title: 'Monitoring',
    icon: FileText,
    articles: [
      { id: 4, title: 'Thiết lập monitoring alerts', views: 2341 },
      { id: 5, title: 'Xem và phân tích metrics', views: 1892 },
      { id: 6, title: 'Cấu hình dashboard', views: 1123 },
    ],
  },
  {
    id: 'compliance',
    title: 'Compliance',
    icon: CheckCircle2,
    articles: [
      { id: 7, title: 'Thiết lập compliance frameworks', views: 987 },
      { id: 8, title: 'Chạy compliance checks', views: 756 },
      { id: 9, title: 'Xem báo cáo compliance', views: 543 },
    ],
  },
  {
    id: 'orchestration',
    title: 'Orchestration',
    icon: MessageCircle,
    articles: [
      { id: 10, title: 'Tạo workflow mới', views: 1456 },
      { id: 11, title: 'Quản lý workflows', views: 1234 },
      { id: 12, title: 'Troubleshooting workflows', views: 890 },
    ],
  },
]

const popularArticles = [
  { id: 1, title: 'Giới thiệu về nền tảng', category: 'Bắt đầu', views: 1234 },
  { id: 4, title: 'Thiết lập monitoring alerts', category: 'Monitoring', views: 2341 },
  { id: 10, title: 'Tạo workflow mới', category: 'Orchestration', views: 1456 },
  { id: 7, title: 'Thiết lập compliance frameworks', category: 'Compliance', views: 987 },
]

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const filteredCategories = categories.filter((cat) => {
    if (selectedCategory && cat.id !== selectedCategory) return false
    if (!searchQuery) return true
    return (
      cat.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cat.articles.some((a) => a.title.toLowerCase().includes(searchQuery.toLowerCase()))
    )
  })

  return (
    <div className="min-h-screen py-8 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50/50 via-white/30 to-gray-50/50 dark:from-gray-900/50 dark:via-gray-900/30 dark:to-gray-800/50" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Breadcrumbs items={[{ label: 'Trợ giúp' }]} />

        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Trung tâm Trợ giúp</h1>
          <p className="text-gray-600 dark:text-gray-400">Tìm câu trả lời cho các câu hỏi của bạn</p>
        </div>

        {/* Search */}
        <div className="mb-8 animate-fade-in">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Tìm kiếm trong tài liệu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-400"
            />
          </div>
        </div>

        {/* Popular Articles */}
        <div className="mb-8 animate-fade-in">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Bài viết phổ biến</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {popularArticles.map((article) => (
              <div
                key={article.id}
                className="card p-4 hover:shadow-lg transition-shadow cursor-pointer"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{article.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{article.category}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{article.views} lượt xem</p>
                  </div>
                  <ChevronRight className="h-5 w-5 text-gray-400" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Danh mục</h2>
            <div className="flex space-x-2">
              <button
                onClick={() => setSelectedCategory(null)}
                className={`px-4 py-2 rounded-lg text-sm ${
                  selectedCategory === null
                    ? 'bg-primary-600 dark:bg-primary-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
                }`}
              >
                Tất cả
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-lg text-sm ${
                    selectedCategory === cat.id
                      ? 'bg-primary-600 dark:bg-primary-500 text-white'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  {cat.title}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredCategories.map((category) => {
              const Icon = category.icon
              return (
                <div key={category.id} className="card p-6 animate-fade-in">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="bg-primary-100 dark:bg-primary-900/30 p-2 rounded-lg">
                      <Icon className="h-6 w-6 text-primary-600 dark:text-primary-400" />
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">{category.title}</h3>
                  </div>
                  <ul className="space-y-2">
                    {category.articles.map((article) => (
                      <li key={article.id}>
                        <a
                          href="#"
                          className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                        >
                          <span className="truncate">{article.title}</span>
                          <ChevronRight className="h-4 w-4 ml-2 flex-shrink-0" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>

        {/* Contact Support */}
        <div className="card p-8 text-center animate-fade-in">
          <HelpCircle className="h-12 w-12 text-primary-600 dark:text-primary-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Không tìm thấy câu trả lời?
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Liên hệ với đội ngũ hỗ trợ của chúng tôi để được giúp đỡ
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:support@msp.com"
              className="inline-flex items-center justify-center px-6 py-3 bg-primary-600 dark:bg-primary-500 text-white rounded-lg hover:bg-primary-700 dark:hover:bg-primary-600 transition-colors"
            >
              <MessageCircle className="h-5 w-5 mr-2" />
              Liên hệ hỗ trợ
            </a>
            <a
              href="/api-docs"
              className="inline-flex items-center justify-center px-6 py-3 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
              <FileText className="h-5 w-5 mr-2" />
              Xem API Docs
              <ExternalLink className="h-4 w-4 ml-2" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
