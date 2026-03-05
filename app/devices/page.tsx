'use client'

import { useState } from 'react'
import {
  Monitor,
  Server,
  Smartphone,
  Tablet,
  Laptop,
  Network,
  CheckCircle2,
  AlertCircle,
  XCircle,
  Search,
  Filter,
  Download,
  RefreshCw,
  Shield,
} from 'lucide-react'
import Breadcrumbs from '@/components/Breadcrumbs'
import ExportButton from '@/components/ExportButton'
import FilterDropdown from '@/components/FilterDropdown'

const devices = [
  {
    id: 1,
    name: 'DESKTOP-ABC123',
    type: 'desktop',
    os: 'Windows 11',
    status: 'online',
    lastSeen: '2 phút trước',
    compliance: 'compliant',
    patches: { installed: 45, pending: 2 },
    location: 'Hà Nội - Văn phòng',
    user: 'Nguyễn Văn A',
  },
  {
    id: 2,
    name: 'SERVER-PROD-01',
    type: 'server',
    os: 'Linux Ubuntu 22.04',
    status: 'online',
    lastSeen: '1 phút trước',
    compliance: 'compliant',
    patches: { installed: 120, pending: 0 },
    location: 'Data Center - Rack A1',
    user: 'System',
  },
  {
    id: 3,
    name: 'LAPTOP-XYZ789',
    type: 'laptop',
    os: 'macOS Sonoma',
    status: 'online',
    lastSeen: '5 phút trước',
    compliance: 'partial',
    patches: { installed: 38, pending: 5 },
    location: 'Remote',
    user: 'Trần Thị B',
  },
  {
    id: 4,
    name: 'MOBILE-001',
    type: 'mobile',
    os: 'iOS 17',
    status: 'offline',
    lastSeen: '2 giờ trước',
    compliance: 'non-compliant',
    patches: { installed: 12, pending: 3 },
    location: 'Remote',
    user: 'Lê Văn C',
  },
  {
    id: 5,
    name: 'TABLET-002',
    type: 'tablet',
    os: 'Android 13',
    status: 'online',
    lastSeen: '10 phút trước',
    compliance: 'compliant',
    patches: { installed: 28, pending: 1 },
    location: 'Hồ Chí Minh - Chi nhánh',
    user: 'Phạm Thị D',
  },
]

const typeOptions = [
  { label: 'Tất cả', value: 'all' },
  { label: 'Desktop', value: 'desktop' },
  { label: 'Server', value: 'server' },
  { label: 'Laptop', value: 'laptop' },
  { label: 'Mobile', value: 'mobile' },
  { label: 'Tablet', value: 'tablet' },
]

const statusOptions = [
  { label: 'Tất cả', value: 'all' },
  { label: 'Online', value: 'online' },
  { label: 'Offline', value: 'offline' },
]

const complianceOptions = [
  { label: 'Tất cả', value: 'all' },
  { label: 'Compliant', value: 'compliant' },
  { label: 'Partial', value: 'partial' },
  { label: 'Non-compliant', value: 'non-compliant' },
]

export default function DevicesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [complianceFilter, setComplianceFilter] = useState('all')

  const filteredDevices = devices.filter((device) => {
    if (typeFilter !== 'all' && device.type !== typeFilter) return false
    if (statusFilter !== 'all' && device.status !== statusFilter) return false
    if (complianceFilter !== 'all' && device.compliance !== complianceFilter) return false
    if (
      searchQuery &&
      !device.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !device.user.toLowerCase().includes(searchQuery.toLowerCase())
    )
      return false
    return true
  })

  const getDeviceIcon = (type: string) => {
    switch (type) {
      case 'desktop':
        return <Monitor className="h-5 w-5" />
      case 'server':
        return <Server className="h-5 w-5" />
      case 'laptop':
        return <Laptop className="h-5 w-5" />
      case 'mobile':
        return <Smartphone className="h-5 w-5" />
      case 'tablet':
        return <Tablet className="h-5 w-5" />
      default:
        return <Network className="h-5 w-5" />
    }
  }

  const getStatusColor = (status: string) => {
    return status === 'online'
      ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300'
      : 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-300'
  }

  const getComplianceColor = (compliance: string) => {
    switch (compliance) {
      case 'compliant':
        return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300'
      case 'partial':
        return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300'
      default:
        return 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300'
    }
  }

  const stats = {
    total: devices.length,
    online: devices.filter((d) => d.status === 'online').length,
    compliant: devices.filter((d) => d.compliance === 'compliant').length,
    pendingPatches: devices.reduce((sum, d) => sum + d.patches.pending, 0),
  }

  return (
    <div className="min-h-screen py-8 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50/50 via-white/30 to-gray-50/50 dark:from-gray-900/50 dark:via-gray-900/30 dark:to-gray-800/50" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Breadcrumbs items={[{ label: 'Device Management' }]} />

        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Device Management</h1>
              <p className="text-gray-600 dark:text-gray-400">Quản lý và giám sát tất cả các thiết bị trong hệ thống</p>
            </div>
            <div className="flex items-center space-x-3">
              <button className="flex items-center px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </button>
              <ExportButton data={filteredDevices} filename="devices" format="csv" />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Devices</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats.total}</p>
              </div>
              <Network className="h-12 w-12 text-primary-600 dark:text-primary-400 opacity-20" />
            </div>
          </div>
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Online</p>
                <p className="text-3xl font-bold text-green-600 dark:text-green-400">{stats.online}</p>
              </div>
              <CheckCircle2 className="h-12 w-12 text-green-600 dark:text-green-400 opacity-20" />
            </div>
          </div>
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Compliant</p>
                <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{stats.compliant}</p>
              </div>
              <Shield className="h-12 w-12 text-blue-600 dark:text-blue-400 opacity-20" />
            </div>
          </div>
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Pending Patches</p>
                <p className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">{stats.pendingPatches}</p>
              </div>
              <AlertCircle className="h-12 w-12 text-yellow-600 dark:text-yellow-400 opacity-20" />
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
                placeholder="Tìm kiếm thiết bị..."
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
          <FilterDropdown
            label="Compliance"
            options={complianceOptions}
            value={complianceFilter}
            onChange={setComplianceFilter}
            className="w-full sm:w-48"
          />
        </div>

        {/* Device List */}
        <div className="card p-6 animate-fade-in">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Device</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">OS</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Compliance</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Patches</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">User</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Location</th>
                </tr>
              </thead>
              <tbody>
                {filteredDevices.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="text-center py-8 text-gray-500 dark:text-gray-400">
                      Không tìm thấy thiết bị nào
                    </td>
                  </tr>
                ) : (
                  filteredDevices.map((device) => (
                    <tr
                      key={device.id}
                      className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                    >
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-3">
                          <div className="text-primary-600 dark:text-primary-400">
                            {getDeviceIcon(device.type)}
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900 dark:text-white">{device.name}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{device.type}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-gray-900 dark:text-white">{device.os}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${getStatusColor(device.status)}`}>
                          {device.status}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${getComplianceColor(device.compliance)}`}>
                          {device.compliance}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="text-sm">
                          <span className="text-gray-900 dark:text-white">{device.patches.installed}</span>
                          {device.patches.pending > 0 && (
                            <span className="text-yellow-600 dark:text-yellow-400 ml-2">
                              ({device.patches.pending} pending)
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-gray-900 dark:text-white">{device.user}</td>
                      <td className="py-3 px-4 text-gray-600 dark:text-gray-400">{device.location}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
