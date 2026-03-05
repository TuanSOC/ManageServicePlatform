'use client'

import { useState, useMemo } from 'react'
import { Workflow, Play, Pause, CheckCircle2, Clock, Zap, GitBranch, Settings, AlertCircle } from 'lucide-react'
import Breadcrumbs from '@/components/Breadcrumbs'
import ExportButton from '@/components/ExportButton'

const workflows = [
  {
    id: 1,
    name: 'Deployment Pipeline',
    status: 'running',
    progress: 65,
    steps: ['Build', 'Test', 'Deploy', 'Verify'],
    currentStep: 2,
    duration: '5m 23s',
    nextRun: null,
  },
  {
    id: 2,
    name: 'Backup Automation',
    status: 'completed',
    progress: 100,
    steps: ['Snapshot', 'Compress', 'Upload', 'Verify'],
    currentStep: 4,
    duration: '2m 15s',
    nextRun: '2024-03-02 02:00',
  },
  {
    id: 3,
    name: 'Security Scan',
    status: 'scheduled',
    progress: 0,
    steps: ['Scan', 'Analyze', 'Report'],
    currentStep: 0,
    duration: null,
    nextRun: '2024-03-02 01:00',
  },
  {
    id: 4,
    name: 'Compliance Check',
    status: 'pending',
    progress: 0,
    steps: ['Check', 'Validate', 'Report'],
    currentStep: 0,
    duration: null,
    nextRun: 'On trigger',
  },
  {
    id: 5,
    name: 'Database Optimization',
    status: 'running',
    progress: 35,
    steps: ['Analyze', 'Optimize', 'Verify'],
    currentStep: 1,
    duration: '3m 12s',
    nextRun: null,
  },
]

const events = [
  { id: 1, type: 'workflow_started', workflow: 'Deployment Pipeline', time: '2 phút trước', icon: Play },
  { id: 2, type: 'workflow_completed', workflow: 'Backup Automation', time: '15 phút trước', icon: CheckCircle2 },
  { id: 3, type: 'alert_triggered', workflow: 'Security Scan', time: '1 giờ trước', icon: AlertCircle },
  { id: 4, type: 'workflow_scheduled', workflow: 'Compliance Check', time: '2 giờ trước', icon: Clock },
]

