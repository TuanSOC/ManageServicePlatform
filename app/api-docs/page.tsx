'use client'

import { useState } from 'react'
import { Code, Book, Copy, Check, ChevronDown, ChevronRight } from 'lucide-react'
import Breadcrumbs from '@/components/Breadcrumbs'
import { useToast } from '@/components/ToastContainer'

const endpoints = [
  {
    id: 'monitoring',
    title: 'Monitoring API',
    methods: [
      {
        method: 'GET',
        path: '/api/v1/metrics',
        description: 'Lấy danh sách metrics',
        params: [
          { name: 'service', type: 'string', required: false, description: 'Filter theo service' },
          { name: 'startTime', type: 'datetime', required: false, description: 'Thời gian bắt đầu' },
          { name: 'endTime', type: 'datetime', required: false, description: 'Thời gian kết thúc' },
        ],
        example: {
          request: 'GET /api/v1/metrics?service=api-gateway&startTime=2024-03-01T00:00:00Z',
          response: {
            status: 200,
            data: [
              {
                timestamp: '2024-03-01T00:00:00Z',
                service: 'api-gateway',
                cpu: 45.2,
                memory: 62.5,
                network: 120.3,
              },
            ],
          },
        },
      },
      {
        method: 'GET',
        path: '/api/v1/alerts',
        description: 'Lấy danh sách alerts',
        params: [
          { name: 'severity', type: 'string', required: false, description: 'Filter theo mức độ (high/medium/low)' },
          { name: 'status', type: 'string', required: false, description: 'Filter theo trạng thái' },
        ],
        example: {
          request: 'GET /api/v1/alerts?severity=high',
          response: {
            status: 200,
            data: [
              {
                id: 1,
                severity: 'high',
                service: 'API Gateway',
                message: 'Response time exceeded threshold',
                timestamp: '2024-03-01T12:00:00Z',
              },
            ],
          },
        },
      },
    ],
  },
  {
    id: 'compliance',
    title: 'Compliance API',
    methods: [
      {
        method: 'GET',
        path: '/api/v1/compliance/frameworks',
        description: 'Lấy danh sách compliance frameworks',
        params: [],
        example: {
          request: 'GET /api/v1/compliance/frameworks',
          response: {
            status: 200,
            data: [
              {
                name: 'ISO 27001',
                status: 'compliant',
                percentage: 100,
                lastCheck: '2024-03-01',
              },
            ],
          },
        },
      },
      {
        method: 'POST',
        path: '/api/v1/compliance/checks',
        description: 'Chạy compliance check',
        params: [
          { name: 'framework', type: 'string', required: true, description: 'Tên framework' },
        ],
        example: {
          request: 'POST /api/v1/compliance/checks\nContent-Type: application/json\n\n{ "framework": "ISO 27001" }',
          response: {
            status: 200,
            data: {
              checkId: 'check-123',
              status: 'running',
              estimatedTime: 300,
            },
          },
        },
      },
    ],
  },
  {
    id: 'orchestration',
    title: 'Orchestration API',
    methods: [
      {
        method: 'GET',
        path: '/api/v1/workflows',
        description: 'Lấy danh sách workflows',
        params: [
          { name: 'status', type: 'string', required: false, description: 'Filter theo trạng thái' },
        ],
        example: {
          request: 'GET /api/v1/workflows?status=running',
          response: {
            status: 200,
            data: [
              {
                id: 1,
                name: 'Deployment Pipeline',
                status: 'running',
                progress: 65,
              },
            ],
          },
        },
      },
      {
        method: 'POST',
        path: '/api/v1/workflows',
        description: 'Tạo workflow mới',
        params: [
          { name: 'name', type: 'string', required: true, description: 'Tên workflow' },
          { name: 'steps', type: 'array', required: true, description: 'Danh sách các bước' },
        ],
        example: {
          request: 'POST /api/v1/workflows\nContent-Type: application/json\n\n{ "name": "Backup", "steps": ["Snapshot", "Compress", "Upload"] }',
          response: {
            status: 201,
            data: {
              id: 2,
              name: 'Backup',
              status: 'pending',
            },
          },
        },
      },
    ],
  },
]

