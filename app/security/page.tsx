'use client'

import { useState } from 'react'
import {
  Shield,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  TrendingUp,
  Activity,
  Lock,
  Eye,
  Zap,
  Search,
  Filter,
} from 'lucide-react'
import Breadcrumbs from '@/components/Breadcrumbs'
import ExportButton from '@/components/ExportButton'
import FilterDropdown from '@/components/FilterDropdown'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts'

const threats = [
  {
    id: 1,
    type: 'Malware',
    severity: 'high',
    status: 'blocked',
    source: '192.168.1.100',
    target: 'SERVER-PROD-01',
    timestamp: '2024-03-02T10:30:00Z',
    action: 'Automated response: Quarantined',
  },
  {
    id: 2,
    type: 'Ransomware',
    severity: 'critical',
    status: 'blocked',
    source: 'External IP',
    target: 'DESKTOP-ABC123',
    timestamp: '2024-03-02T09:15:00Z',
    action: 'Automated response: Blocked and isolated',
  },
  {
    id: 3,
    type: 'Phishing',
    severity: 'medium',
    status: 'detected',
    source: 'Email',
    target: 'User Account',
    timestamp: '2024-03-02T08:45:00Z',
    action: 'Manual review required',
  },
  {
    id: 4,
    type: 'Brute Force',
    severity: 'high',
    status: 'blocked',
    source: '203.0.113.45',
    target: 'SSH Service',
    timestamp: '2024-03-02T07:20:00Z',
    action: 'Automated response: IP blocked',
  },
]

const securityMetrics = [
  { day: 'Mon', threats: 12, blocked: 11, detected: 1 },
  { day: 'Tue', threats: 8, blocked: 8, detected: 0 },
  { day: 'Wed', threats: 15, blocked: 14, detected: 1 },
  { day: 'Thu', threats: 10, blocked: 10, detected: 0 },
  { day: 'Fri', threats: 18, blocked: 17, detected: 1 },
  { day: 'Sat', threats: 5, blocked: 5, detected: 0 },
  { day: 'Sun', threats: 7, blocked: 7, detected: 0 },
]

const identityAlerts = [
  { id: 1, user: 'admin@company.com', event: 'Failed login attempt', count: 3, status: 'warning' },
  { id: 2, user: 'user@company.com', event: 'Unusual access pattern', count: 1, status: 'info' },
  { id: 3, user: 'guest@company.com', event: 'Privilege escalation attempt', count: 1, status: 'critical' },
]

const severityOptions = [
  { label: 'Tất cả', value: 'all' },
  { label: 'Critical', value: 'critical' },
  { label: 'High', value: 'high' },
  { label: 'Medium', value: 'medium' },
  { label: 'Low', value: 'low' },
]

const statusOptions = [
  { label: 'Tất cả', value: 'all' },
  { label: 'Blocked', value: 'blocked' },
  { label: 'Detected', value: 'detected' },
  { label: 'Resolved', value: 'resolved' },
]

