'use client'

import { useState, useEffect } from 'react'
import {
  Activity,
  Shield,
  Workflow,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  CheckCircle2,
  Clock,
  Server,
  Users,
  Zap,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react'
import Link from 'next/link'
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts'
import Breadcrumbs from '@/components/Breadcrumbs'
import StatsCard from '@/components/StatsCard'

// Mock data
const systemHealthData = [
  { time: '00:00', value: 98.5 },
  { time: '04:00', value: 99.2 },
  { time: '08:00', value: 99.8 },
  { time: '12:00', value: 99.5 },
  { time: '16:00', value: 99.9 },
  { time: '20:00', value: 99.7 },
]

const serviceDistribution = [
  { name: 'API Services', value: 45, color: '#0ea5e9' },
  { name: 'Database', value: 25, color: '#10b981' },
  { name: 'Cache', value: 15, color: '#f59e0b' },
  { name: 'Queue', value: 10, color: '#8b5cf6' },
  { name: 'Storage', value: 5, color: '#ef4444' },
]

const complianceTrend = [
  { month: 'T1', compliant: 85, partial: 10, nonCompliant: 5 },
  { month: 'T2', compliant: 88, partial: 8, nonCompliant: 4 },
  { month: 'T3', compliant: 90, partial: 7, nonCompliant: 3 },
  { month: 'T4', compliant: 92, partial: 6, nonCompliant: 2 },
]

const recentActivities = [
  { id: 1, type: 'workflow', action: 'Deployment Pipeline completed', time: '2 phút trước', status: 'success' },
  { id: 2, type: 'alert', action: 'High CPU usage detected', time: '15 phút trước', status: 'warning' },
  { id: 3, type: 'compliance', action: 'ISO 27001 check passed', time: '1 giờ trước', status: 'success' },
  { id: 4, type: 'workflow', action: 'Backup Automation started', time: '2 giờ trước', status: 'info' },
]

export default function DashboardPage() {
  const [uptime, setUptime] = useState(99.9)
  const [activeServices, setActiveServices] = useState(247)
  const [complianceScore, setComplianceScore] = useState(92)
  const [activeWorkflows, setActiveWorkflows] = useState(12)

  useEffect(() => {
    const interval = setInterval(() => {
      setUptime((prev) => Math.min(99.99, prev + Math.random() * 0.01))
      setComplianceScore((prev) => Math.min(100, prev + Math.random() * 0.1))
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen py-8 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 opacity-50" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Breadcrumbs items={[{ label: 'Dashboard' }]} />

        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Dashboard Tổng quan
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Tổng quan về hệ thống, dịch vụ và hoạt động của bạn
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <select className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                <option>Hôm nay</option>
                <option>7 ngày qua</option>
                <option>30 ngày qua</option>
                <option>3 tháng qua</option>
              </select>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="System Uptime"
            value={`${uptime.toFixed(2)}%`}
            icon={Activity}
            color="primary"
            trend={{ value: 0.05, isPositive: true }}
            className="animate-fade-in-up"
            style={{ animationDelay: '0.1s' }}
          />
          <StatsCard
            title="Active Services"
            value={activeServices}
            icon={Server}
            color="green"
            className="animate-fade-in-up"
            style={{ animationDelay: '0.2s' }}
          />
          <StatsCard
            title="Compliance Score"
            value={`${complianceScore.toFixed(0)}%`}
            icon={Shield}
            color="blue"
            trend={{ value: 2.5, isPositive: true }}
            className="animate-fade-in-up"
            style={{ animationDelay: '0.3s' }}
          />
          <StatsCard
            title="Active Workflows"
            value={activeWorkflows}
            icon={Workflow}
            color="yellow"
            className="animate-fade-in-up"
            style={{ animationDelay: '0.4s' }}
          />
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* System Health */}
          <div className="card p-6 animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">System Health (24h)</h2>
              <Link
                href="/monitoring"
                className="text-sm text-primary-600 dark:text-primary-400 hover:underline flex items-center"
              >
                Xem chi tiết
                <ArrowUpRight className="h-4 w-4 ml-1" />
              </Link>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={systemHealthData}>
                <defs>
                  <linearGradient id="colorHealth" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-gray-700" />
                <XAxis dataKey="time" stroke="#6b7280" className="dark:stroke-gray-400" />
                <YAxis domain={[95, 100]} stroke="#6b7280" className="dark:stroke-gray-400" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--card)',
                    border: '1px solid var(--border)',
                    borderRadius: '8px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#10b981"
                  fill="url(#colorHealth)"
                  name="Health %"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Service Distribution */}
          <div className="card p-6 animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Service Distribution</h2>
              <Link
                href="/monitoring"
                className="text-sm text-primary-600 dark:text-primary-400 hover:underline flex items-center"
              >
                Xem tất cả
                <ArrowUpRight className="h-4 w-4 ml-1" />
              </Link>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={serviceDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {serviceDistribution.map((entry) => (
                    <Cell key={`cell-${entry.name}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--card)',
                    border: '1px solid var(--border)',
                    borderRadius: '8px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Compliance Trend */}
        <div className="card p-6 mb-8 animate-fade-in-up group hover:shadow-2xl transition-all duration-500" style={{ animationDelay: '0.3s' }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
              Compliance Trend (Quý)
            </h2>
            <Link
              href="/compliance"
              className="text-sm text-primary-600 dark:text-primary-400 hover:underline flex items-center"
            >
              Xem báo cáo đầy đủ
              <ArrowUpRight className="h-4 w-4 ml-1" />
            </Link>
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

        {/* Quick Actions & Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Quick Actions */}
          <div className="lg:col-span-1 card p-6 animate-fade-in">
            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Thao tác nhanh</h2>
            <div className="space-y-3">
              <Link
                href="/monitoring"
                className="flex items-center p-3 rounded-lg bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <Activity className="h-5 w-5 text-primary-600 dark:text-primary-400 mr-3" />
                <span className="text-gray-900 dark:text-white">Xem Monitoring</span>
              </Link>
              <Link
                href="/compliance"
                className="flex items-center p-3 rounded-lg bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <Shield className="h-5 w-5 text-primary-600 dark:text-primary-400 mr-3" />
                <span className="text-gray-900 dark:text-white">Kiểm tra Compliance</span>
              </Link>
              <Link
                href="/orchestration"
                className="flex items-center p-3 rounded-lg bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <Workflow className="h-5 w-5 text-primary-600 dark:text-primary-400 mr-3" />
                <span className="text-gray-900 dark:text-white">Quản lý Workflows</span>
              </Link>
              <Link
                href="/settings"
                className="flex items-center p-3 rounded-lg bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <Zap className="h-5 w-5 text-primary-600 dark:text-primary-400 mr-3" />
                <span className="text-gray-900 dark:text-white">Cài đặt hệ thống</span>
              </Link>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="lg:col-span-2 card p-6 animate-fade-in-up group hover:shadow-2xl transition-all duration-500" style={{ animationDelay: '0.5s' }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
                Hoạt động gần đây
              </h2>
              <Link
                href="/activity"
                className="text-sm text-primary-600 dark:text-primary-400 hover:underline"
              >
                Xem tất cả
              </Link>
            </div>
            <div className="space-y-4">
              {recentActivities.map((activity) => {
                const getIcon = () => {
                  switch (activity.type) {
                    case 'workflow':
                      return <Workflow className="h-5 w-5" />
                    case 'alert':
                      return <AlertCircle className="h-5 w-5" />
                    case 'compliance':
                      return <Shield className="h-5 w-5" />
                    default:
                      return <Activity className="h-5 w-5" />
                  }
                }

                const getStatusColor = () => {
                  switch (activity.status) {
                    case 'success':
                      return 'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20'
                    case 'warning':
                      return 'text-yellow-600 dark:text-yellow-400 bg-yellow-50 dark:bg-yellow-900/20'
                    case 'info':
                      return 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
                    default:
                      return 'text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-800'
                  }
                }

                return (
                  <div
                    key={activity.id}
                    className="flex items-start space-x-4 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                  >
                    <div className={`p-2 rounded-lg ${getStatusColor()}`}>{getIcon()}</div>
                    <div className="flex-1">
                      <p className="text-gray-900 dark:text-white font-medium">{activity.action}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{activity.time}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Performance Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900 dark:text-white">Performance</h3>
              <TrendingUp className="h-5 w-5 text-green-600 dark:text-green-400" />
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mb-2">98.5%</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">↑ 2.3% so với tháng trước</p>
          </div>
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900 dark:text-white">Security</h3>
              <Shield className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mb-2">A+</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Không có lỗ hổng nghiêm trọng</p>
          </div>
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900 dark:text-white">Efficiency</h3>
              <Zap className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mb-2">94%</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Tối ưu hóa tốt</p>
          </div>
        </div>
      </div>
    </div>
  )
}
