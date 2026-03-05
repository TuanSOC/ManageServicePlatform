'use client'

import { useState, useEffect, useMemo } from 'react'
import { Activity, Server, AlertCircle, TrendingUp, Clock, Zap } from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, LineChart, Line } from 'recharts'
import SearchBar from '@/components/SearchBar'
import FilterDropdown from '@/components/FilterDropdown'
import LoadingSpinner from '@/components/LoadingSpinner'
import Breadcrumbs from '@/components/Breadcrumbs'
import ExportButton from '@/components/ExportButton'

// Generate more realistic time series data
const generateMockMetrics = () => {
  const times = []
  for (let hour = 0; hour < 24; hour++) {
    const time = `${hour.toString().padStart(2, '0')}:00`
    const baseCpu = 40 + Math.sin(hour / 24 * Math.PI * 2) * 20 + Math.random() * 10
    const baseMemory = 60 + Math.cos(hour / 24 * Math.PI * 2) * 15 + Math.random() * 8
    const baseNetwork = 100 + Math.sin(hour / 12 * Math.PI) * 50 + Math.random() * 30
    times.push({
      time,
      cpu: Math.round(Math.max(0, Math.min(100, baseCpu))),
      memory: Math.round(Math.max(0, Math.min(100, baseMemory))),
      network: Math.round(Math.max(0, baseNetwork)),
    })
  }
  return times
}

const mockMetrics = generateMockMetrics()

const mockAlerts = [
  { id: 1, severity: 'high', service: 'API Gateway', message: 'Response time exceeded threshold', time: '2 phút trước' },
  { id: 2, severity: 'medium', service: 'Database', message: 'Connection pool usage high', time: '15 phút trước' },
  { id: 3, severity: 'low', service: 'Cache', message: 'Cache hit rate below average', time: '1 giờ trước' },
]

const severityOptions = [
  { label: 'Tất cả', value: 'all' },
  { label: 'Cao', value: 'high' },
  { label: 'Trung bình', value: 'medium' },
  { label: 'Thấp', value: 'low' },
]

