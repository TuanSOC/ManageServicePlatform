'use client'

import { Download } from 'lucide-react'
import { useState } from 'react'
import { useToast } from './ToastContainer'

interface ExportButtonProps {
  data: Record<string, unknown>[]
  filename?: string
  format?: 'csv' | 'json'
  onExport?: () => void
  className?: string
}

export default function ExportButton({
  data,
  filename = 'export',
  format = 'csv',
  onExport,
  className = '',
}: ExportButtonProps) {
  const [isExporting, setIsExporting] = useState(false)
  const { showToast } = useToast()

  const exportToCSV = () => {
    if (data.length === 0 || typeof window === 'undefined' || typeof document === 'undefined') return

    const headers = Object.keys(data[0])
    const csvContent = [
      headers.join(','),
      ...data.map((row) =>
        headers.map((header) => {
          const value = row[header]
          if (value === null || value === undefined) return ''
          const stringValue = String(value)
          return stringValue.includes(',') || stringValue.includes('"') || stringValue.includes('\n')
            ? `"${stringValue.replace(/"/g, '""')}"`
            : stringValue
        }).join(',')
      ),
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.href = url
    link.download = `${filename}.csv`
    link.style.display = 'none'
    document.body.appendChild(link)
    link.click()
    setTimeout(() => {
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
    }, 100)
  }

  const exportToJSON = () => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return
    
    const jsonContent = JSON.stringify(data, null, 2)
    const blob = new Blob([jsonContent], { type: 'application/json' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.href = url
    link.download = `${filename}.json`
    link.style.display = 'none'
    document.body.appendChild(link)
    link.click()
    setTimeout(() => {
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
    }, 100)
  }

  const handleExport = async () => {
    if (data.length === 0) {
      showToast('Không có dữ liệu để xuất', 'warning')
      return
    }

    setIsExporting(true)
    try {
      if (format === 'csv') {
        exportToCSV()
      } else {
        exportToJSON()
      }
      showToast(`Đã xuất ${data.length} mục thành công`, 'success')
      onExport?.()
    } catch (error) {
      showToast('Có lỗi xảy ra khi xuất dữ liệu', 'error')
    } finally {
      setTimeout(() => setIsExporting(false), 500)
    }
  }

  return (
    <button
      onClick={handleExport}
      disabled={isExporting || data.length === 0}
      className={`inline-flex items-center px-4 py-2 text-sm font-medium text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors ${className}`}
    >
      <Download className={`h-4 w-4 mr-2 ${isExporting ? 'animate-spin' : ''}`} />
      {isExporting ? 'Đang xuất...' : `Xuất ${format.toUpperCase()}`}
    </button>
  )
}
