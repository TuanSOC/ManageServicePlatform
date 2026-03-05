'use client'

import { useState, useMemo } from 'react'
import { Shield, CheckCircle2, XCircle, AlertTriangle, FileText, Download, TrendingUp } from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts'
import Breadcrumbs from '@/components/Breadcrumbs'
import ExportButton from '@/components/ExportButton'
import Modal from '@/components/Modal'

const complianceFrameworks = [
  { name: 'ISO 27001', status: 'compliant', percentage: 100, lastCheck: '2024-03-01', patches: { compliant: 45, pending: 0 } },
  { name: 'GDPR', status: 'compliant', percentage: 98, lastCheck: '2024-03-01', patches: { compliant: 42, pending: 1 } },
  { name: 'SOC 2', status: 'partial', percentage: 85, lastCheck: '2024-02-28', patches: { compliant: 38, pending: 3 } },
  { name: 'HIPAA', status: 'compliant', percentage: 95, lastCheck: '2024-02-29', patches: { compliant: 40, pending: 2 } },
  { name: 'PCI DSS', status: 'non-compliant', percentage: 72, lastCheck: '2024-02-27', patches: { compliant: 35, pending: 8 } },
  { name: 'NIST', status: 'compliant', percentage: 92, lastCheck: '2024-03-01', patches: { compliant: 43, pending: 1 } },
]

const complianceData = [
  { name: 'Compliant', value: 4, color: '#10b981' },
  { name: 'Partial', value: 1, color: '#f59e0b' },
  { name: 'Non-compliant', value: 1, color: '#ef4444' },
]

const recentChecks = [
  { framework: 'ISO 27001', result: 'Passed', date: '2024-03-01', issues: 0 },
  { framework: 'GDPR', result: 'Passed', date: '2024-03-01', issues: 2 },
  { framework: 'SOC 2', result: 'Warning', date: '2024-02-28', issues: 5 },
  { framework: 'HIPAA', result: 'Passed', date: '2024-02-29', issues: 1 },
]