export default function OrchestrationPage() {
  const [selectedWorkflow, setSelectedWorkflow] = useState<number | null>(null)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running':
        return 'bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300 border-blue-500 dark:border-blue-400'
      case 'completed':
        return 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-300 border-green-500 dark:border-green-400'
      case 'scheduled':
        return 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-300 border-yellow-500 dark:border-yellow-400'
      case 'pending':
        return 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-300 border-gray-500 dark:border-gray-600'
      default:
        return 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-300 border-gray-500 dark:border-gray-600'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'running':
        return <Play className="h-4 w-4" />
      case 'completed':
        return <CheckCircle2 className="h-4 w-4" />
      case 'scheduled':
        return <Clock className="h-4 w-4" />
      default:
        return <Pause className="h-4 w-4" />
    }
  }

  return (
    <div className="min-h-screen py-8 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50/50 via-white/30 to-gray-50/50 dark:from-gray-900/50 dark:via-gray-900/30 dark:to-gray-800/50" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Breadcrumbs */}
        <Breadcrumbs items={[{ label: 'Orchestration' }]} />

        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Orchestration Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400">Quản lý và điều phối các workflow tự động</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card card-hover p-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Active Workflows</p>
                <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">2</p>
              </div>
              <Workflow className="h-12 w-12 text-blue-600 dark:text-blue-400 opacity-20" />
            </div>
          </div>
          <div className="card card-hover p-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Completed Today</p>
                <p className="text-3xl font-bold text-green-600 dark:text-green-400">12</p>
              </div>
              <CheckCircle2 className="h-12 w-12 text-green-600 dark:text-green-400 opacity-20" />
            </div>
          </div>
          <div className="card card-hover p-6 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Scheduled</p>
                <p className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">5</p>
              </div>
              <Clock className="h-12 w-12 text-yellow-600 dark:text-yellow-400 opacity-20" />
            </div>
          </div>
          <div className="card card-hover p-6 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Success Rate</p>
                <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">98%</p>
              </div>
              <Zap className="h-12 w-12 text-primary-600 dark:text-primary-400 opacity-20" />
            </div>
          </div>
        </div>

        {/* Workflows */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {workflows.map((workflow) => (
            <div
              key={workflow.id}
              className={`card p-6 border-l-4 ${getStatusColor(workflow.status).split(' ')[2]}`}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <Workflow className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{workflow.name}</h3>
                  </div>
                  <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-semibold ${getStatusColor(workflow.status)}`}>
                    {getStatusIcon(workflow.status)}
                    <span className="ml-1 capitalize">{workflow.status}</span>
                  </span>
                </div>
                {workflow.duration && (
                  <span className="text-sm text-gray-600 dark:text-gray-400">{workflow.duration}</span>
                )}
              </div>

              {/* Progress */}
              {workflow.progress > 0 && (
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600 dark:text-gray-400">Progress</span>
                    <span className="font-semibold text-gray-900 dark:text-white">{workflow.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all ${
                        workflow.status === 'completed' ? 'bg-green-600 dark:bg-green-500' : 'bg-blue-600 dark:bg-blue-500'
                      }`}
                      style={{ width: `${workflow.progress}%` }}
                    ></div>
                  </div>
                </div>
              )}

              {/* Steps */}
              <div className="mb-4">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Steps:</p>
                <div className="flex items-center space-x-2">
                  {workflow.steps.map((step, index) => (
                    <div key={`${workflow.id}-step-${index}`} className="flex items-center">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold ${
                          index < workflow.currentStep
                            ? 'bg-green-600 dark:bg-green-500 text-white'
                            : index === workflow.currentStep && workflow.status === 'running'
                            ? 'bg-blue-600 dark:bg-blue-500 text-white animate-pulse'
                            : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                        }`}
                      >
                        {index < workflow.currentStep ? (
                          <CheckCircle2 className="h-4 w-4" />
                        ) : (
                          index + 1
                        )}
                      </div>
                      {index < workflow.steps.length - 1 && (
                        <div
                          className={`w-8 h-0.5 ${
                            index < workflow.currentStep ? 'bg-green-600 dark:bg-green-500' : 'bg-gray-200 dark:bg-gray-700'
                          }`}
                        ></div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Next Run */}
              {workflow.nextRun && (
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                  <Clock className="h-4 w-4 mr-2" />
                  <span>Next run: {workflow.nextRun}</span>
                </div>
              )}

              {/* Actions */}
              <div className="mt-4 flex space-x-2">
                {workflow.status === 'running' && (
                  <button className="px-3 py-1 bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-300 rounded text-sm hover:bg-red-200 dark:hover:bg-red-900/30 transition-colors">
                    Stop
                  </button>
                )}
                {workflow.status === 'pending' && (
                  <button className="px-3 py-1 bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded text-sm hover:bg-blue-200 dark:hover:bg-blue-900/30 transition-colors">
                    Run Now
                  </button>
                )}
                <button className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-sm hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Event Timeline */}
        <div className="card p-6 mb-8 animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Recent Events</h2>
            <ExportButton
              data={events.map(e => ({ workflow: e.workflow, type: e.type, time: e.time }))}
              filename="orchestration-events"
              format="json"
            />
          </div>
          <div className="space-y-4">
            {events.map((event) => {
              const Icon = event.icon
              return (
                <div key={event.id} className="flex items-start space-x-4 p-3 hover:bg-gray-50 dark:hover:bg-gray-800/50 rounded-lg transition-colors">
                  <div className="bg-primary-100 dark:bg-primary-900/30 p-2 rounded-lg">
                    <Icon className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900 dark:text-white">{event.workflow}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 capitalize">{event.type.replace('_', ' ')}</p>
                  </div>
                  <span className="text-sm text-gray-500 dark:text-gray-400">{event.time}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card card-hover p-6">
            <GitBranch className="h-8 w-8 text-primary-600 dark:text-primary-400 mb-3" />
            <h3 className="font-semibold mb-2 text-gray-900 dark:text-white">Event Correlation</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Phân tích và tương quan các sự kiện để xác định nguyên nhân gốc rễ
            </p>
          </div>
          <div className="card card-hover p-6">
            <Zap className="h-8 w-8 text-primary-600 dark:text-primary-400 mb-3" />
            <h3 className="font-semibold mb-2 text-gray-900 dark:text-white">Workflow Automation</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Tự động hóa các quy trình nghiệp vụ phức tạp với workflow engine
            </p>
          </div>
          <div className="card card-hover p-6">
            <Settings className="h-8 w-8 text-primary-600 dark:text-primary-400 mb-3" />
            <h3 className="font-semibold mb-2 text-gray-900 dark:text-white">Operational Optimization</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Tối ưu hóa hoạt động dựa trên phân tích và insights tự động
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