export default function APIDocsPage() {
  const [expandedSection, setExpandedSection] = useState<string | null>('monitoring')
  const [expandedMethod, setExpandedMethod] = useState<string | null>(null)
  const { showToast } = useToast()

  const copyToClipboard = async (text: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(text)
        showToast('Đã sao chép vào clipboard', 'success')
      } catch (error) {
        // Fallback for older browsers
        const textArea = document.createElement('textarea')
        textArea.value = text
        textArea.style.position = 'fixed'
        textArea.style.opacity = '0'
        document.body.appendChild(textArea)
        textArea.select()
        try {
          document.execCommand('copy')
          showToast('Đã sao chép vào clipboard', 'success')
        } catch (err) {
          showToast('Không thể sao chép', 'error')
        }
        document.body.removeChild(textArea)
      }
    } else {
      showToast('Trình duyệt không hỗ trợ clipboard', 'warning')
    }
  }

  return (
    <div className="min-h-screen py-8 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50/50 via-white/30 to-gray-50/50 dark:from-gray-900/50 dark:via-gray-900/30 dark:to-gray-800/50" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Breadcrumbs items={[{ label: 'API Documentation' }]} />

        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center space-x-3 mb-4">
            <Code className="h-8 w-8 text-primary-600 dark:text-primary-400" />
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">API Documentation</h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            Tài liệu API đầy đủ để tích hợp với Managed Service Platform
          </p>
        </div>

        {/* Quick Start */}
        <div className="card p-6 mb-8 animate-fade-in">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Bắt đầu nhanh</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Base URL</h3>
              <div className="flex items-center space-x-2">
                <code className="px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm text-gray-900 dark:text-white">
                  https://api.msp.com/v1
                </code>
                <button
                  onClick={() => copyToClipboard('https://api.msp.com/v1')}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                >
                  <Copy className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                </button>
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Authentication</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                Sử dụng Bearer token trong header:
              </p>
              <code className="block px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm text-gray-900 dark:text-white">
                Authorization: Bearer YOUR_API_TOKEN
              </code>
            </div>
          </div>
        </div>

        {/* Endpoints */}
        <div className="space-y-4">
          {endpoints.map((section) => (
            <div key={section.id} className="card overflow-hidden animate-fade-in">
              <button
                onClick={() => setExpandedSection(expandedSection === section.id ? null : section.id)}
                className="w-full flex items-center justify-between p-6 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <Book className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">{section.title}</h2>
                </div>
                {expandedSection === section.id ? (
                  <ChevronDown className="h-5 w-5 text-gray-400" />
                ) : (
                  <ChevronRight className="h-5 w-5 text-gray-400" />
                )}
              </button>

              {expandedSection === section.id && (
                <div className="border-t border-gray-200 dark:border-gray-700">
                  {section.methods.map((method, index) => {
                    const methodId = `${section.id}-${index}`
                    const isExpanded = expandedMethod === methodId
                    return (
                      <div key={`${section.id}-method-${index}`} className="border-b border-gray-200 dark:border-gray-700 last:border-b-0">
                        <button
                          onClick={() => setExpandedMethod(isExpanded ? null : methodId)}
                          className="w-full flex items-center justify-between p-6 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors text-left"
                        >
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <span
                                className={`px-3 py-1 rounded text-sm font-semibold ${
                                  method.method === 'GET'
                                    ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300'
                                    : method.method === 'POST'
                                    ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300'
                                    : 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-300'
                                }`}
                              >
                                {method.method}
                              </span>
                              <code className="text-sm text-gray-900 dark:text-white">{method.path}</code>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{method.description}</p>
                          </div>
                          {isExpanded ? (
                            <ChevronDown className="h-5 w-5 text-gray-400 ml-4" />
                          ) : (
                            <ChevronRight className="h-5 w-5 text-gray-400 ml-4" />
                          )}
                        </button>

                        {isExpanded && (
                          <div className="px-6 pb-6 space-y-4">
                            {/* Parameters */}
                            {method.params.length > 0 && (
                              <div>
                                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Parameters</h4>
                                <div className="overflow-x-auto">
                                  <table className="w-full text-sm">
                                    <thead>
                                      <tr className="border-b border-gray-200 dark:border-gray-700">
                                        <th className="text-left py-2 px-3 font-semibold text-gray-700 dark:text-gray-300">
                                          Name
                                        </th>
                                        <th className="text-left py-2 px-3 font-semibold text-gray-700 dark:text-gray-300">
                                          Type
                                        </th>
                                        <th className="text-left py-2 px-3 font-semibold text-gray-700 dark:text-gray-300">
                                          Required
                                        </th>
                                        <th className="text-left py-2 px-3 font-semibold text-gray-700 dark:text-gray-300">
                                          Description
                                        </th>
                                      </tr>
                                    </thead>
                                    <tbody>
                                      {method.params.map((param, paramIndex) => (
                                        <tr
                                          key={paramIndex}
                                          className="border-b border-gray-200 dark:border-gray-700"
                                        >
                                          <td className="py-2 px-3">
                                            <code className="text-primary-600 dark:text-primary-400">{param.name}</code>
                                          </td>
                                          <td className="py-2 px-3 text-gray-600 dark:text-gray-400">{param.type}</td>
                                          <td className="py-2 px-3">
                                            {param.required ? (
                                              <span className="text-red-600 dark:text-red-400">Yes</span>
                                            ) : (
                                              <span className="text-gray-500">No</span>
                                            )}
                                          </td>
                                          <td className="py-2 px-3 text-gray-600 dark:text-gray-400">
                                            {param.description}
                                          </td>
                                        </tr>
                                      ))}
                                    </tbody>
                                  </table>
                                </div>
                              </div>
                            )}

                            {/* Example */}
                            <div>
                              <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Example</h4>
                              <div className="space-y-3">
                                <div>
                                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Request:</p>
                                  <div className="relative">
                                    <pre className="p-4 bg-gray-900 dark:bg-gray-950 rounded-lg text-sm text-gray-100 overflow-x-auto">
                                      <code>{method.example.request}</code>
                                    </pre>
                                    <button
                                      onClick={() => copyToClipboard(method.example.request)}
                                      className="absolute top-2 right-2 p-2 hover:bg-gray-800 rounded-lg transition-colors"
                                    >
                                      <Copy className="h-4 w-4 text-gray-400" />
                                    </button>
                                  </div>
                                </div>
                                <div>
                                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Response:</p>
                                  <div className="relative">
                                    <pre className="p-4 bg-gray-900 dark:bg-gray-950 rounded-lg text-sm text-gray-100 overflow-x-auto">
                                      <code>{JSON.stringify(method.example.response, null, 2)}</code>
                                    </pre>
                                    <button
                                      onClick={() =>
                                        copyToClipboard(JSON.stringify(method.example.response, null, 2))
                                      }
                                      className="absolute top-2 right-2 p-2 hover:bg-gray-800 rounded-lg transition-colors"
                                    >
                                      <Copy className="h-4 w-4 text-gray-400" />
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Support */}
        <div className="card p-8 mt-8 text-center animate-fade-in">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Cần hỗ trợ?</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Liên hệ với đội ngũ kỹ thuật để được hỗ trợ tích hợp API
          </p>
          <a
            href="mailto:api-support@msp.com"
            className="inline-flex items-center px-6 py-3 bg-primary-600 dark:bg-primary-500 text-white rounded-lg hover:bg-primary-700 dark:hover:bg-primary-600 transition-colors"
          >
            <Code className="h-5 w-5 mr-2" />
            Liên hệ API Support
          </a>
        </div>
      </div>
    </div>
  )
}
