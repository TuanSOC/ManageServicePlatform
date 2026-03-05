'use client'

import { useState } from 'react'
import {
  Activity,
  Filter,
  Search,
  Clock,
  User,
  Shield,
  Workflow,
  AlertCircle,
  CheckCircle2,
  XCircle,
  Download,
} from 'lucide-react'
import Breadcrumbs from '@/components/Breadcrumbs'
import ExportButton from '@/components/ExportButton'
import FilterDropdown from '@/components/FilterDropdown'

const activities = [
  {
    id: 1,
    type: 'workflow',
    action: 'Deployment Pipeline completed',
    user: 'admin@company.com',
    timestamp: '2024-03-02T10:30:00Z',
    status: 'success',
    details: 'Workflow ID: WF-12345',
  },
  {
    id: 2,
    type: 'alert',
    action: 'High CPU usage detected',
    user: 'system',
    timestamp: '2024-03-02T10:15:00Z',
    status: 'warning',
    details: 'Service: API Gateway, CPU: 85%',
  },
  {
    id: 3,
    type: 'compliance',
    action: 'ISO 27001 check passed',
    user: 'compliance@company.com',
    timestamp: '2024-03-02T09:00:00Z',
    status: 'success',
    details: 'Framework: ISO 27001, Score: 100%',
  },
  {
    id: 4,
    type: 'security',
    action: 'Failed login attempt',
    user: 'unknown',
    timestamp: '2024-03-02T08:45:00Z',
    status: 'error',
    details: 'IP: 192.168.1.100, Attempts: 3',
  },
  {
    id: 5,
    type: 'workflow',
    action: 'Backup Automation started',
    user: 'system',
    timestamp: '2024-03-02T08:00:00Z',
    status: 'info',
    details: 'Workflow ID: WF-12344',
  },
  {
    id: 6,
    type: 'settings',
    action: 'Settings updated',
    user: 'admin@company.com',
    timestamp: '2024-03-02T07:30:00Z',
    status: 'success',
    details: 'Notification preferences changed',
  },
  {
    id: 7,
    type: 'compliance',
    action: 'GDPR check completed',
    user: 'compliance@company.com',
    timestamp: '2024-03-02T06:00:00Z',
    status: 'success',
    details: 'Framework: GDPR, Score: 98%',
  },
  {
    id: 8,
    type: 'alert',
    action: 'Memory usage threshold exceeded',
    user: 'system',
    timestamp: '2024-03-02T05:15:00Z',
    status: 'warning',
    details: 'Service: Database, Memory: 92%',
  },
]

const typeOptions = [
  { label: 'Tất cả', value: 'all' },
  { label: 'Workflow', value: 'workflow' },
  { label: 'Alert', value: 'alert' },
  { label: 'Compliance', value: 'compliance' },
  { label: 'Security', value: 'security' },
  { label: 'Settings', value: 'settings' },
]

const statusOptions = [
  { label: 'Tất cả', value: 'all' },
  { label: 'Success', value: 'success' },
  { label: 'Warning', value: 'warning' },
  { label: 'Error', value: 'error' },
  { label: 'Info', value: 'info' },
]

export default function ActivityPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')

  const filteredActivities = activities.filter((activity) => {
    if (typeFilter !== 'all' && activity.type !== typeFilter) return false
    if (statusFilter !== 'all' && activity.status !== statusFilter) return false
    if (
      searchQuery &&
      !activity.action.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !activity.user.toLowerCase().includes(searchQuery.toLowerCase())
    )
      return false
    return true
  })

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'workflow':
        return <Workflow className="h-5 w-5" />
      case 'alert':
        return <AlertCircle className="h-5 w-5" />
      case 'compliance':
        return <Shield className="h-5 w-5" />
      case 'security':
        return <Shield className="h-5 w-5" />
      default:
        return <Activity className="h-5 w-5" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 border-green-500 dark:border-green-400'
      case 'warning':
        return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 border-yellow-500 dark:border-yellow-400'
      case 'error':
        return 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 border-red-500 dark:border-red-400'
      default:
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 border-blue-500 dark:border-blue-400'
    }
  }

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat('vi-VN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date)
  }

  return (
    <div className="min-h-screen py-8 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50/50 via-white/30 to-gray-50/50 dark:from-gray-900/50 dark:via-gray-900/30 dark:to-gray-800/50" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Breadcrumbs items={[{ label: 'Activity Logs' }]} />

        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Activity Logs</h1>
              <p className="text-gray-600 dark:text-gray-400">Lịch sử hoạt động và audit logs của hệ thống</p>
            </div>
            <ExportButton data={filteredActivities} filename="activity-logs" format="csv" />
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4 animate-slide-up">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Tìm kiếm hoạt động..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-400"
              />
            </div>
          </div>
          <FilterDropdown
            label="Loại"
            options={typeOptions}
            value={typeFilter}
            onChange={setTypeFilter}
            className="w-full sm:w-48"
          />
          <FilterDropdown
            label="Trạng thái"
            options={statusOptions}
            value={statusFilter}
            onChange={setStatusFilter}
            className="w-full sm:w-48"
          />
        </div>

        {/* Activity List */}
        <div className="card p-6 animate-fade-in">
          <div className="space-y-4">
            {filteredActivities.length === 0 ? (
              <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                Không tìm thấy hoạt động nào phù hợp
              </div>
            ) : (
              filteredActivities.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start space-x-4 p-4 rounded-lg border-l-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                  style={{
                    borderLeftColor:
                      activity.status === 'success'
                        ? '#10b981'
                        : activity.status === 'warning'
                        ? '#f59e0b'
                        : activity.status === 'error'
                        ? '#ef4444'
                        : '#3b82f6',
                  }}
                >
                  <div
                    className={`p-2 rounded-lg ${
                      activity.status === 'success'
                        ? 'bg-green-100 dark:bg-green-900/30'
                        : activity.status === 'warning'
                        ? 'bg-yellow-100 dark:bg-yellow-900/30'
                        : activity.status === 'error'
                        ? 'bg-red-100 dark:bg-red-900/30'
                        : 'bg-blue-100 dark:bg-blue-900/30'
                    }`}
                  >
                    {getTypeIcon(activity.type)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">{activity.action}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{activity.details}</p>
                      </div>
                      <span
                        className={`px-2 py-1 rounded text-xs font-semibold border ${getStatusColor(activity.status)}`}
                      >
                        {activity.status}
                      </span>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                      <div className="flex items-center space-x-1">
                        <User className="h-4 w-4" />
                        <span>{activity.user}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{formatDateTime(activity.timestamp)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