export default function CompliancePage() {
  const [selectedFramework, setSelectedFramework] = useState<string | null>(null)

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'compliant':
        return <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />
      case 'partial':
        return <AlertTriangle className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
      case 'non-compliant':
        return <XCircle className="h-5 w-5 text-red-600 dark:text-red-400" />
      default:
        return null
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'compliant':
        return 'bg-green-50 dark:bg-green-900/20 border-green-500 dark:border-green-400'
      case 'partial':
        return 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-500 dark:border-yellow-400'
      case 'non-compliant':
        return 'bg-red-50 dark:bg-red-900/20 border-red-500 dark:border-red-400'
      default:
        return 'bg-gray-50 dark:bg-gray-800 border-gray-500 dark:border-gray-600'
    }
  }

  return (
    <div className="min-h-screen py-8 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50/50 via-white/30 to-gray-50/50 dark:from-gray-900/50 dark:via-gray-900/30 dark:to-gray-800/50" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Breadcrumbs */}
        <Breadcrumbs items={[{ label: 'Compliance' }]} />

        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Compliance Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400">Quản lý và theo dõi tuân thủ các tiêu chuẩn bảo mật</p>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card card-hover p-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Overall Compliance</p>
                <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">90%</p>
              </div>
              <Shield className="h-12 w-12 text-primary-600 dark:text-primary-400 opacity-20" />
            </div>
          </div>
          <div className="card card-hover p-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Frameworks</p>
                <p className="text-3xl font-bold text-green-600 dark:text-green-400">{complianceFrameworks.length}</p>
              </div>
              <FileText className="h-12 w-12 text-green-600 dark:text-green-400 opacity-20" />
            </div>
          </div>
          <div className="card card-hover p-6 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Compliant</p>
                <p className="text-3xl font-bold text-green-600 dark:text-green-400">4</p>
              </div>
              <CheckCircle2 className="h-12 w-12 text-green-600 dark:text-green-400 opacity-20" />
            </div>
          </div>
          <div className="card card-hover p-6 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Issues</p>
                <p className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">8</p>
              </div>
              <AlertTriangle className="h-12 w-12 text-yellow-600 dark:text-yellow-400 opacity-20" />
            </div>
          </div>
        </div>

        {/* Compliance Status Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-1 card p-6 animate-fade-in">
            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Compliance Overview</h2>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={complianceData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {complianceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--card)', 
                    border: '1px solid var(--border)',
                    borderRadius: '8px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="lg:col-span-2 card p-6 animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Framework Status</h2>
              <ExportButton
                data={complianceFrameworks}
                filename="compliance-report"
                format="csv"
              />
            </div>
            <div className="space-y-3">
              {complianceFrameworks.map((framework) => (
                <div
                  key={framework.name}
                  className={`p-4 rounded-lg border-l-4 ${getStatusColor(framework.status)} cursor-pointer hover:shadow-md transition-all ${
                    selectedFramework === framework.name ? 'ring-2 ring-primary-500 dark:ring-primary-400' : ''
                  }`}
                  onClick={() => setSelectedFramework(framework.name === selectedFramework ? null : framework.name)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      {getStatusIcon(framework.status)}
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">{framework.name}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Last check: {framework.lastCheck}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">{framework.percentage}%</p>
                      <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-2">
                        <div
                          className={`h-2 rounded-full transition-all ${
                            framework.status === 'compliant'
                              ? 'bg-green-600 dark:bg-green-500'
                              : framework.status === 'partial'
                              ? 'bg-yellow-600 dark:bg-yellow-500'
                              : 'bg-red-600 dark:bg-red-500'
                          }`}
                          style={{ width: `${framework.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Framework Percentage Chart */}
        <div className="card p-6 mb-8 animate-fade-in">
          <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Framework Compliance Percentage</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={complianceFrameworks} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-gray-700" />
              <XAxis type="number" domain={[0, 100]} stroke="#6b7280" className="dark:stroke-gray-400" />
              <YAxis dataKey="name" type="category" stroke="#6b7280" className="dark:stroke-gray-400" width={120} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'var(--card)', 
                  border: '1px solid var(--border)',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="percentage" radius={[0, 8, 8, 0]}>
                {complianceFrameworks.map((entry) => (
                  <Cell
                    key={`cell-${entry.name}`}
                    fill={
                      entry.status === 'compliant'
                        ? '#10b981'
                        : entry.status === 'partial'
                        ? '#f59e0b'
                        : '#ef4444'
                    }
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Compliance Checks */}
        <div className="card p-6 mb-8 animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Recent Compliance Checks</h2>
            <ExportButton
              data={recentChecks}
              filename="compliance-checks"
              format="csv"
            />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Framework</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Result</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Issues</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Action</th>
                </tr>
              </thead>
              <tbody>
                {recentChecks.map((check) => (
                  <tr key={`${check.framework}-${check.date}`} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                    <td className="py-3 px-4 text-gray-900 dark:text-white">{check.framework}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-1 rounded text-sm ${
                          check.result === 'Passed'
                            ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300'
                            : check.result === 'Warning'
                            ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300'
                            : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300'
                        }`}
                      >
                        {check.result}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-600 dark:text-gray-400">{check.date}</td>
                    <td className="py-3 px-4">
                      <span className={check.issues > 0 ? 'text-yellow-600 dark:text-yellow-400 font-semibold' : 'text-green-600 dark:text-green-400'}>
                        {check.issues}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => setSelectedFramework(check.framework)}
                        className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 text-sm transition-colors"
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Patch Compliance */}
        <div className="card p-6 mb-8 animate-fade-in">
          <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Patch Compliance</h2>
          <div className="space-y-3">
            {complianceFrameworks.map((framework) => (
              <div key={`patch-${framework.name}`} className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-gray-900 dark:text-white">{framework.name}</h3>
                  <span className={`px-2 py-1 rounded text-xs font-semibold ${
                    framework.patches.pending === 0
                      ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300'
                      : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300'
                  }`}>
                    {framework.patches.pending === 0 ? 'Compliant' : `${framework.patches.pending} Pending`}
                  </span>
                </div>
                <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                  <span>Compliant: {framework.patches.compliant}</span>
                  {framework.patches.pending > 0 && (
                    <span className="text-yellow-600 dark:text-yellow-400">
                      Pending: {framework.patches.pending}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card card-hover p-6">
            <FileText className="h-8 w-8 text-primary-600 dark:text-primary-400 mb-3" />
            <h3 className="font-semibold mb-2 text-gray-900 dark:text-white">Automated Reports</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Tự động tạo báo cáo compliance theo lịch định kỳ
            </p>
          </div>
          <div className="card card-hover p-6">
            <TrendingUp className="h-8 w-8 text-primary-600 dark:text-primary-400 mb-3" />
            <h3 className="font-semibold mb-2 text-gray-900 dark:text-white">Continuous Monitoring</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Giám sát liên tục và cảnh báo khi có vi phạm compliance
            </p>
          </div>
          <div className="card card-hover p-6">
            <Shield className="h-8 w-8 text-primary-600 dark:text-primary-400 mb-3" />
            <h3 className="font-semibold mb-2 text-gray-900 dark:text-white">Policy Enforcement</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Tự động thực thi chính sách và đảm bảo tuân thủ
            </p>
          </div>
        </div>

        {/* Framework Detail Modal */}
        {selectedFramework && (
          <Modal
            isOpen={!!selectedFramework}
            onClose={() => setSelectedFramework(null)}
            title={`Chi tiết ${selectedFramework}`}
            size="lg"
          >
            {(() => {
              const framework = complianceFrameworks.find(f => f.name === selectedFramework)
              if (!framework) return null
              return (
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(framework.status)}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{framework.name}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Status: {framework.status}</p>
                    </div>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Compliance Percentage</p>
                    <div className="flex items-center space-x-4">
                      <span className="text-3xl font-bold text-gray-900 dark:text-white">{framework.percentage}%</span>
                      <div className="flex-1 bg-gray-200 dark:bg-gray-600 rounded-full h-3">
                        <div
                          className={`h-3 rounded-full ${
                            framework.status === 'compliant'
                              ? 'bg-green-600 dark:bg-green-500'
                              : framework.status === 'partial'
                              ? 'bg-yellow-600 dark:bg-yellow-500'
                              : 'bg-red-600 dark:bg-red-500'
                          }`}
                          style={{ width: `${framework.percentage}%` }}
                        />
                      </div>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Last Check</p>
                    <p className="text-gray-600 dark:text-gray-400">{framework.lastCheck}</p>
                  </div>
                  <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {framework.status === 'compliant'
                        ? 'Framework này đang tuân thủ đầy đủ các yêu cầu.'
                        : framework.status === 'partial'
                        ? 'Framework này đang tuân thủ một phần các yêu cầu. Cần xem xét và cải thiện.'
                        : 'Framework này không tuân thủ các yêu cầu. Cần hành động ngay lập tức.'}
                    </p>
                  </div>
                </div>
              )
            })()}
          </Modal>
        )}
      </div>
    </div>
  )
}
