'use client'

import { useState } from 'react'
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  XCircle,
  Search,
  Filter,
  Plus,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react'
import Breadcrumbs from '@/components/Breadcrumbs'
import ExportButton from '@/components/ExportButton'
import FilterDropdown from '@/components/FilterDropdown'
import Modal from '@/components/Modal'

const incidents = [
  {
    id: 1,
    title: 'High CPU Usage on API Gateway',
    severity: 'high',
    status: 'open',
    assignedTo: 'Nguyễn Văn A',
    createdAt: '2024-03-02T10:30:00Z',
    updatedAt: '2024-03-02T10:45:00Z',
    description: 'CPU usage exceeded 85% threshold for more than 15 minutes',
    affectedServices: ['API Gateway', 'Load Balancer'],
    priority: 'P1',
  },
  {
    id: 2,
    title: 'Database Connection Pool Exhausted',
    severity: 'critical',
    status: 'in-progress',
    assignedTo: 'Trần Thị B',
    createdAt: '2024-03-02T09:15:00Z',
    updatedAt: '2024-03-02T10:20:00Z',
    description: 'Database connection pool reached maximum capacity',
    affectedServices: ['Database', 'Application Server'],
    priority: 'P0',
  },
  {
    id: 3,
    title: 'SSL Certificate Expiring Soon',
    severity: 'medium',
    status: 'resolved',
    assignedTo: 'Lê Văn C',
    createdAt: '2024-03-01T14:00:00Z',
    updatedAt: '2024-03-02T08:30:00Z',
    description: 'SSL certificate for api.example.com expires in 7 days',
    affectedServices: ['API Gateway'],
    priority: 'P2',
  },
  {
    id: 4,
    title: 'Memory Leak Detected',
    severity: 'high',
    status: 'open',
    assignedTo: 'Phạm Thị D',
    createdAt: '2024-03-02T08:00:00Z',
    updatedAt: '2024-03-02T08:15:00Z',
    description: 'Memory usage continuously increasing in application service',
    affectedServices: ['Application Server'],
    priority: 'P1',
  },
]

const statusOptions = [
  { label: 'Tất cả', value: 'all' },
  { label: 'Open', value: 'open' },
  { label: 'In Progress', value: 'in-progress' },
  { label: 'Resolved', value: 'resolved' },
  { label: 'Closed', value: 'closed' },
]

const severityOptions = [
  { label: 'Tất cả', value: 'all' },
  { label: 'Critical', value: 'critical' },
  { label: 'High', value: 'high' },
  { label: 'Medium', value: 'medium' },
  { label: 'Low', value: 'low' },
]