export default function MonitoringPage() {
  const [uptime, setUptime] = useState(99.9)
  const [activeServices, setActiveServices] = useState(247)
  const [responseTime, setResponseTime] = useState(45)
  const [loading, setLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [severityFilter, setSeverityFilter] = useState('all')

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setUptime(prev => Math.min(99.99, prev + Math.random() * 0.01))
      setResponseTime(prev => Math.max(30, prev + (Math.random() - 0.5) * 5))
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const filteredAlerts = useMemo(() => {
    let filtered = mockAlerts

    if (severityFilter !== 'all') {
      filtered = filtered.filter(alert => alert.severity === severityFilter)
    }

    if (searchQuery) {
      filtered = filtered.filter(alert =>
        alert.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
        alert.message.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    return filtered
  }, [searchQuery, severityFilter])

  return (
    <div className="min-h-screen py-8 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50/50 via-white/30 to-gray-50/50 dark:from-gray-900/50 dark:via-gray-900/30 dark:to-gray-800/50" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Breadcrumbs */}
        <Breadcrumbs items={[{ label: 'Monitoring' }]} />

        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Monitoring Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400">Giám sát real-time hệ thống và dịch vụ</p>
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4 animate-slide-up">
          <div className="flex-1">
            <SearchBar
              placeholder="Tìm kiếm alerts..."
              onSearch={setSearchQuery}
            />
          </div>
          <FilterDropdown
            label="Mức độ"
            options={severityOptions}
            value={severityFilter}
            onChange={setSeverityFilter}
            className="w-full sm:w-48"
          />
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="card card-hover p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Uptime</p>
                  <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{uptime.toFixed(2)}%</p>
                  <p className="text-xs text-green-600 dark:text-green-400 mt-1">↑ +0.05%</p>
                </div>
                <Activity className="h-12 w-12 text-primary-600 dark:text-primary-400 opacity-20" />
              </div>
            </div>
          </div>
          <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="card card-hover p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Active Services</p>
                  <p className="text-3xl font-bold text-green-600 dark:text-green-400">{activeServices}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">All healthy</p>
                </div>
                <Server className="h-12 w-12 text-green-600 dark:text-green-400 opacity-20" />
              </div>
            </div>
          </div>
          <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <div className="card card-hover p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Response Time</p>
                  <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{responseTime.toFixed(0)}ms</p>
                  <p className="text-xs text-green-600 dark:text-green-400 mt-1">↓ -2ms</p>
                </div>
                <Clock className="h-12 w-12 text-blue-600 dark:text-blue-400 opacity-20" />
              </div>
            </div>
          </div>
          <div className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <div className="card card-hover p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Active Alerts</p>
                  <p className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">{filteredAlerts.length}</p>
                  <p className="text-xs text-yellow-600 dark:text-yellow-400 mt-1">Requires attention</p>
                </div>
                <AlertCircle className="h-12 w-12 text-yellow-600 dark:text-yellow-400 opacity-20" />
              </div>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="card p-6 animate-fade-in">
            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">CPU & Memory Usage</h2>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={mockMetrics}>
                <defs>
                  <linearGradient id="colorCpu" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorMemory" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-gray-700" />
                <XAxis 
                  dataKey="time" 
                  stroke="#6b7280" 
                  className="dark:stroke-gray-400"
                  tick={{ fontSize: 12 }}
                />
                <YAxis 
                  stroke="#6b7280" 
                  className="dark:stroke-gray-400"
                  domain={[0, 100]}
                  tick={{ fontSize: 12 }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--card)', 
                    border: '1px solid var(--border)',
                    borderRadius: '8px',
                    color: 'var(--foreground)'
                  }}
                />
                <Area type="monotone" dataKey="cpu" stackId="1" stroke="#0ea5e9" fill="url(#colorCpu)" name="CPU %" />
                <Area type="monotone" dataKey="memory" stackId="1" stroke="#10b981" fill="url(#colorMemory)" name="Memory %" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="card p-6 animate-fade-in">
            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Network Traffic</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={mockMetrics}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-gray-700" />
                <XAxis 
                  dataKey="time" 
                  stroke="#6b7280" 
                  className="dark:stroke-gray-400"
                  tick={{ fontSize: 12 }}
                />
                <YAxis 
                  stroke="#6b7280" 
                  className="dark:stroke-gray-400"
                  tick={{ fontSize: 12 }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--card)', 
                    border: '1px solid var(--border)',
                    borderRadius: '8px',
                    color: 'var(--foreground)'
                  }}
                />
                <Bar dataKey="network" fill="#8b5cf6" radius={[8, 8, 0, 0]} name="Network (Mbps)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Additional Chart - Response Time Trend */}
        <div className="card p-6 mb-8 animate-fade-in">
          <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Response Time Trend (24h)</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={mockMetrics.slice(0, 12)}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-gray-700" />
              <XAxis 
                dataKey="time" 
                stroke="#6b7280" 
                className="dark:stroke-gray-400"
                tick={{ fontSize: 11 }}
              />
              <YAxis 
                stroke="#6b7280" 
                className="dark:stroke-gray-400"
                domain={[30, 60]}
                tick={{ fontSize: 11 }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'var(--card)', 
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  color: 'var(--foreground)'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="cpu" 
                stroke="#0ea5e9" 
                strokeWidth={2}
                dot={{ r: 3 }}
                name="Response Time (ms)"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Alerts */}
        <div className="card p-6 animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Recent Alerts</h2>
            <div className="flex items-center space-x-3">
              <ExportButton
                data={filteredAlerts}
                filename="monitoring-alerts"
                format="csv"
              />
              <AlertCircle className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
            </div>
          </div>
          {loading ? (
            <div className="flex justify-center py-8">
              <LoadingSpinner />
            </div>
          ) : filteredAlerts.length === 0 ? (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
              Không có alerts nào phù hợp với bộ lọc
            </div>
          ) : (
            <div className="space-y-3">
              {filteredAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`p-4 rounded-lg border-l-4 transition-all hover:shadow-md ${
                    alert.severity === 'high'
                      ? 'bg-red-50 dark:bg-red-900/20 border-red-500 dark:border-red-400'
                      : alert.severity === 'medium'
                      ? 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-500 dark:border-yellow-400'
                      : 'bg-blue-50 dark:bg-blue-900/20 border-blue-500 dark:border-blue-400'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">{alert.service}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{alert.message}</p>
                    </div>
                    <span className="text-xs text-gray-500 dark:text-gray-400">{alert.time}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Dependency Mapping */}
        <div className="card p-6 mb-8 animate-fade-in">
          <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Dependency Mapping</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">API Gateway</h3>
              <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                <div>→ Load Balancer</div>
                <div>→ Application Server</div>
                <div>→ Database</div>
              </div>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Application Server</h3>
              <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                <div>→ Database</div>
                <div>→ Cache</div>
                <div>→ Message Queue</div>
              </div>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Database</h3>
              <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                <div>→ Backup Storage</div>
                <div>→ Replication</div>
              </div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card card-hover p-6">
            <TrendingUp className="h-8 w-8 text-primary-600 dark:text-primary-400 mb-3" />
            <h3 className="font-semibold mb-2 text-gray-900 dark:text-white">Performance Analytics</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Phân tích chi tiết hiệu suất hệ thống với các metrics và trends
            </p>
          </div>
          <div className="card card-hover p-6">
            <Zap className="h-8 w-8 text-primary-600 dark:text-primary-400 mb-3" />
            <h3 className="font-semibold mb-2 text-gray-900 dark:text-white">Real-time Monitoring</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Giám sát theo thời gian thực với cập nhật tự động mỗi giây
            </p>
          </div>
          <div className="card card-hover p-6">
            <AlertCircle className="h-8 w-8 text-primary-600 dark:text-primary-400 mb-3" />
            <h3 className="font-semibold mb-2 text-gray-900 dark:text-white">Smart Alerting</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Cảnh báo thông minh với phân loại mức độ nghiêm trọng
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