export default function SecurityPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [severityFilter, setSeverityFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')

  const filteredThreats = threats.filter((threat) => {
    if (severityFilter !== 'all' && threat.severity !== severityFilter) return false
    if (statusFilter !== 'all' && threat.status !== statusFilter) return false
    if (
      searchQuery &&
      !threat.type.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !threat.target.toLowerCase().includes(searchQuery.toLowerCase())
    )
      return false
    return true
  })

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 border-red-500'
      case 'high':
        return 'bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-300 border-orange-500'
      case 'medium':
        return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 border-yellow-500'
      default:
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 border-blue-500'
    }
  }

  const stats = {
    totalThreats: 75,
    blocked: 72,
    detected: 3,
    protectionRate: 96,
    activeAlerts: identityAlerts.length,
  }

  return (
    <div className="min-h-screen py-8 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50/50 via-white/30 to-gray-50/50 dark:from-gray-900/50 dark:via-gray-900/30 dark:to-gray-800/50" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Breadcrumbs items={[{ label: 'Security & Threat Detection' }]} />

        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Security & Threat Detection
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Giám sát và bảo vệ khỏi các mối đe dọa bảo mật
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Threats (7d)</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats.totalThreats}</p>
              </div>
              <AlertTriangle className="h-12 w-12 text-red-600 dark:text-red-400 opacity-20" />
            </div>
          </div>
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Blocked</p>
                <p className="text-3xl font-bold text-green-600 dark:text-green-400">{stats.blocked}</p>
              </div>
              <Shield className="h-12 w-12 text-green-600 dark:text-green-400 opacity-20" />
            </div>
          </div>
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Protection Rate</p>
                <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{stats.protectionRate}%</p>
              </div>
              <CheckCircle2 className="h-12 w-12 text-primary-600 dark:text-primary-400 opacity-20" />
            </div>
          </div>
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Active Alerts</p>
                <p className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">{stats.activeAlerts}</p>
              </div>
              <Eye className="h-12 w-12 text-yellow-600 dark:text-yellow-400 opacity-20" />
            </div>
          </div>
        </div>

        {/* Threat Trends Chart */}
        <div className="card p-6 mb-8 animate-fade-in">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Threat Trends (7 days)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={securityMetrics}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-gray-700" />
              <XAxis dataKey="day" stroke="#6b7280" className="dark:stroke-gray-400" />
              <YAxis stroke="#6b7280" className="dark:stroke-gray-400" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--card)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                }}
              />
              <Legend />
              <Bar dataKey="blocked" stackId="a" fill="#10b981" name="Blocked" />
              <Bar dataKey="detected" stackId="a" fill="#ef4444" name="Detected" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4 animate-slide-up">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Tìm kiếm threats..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-400"
              />
            </div>
          </div>
          <FilterDropdown
            label="Mức độ"
            options={severityOptions}
            value={severityFilter}
            onChange={setSeverityFilter}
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

        {/* Threats List */}
        <div className="card p-6 mb-8 animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Recent Threats</h2>
            <ExportButton data={filteredThreats} filename="security-threats" format="csv" />
          </div>
          <div className="space-y-4">
            {filteredThreats.map((threat) => (
              <div
                key={threat.id}
                className={`p-4 rounded-lg border-l-4 ${getSeverityColor(threat.severity)}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <AlertTriangle className="h-5 w-5" />
                      <h3 className="font-semibold text-gray-900 dark:text-white">{threat.type}</h3>
                      <span className={`px-2 py-1 rounded text-xs font-semibold capitalize ${getSeverityColor(threat.severity)}`}>
                        {threat.severity}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <div>
                        <span className="font-medium">Source:</span> {threat.source}
                      </div>
                      <div>
                        <span className="font-medium">Target:</span> {threat.target}
                      </div>
                      <div>
                        <span className="font-medium">Time:</span>{' '}
                        {new Date(threat.timestamp).toLocaleString('vi-VN')}
                      </div>
                      <div>
                        <span className="font-medium">Status:</span>{' '}
                        <span className="capitalize">{threat.status}</span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-700 dark:text-gray-300 mt-2">
                      <Zap className="h-4 w-4 inline mr-1" />
                      {threat.action}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Identity Monitoring */}
        <div className="card p-6 animate-fade-in">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Identity Monitoring</h2>
          <div className="space-y-3">
            {identityAlerts.map((alert) => (
              <div
                key={alert.id}
                className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg"
              >
                <div className="flex items-center space-x-4">
                  <div
                    className={`p-2 rounded-lg ${
                      alert.status === 'critical'
                        ? 'bg-red-100 dark:bg-red-900/30'
                        : alert.status === 'warning'
                        ? 'bg-yellow-100 dark:bg-yellow-900/30'
                        : 'bg-blue-100 dark:bg-blue-900/30'
                    }`}
                  >
                    <Lock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">{alert.user}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{alert.event}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">{alert.count} events</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{alert.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
