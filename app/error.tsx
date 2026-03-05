'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { AlertCircle, Home, RefreshCw } from 'lucide-react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('Application error:', error)
  }, [error])

  return (
    <div className="min-h-screen relative flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50/50 via-white/30 to-gray-50/50 dark:from-gray-900/50 dark:via-gray-900/30 dark:to-gray-800/50" />
      <div className="text-center max-w-md relative z-10">
        <div className="mb-6 flex justify-center">
          <div className="bg-red-100 dark:bg-red-900/20 p-4 rounded-full">
            <AlertCircle className="h-12 w-12 text-red-600 dark:text-red-400" />
          </div>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          Đã xảy ra lỗi
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-2">
          {error.message || 'Đã xảy ra lỗi không mong muốn'}
        </p>
        {error.digest && (
          <p className="text-sm text-gray-500 dark:text-gray-500 mb-8">
            Mã lỗi: {error.digest}
          </p>
        )}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={reset}
            className="inline-flex items-center justify-center bg-primary-600 dark:bg-primary-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 dark:hover:bg-primary-600 transition-colors"
          >
            <RefreshCw className="mr-2 h-5 w-5" />
            Thử lại
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          >
            <Home className="mr-2 h-5 w-5" />
            Về trang chủ
          </Link>
        </div>
      </div>
    </div>
  )
}
