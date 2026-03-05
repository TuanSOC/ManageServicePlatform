'use client'

import { useState } from 'react'
import {
  FileText,
  Download,
  Calendar,
  TrendingUp,
  BarChart3,
  Filter,
  CheckCircle2,
} from 'lucide-react'
import Breadcrumbs from '@/components/Breadcrumbs'
import ExportButton from '@/components/ExportButton'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts'

const reportTemplates = [
  {
    id: 1,
    name: 'Báo cáo Monitoring Hàng ngày',
    description: 'Tổng hợp metrics và alerts trong ngày',
    type: 'monitoring',
    frequency: 'daily',
  },
  {
    id: 2,
    name: 'Báo cáo Compliance Hàng tuần',
    description: 'Tình trạng compliance các frameworks',
    type: 'compliance',
    frequency: 'weekly',
  },
  {
    id: 3,
    name: 'Báo cáo Performance Hàng tháng',
    description: 'Phân tích hiệu suất hệ thống',
    type: 'performance',
    frequency: 'monthly',
  },
  {
    id: 4,
    name: 'Báo cáo Security Audit',
    description: 'Đánh giá bảo mật và vulnerabilities',
    type: 'security',
    frequency: 'monthly',
  },
]

const performanceData = [
  { month: 'T1', uptime: 99.5, responseTime: 45, throughput: 1200 },
  { month: 'T2', uptime: 99.7, responseTime: 42, throughput: 1350 },
  { month: 'T3', uptime: 99.8, responseTime: 40, throughput: 1500 },
  { month: 'T4', uptime: 99.9, responseTime: 38, throughput: 1650 },
]

const complianceTrend = [
  { month: 'T1', compliant: 85, partial: 10, nonCompliant: 5 },
  { month: 'T2', compliant: 88, partial: 8, nonCompliant: 4 },
  { month: 'T3', compliant: 90, partial: 7, nonCompliant: 3 },
  { month: 'T4', compliant: 92, partial: 6, nonCompliant: 2 },
]

export default function ReportsPage() {
  const [selectedReport, setSelectedReport] = useState<number | null>(null)
  const [dateRange, setDateRange] = useState('last30days')

  return (
    <div className="min-h-screen py-8 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50/50 via-white/30 to-gray-50/50 dark:from-gray-900/50 dark:via-gray-900/30 dark:to-gray-800/50" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Breadcrumbs items={[{ label: 'Báo cáo' }]} />

        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Báo cáo & Analytics</h1>
              <p className="text-gray-600 dark:text-gray-400">Tạo và xem các báo cáo chi tiết về hệ thống</p>
            </div>
            <div className="flex items-center space-x-3">
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                <option value="last7days">7 ngày qua</option>
                <option value="last30days">30 ngày qua</option>
                <option value="last90days">90 ngày qua</option>
                <option value="custom">Tùy chỉnh</option>
              </select>
            </div>
          </div>
        </div>

        {/* Report Templates */}
        <div className="mb-8 animate-fade-in">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Mẫu báo cáo</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reportTemplates.map((template) => (
              <div
                key={template.id}
                className={`card p-6 cursor-pointer transition-all ${
                  selectedReport === template.id ? 'ring-2 ring-primary-500 dark:ring-primary-400' : ''
                }`}
                onClick={() => setSelectedReport(template.id === selectedReport ? null : template.id)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <FileText className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                      <h3 className="font-semibold text-gray-900 dark:text-white">{template.name}</h3>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{template.description}</p>
                    <div className="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400">
                      <span className="capitalize">{template.type}</span>
                      <span>•</span>
                      <span className="capitalize">{template.frequency}</span>
                    </div>
                  </div>
                  {selectedReport === template.id && (
                    <CheckCircle2 className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Performance Report */}
        <div className="card p-6 mb-8 animate-fade-in">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Performance Report</h2>
            <ExportButton data={performanceData} filename="performance-report" format="csv" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-gray-700" />
              <XAxis dataKey="month" stroke="#6b7280" className="dark:stroke-gray-400" />
              <YAxis yAxisId="left" stroke="#6b7280" className="dark:stroke-gray-400" />
              <YAxis yAxisId="right" orientation="right" stroke="#6b7280" className="dark:stroke-gray-400" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--card)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                }}
              />
              <Legend />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="uptime"
                stroke="#10b981"
                strokeWidth={2}
                name="Uptime %"
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="responseTime"
                stroke="#0ea5e9"
                strokeWidth={2}
                name="Response Time (ms)"
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="throughput"
                stroke="#8b5cf6"
                strokeWidth={2}
                name="Throughput"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Compliance Report */}
        <div className="card p-6 mb-8 animate-fade-in">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Compliance Trend Report</h2>
            <ExportButton data={complianceTrend} filename="compliance-trend" format="csv" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={complianceTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-gray-700" />
              <XAxis dataKey="month" stroke="#6b7280" className="dark:stroke-gray-400" />
              <YAxis stroke="#6b7280" className="dark:stroke-gray-400" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--card)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                }}
              />
              <Legend />
              <Bar dataKey="compliant" stackId="a" fill="#10b981" name="Compliant" />
              <Bar dataKey="partial" stackId="a" fill="#f59e0b" name="Partial" />
              <Bar dataKey="nonCompliant" stackId="a" fill="#ef4444" name="Non-compliant" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="card p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600 dark:text-gray-400">Total Reports</span>
              <FileText className="h-5 w-5 text-primary-600 dark:text-primary-400" />
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">24</p>
            <p className="text-sm text-green-600 dark:text-green-400 mt-1">↑ 12% tháng này</p>
          </div>
          <div className="card p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600 dark:text-gray-400">Avg Uptime</span>
              <TrendingUp className="h-5 w-5 text-green-600 dark:text-green-400" />
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">99.7%</p>
            <p className="text-sm text-green-600 dark:text-green-400 mt-1">↑ 0.2%</p>
          </div>
          <div className="card p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600 dark:text-gray-400">Compliance Score</span>
              <CheckCircle2 className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">92%</p>
            <p className="text-sm text-green-600 dark:text-green-400 mt-1">↑ 7%</p>
          </div>
          <div className="card p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600 dark:text-gray-400">Exports</span>
              <Download className="h-5 w-5 text-purple-600 dark:text-purple-400" />
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">156</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Tháng này</p>
          </div>
        </div>
      </div>
    </div>
  )
}