export default function IncidentsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [severityFilter, setSeverityFilter] = useState('all')
  const [selectedIncident, setSelectedIncident] = useState<number | null>(null)
  const [showCreateModal, setShowCreateModal] = useState(false)

  const filteredIncidents = incidents.filter((incident) => {
    if (statusFilter !== 'all' && incident.status !== statusFilter) return false
    if (severityFilter !== 'all' && incident.severity !== severityFilter) return false
    if (
      searchQuery &&
      !incident.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !incident.description.toLowerCase().includes(searchQuery.toLowerCase())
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

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'resolved':
      case 'closed':
        return <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />
      case 'in-progress':
        return <Clock className="h-5 w-5 text-blue-600 dark:text-blue-400" />
      default:
        return <AlertTriangle className="h-5 w-5 text-orange-600 dark:text-orange-400" />
    }
  }

  const stats = {
    total: incidents.length,
    open: incidents.filter((i) => i.status === 'open').length,
    inProgress: incidents.filter((i) => i.status === 'in-progress').length,
    resolved: incidents.filter((i) => i.status === 'resolved').length,
  }

  return (
    <div className="min-h-screen py-8 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50/50 via-white/30 to-gray-50/50 dark:from-gray-900/50 dark:via-gray-900/30 dark:to-gray-800/50" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Breadcrumbs items={[{ label: 'Incident Management' }]} />

        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Incident Management</h1>
              <p className="text-gray-600 dark:text-gray-400">Quản lý và xử lý các sự cố hệ thống</p>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setShowCreateModal(true)}
                className="flex items-center px-4 py-2 bg-primary-600 dark:bg-primary-500 text-white rounded-lg hover:bg-primary-700 dark:hover:bg-primary-600 transition-colors"
              >
                <Plus className="h-4 w-4 mr-2" />
                Tạo Incident
              </button>
              <ExportButton data={filteredIncidents} filename="incidents" format="csv" />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Incidents</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats.total}</p>
              </div>
              <AlertTriangle className="h-12 w-12 text-primary-600 dark:text-primary-400 opacity-20" />
            </div>
          </div>
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Open</p>
                <p className="text-3xl font-bold text-orange-600 dark:text-orange-400">{stats.open}</p>
              </div>
              <Clock className="h-12 w-12 text-orange-600 dark:text-orange-400 opacity-20" />
            </div>
          </div>
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">In Progress</p>
                <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{stats.inProgress}</p>
              </div>
              <Zap className="h-12 w-12 text-blue-600 dark:text-blue-400 opacity-20" />
            </div>
          </div>
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Resolved</p>
                <p className="text-3xl font-bold text-green-600 dark:text-green-400">{stats.resolved}</p>
              </div>
              <CheckCircle2 className="h-12 w-12 text-green-600 dark:text-green-400 opacity-20" />
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4 animate-slide-up">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Tìm kiếm incidents..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-400"
              />
            </div>
          </div>
          <FilterDropdown
            label="Trạng thái"
            options={statusOptions}
            value={statusFilter}
            onChange={setStatusFilter}
            className="w-full sm:w-48"
          />
          <FilterDropdown
            label="Mức độ"
            options={severityOptions}
            value={severityFilter}
            onChange={setSeverityFilter}
            className="w-full sm:w-48"
          />
        </div>

        {/* Incidents List */}
        <div className="space-y-4 animate-fade-in">
          {filteredIncidents.map((incident) => (
            <div
              key={incident.id}
              className={`card p-6 border-l-4 cursor-pointer hover:shadow-lg transition-all ${getSeverityColor(incident.severity)}`}
              onClick={() => setSelectedIncident(incident.id)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    {getStatusIcon(incident.status)}
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{incident.title}</h3>
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${getSeverityColor(incident.severity)}`}>
                      {incident.priority}
                    </span>
                    <span className="px-2 py-1 rounded text-xs font-semibold bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 capitalize">
                      {incident.status}
                    </span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mb-3">{incident.description}</p>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>Assigned to: {incident.assignedTo}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>Created: {new Date(incident.createdAt).toLocaleString('vi-VN')}</span>
                    </div>
                    <div>
                      <span className="font-medium">Affected:</span>{' '}
                      {incident.affectedServices.join(', ')}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Incident Detail Modal */}
        {selectedIncident && (
          <Modal
            isOpen={!!selectedIncident}
            onClose={() => setSelectedIncident(null)}
            title="Incident Details"
            size="lg"
          >
            {(() => {
              const incident = incidents.find((i) => i.id === selectedIncident)
              if (!incident) return null
              return (
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Title</h3>
                    <p className="text-gray-700 dark:text-gray-300">{incident.title}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Description</h3>
                    <p className="text-gray-700 dark:text-gray-300">{incident.description}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Severity</h3>
                      <span className={`px-3 py-1 rounded text-sm font-semibold ${getSeverityColor(incident.severity)}`}>
                        {incident.severity}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Priority</h3>
                      <span className="px-3 py-1 rounded text-sm font-semibold bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                        {incident.priority}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Status</h3>
                      <span className="px-3 py-1 rounded text-sm font-semibold bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 capitalize">
                        {incident.status}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Assigned To</h3>
                      <p className="text-gray-700 dark:text-gray-300">{incident.assignedTo}</p>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Affected Services</h3>
                    <div className="flex flex-wrap gap-2">
                      {incident.affectedServices.map((service, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded text-sm"
                        >
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Created At</h3>
                      <p className="text-gray-700 dark:text-gray-300">
                        {new Date(incident.createdAt).toLocaleString('vi-VN')}
                      </p>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Last Updated</h3>
                      <p className="text-gray-700 dark:text-gray-300">
                        {new Date(incident.updatedAt).toLocaleString('vi-VN')}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })()}
          </Modal>
        )}

        {/* Create Incident Modal */}
        {showCreateModal && (
          <Modal
            isOpen={showCreateModal}
            onClose={() => setShowCreateModal(false)}
            title="Tạo Incident Mới"
            size="md"
          >
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
                  Title
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  placeholder="Nhập tiêu đề incident..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
                  Description
                </label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  placeholder="Mô tả chi tiết về incident..."
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
                    Severity
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                    <option>Critical</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
                    Priority
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                    <option>P3</option>
                    <option>P2</option>
                    <option>P1</option>
                    <option>P0</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  Hủy
                </button>
                <button className="px-4 py-2 bg-primary-600 dark:bg-primary-500 text-white rounded-lg hover:bg-primary-700 dark:hover:bg-primary-600 transition-colors">
                  Tạo Incident
                </button>
              </div>
            </div>
          </Modal>
        )}
      </div>
    </div>
  )
}
