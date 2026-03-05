'use client'

import Image from 'next/image'
import {
  Server,
  Shield,
  Activity,
  Workflow,
  Eye,
  Lock,
  Settings,
  Zap,
  BarChart3,
  Network,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react'
import Breadcrumbs from '@/components/Breadcrumbs'

const capabilities = [
  {
    domain: 'Monitoring',
    icon: Activity,
    color: 'from-pink-500 to-pink-600',
    features: [
      'Policy Enforcement',
      'Patch Compliance',
      'Configuration Hardening',
      'SLA Management',
      'Device Management',
    ],
  },
  {
    domain: 'Management',
    icon: Settings,
    color: 'from-green-500 to-green-600',
    features: [
      'Dependency Mapping',
      'Performance Monitoring',
      'Uptime Assurance',
      'Telemetry Insights',
    ],
  },
  {
    domain: 'Security',
    icon: Shield,
    color: 'from-yellow-500 to-yellow-600',
    features: [
      'Threat Detection and Response',
      'Malware and Ransomware Protection',
      'Identity Monitoring',
      'Response Automation',
      'Analytics Engine',
    ],
  },
  {
    domain: 'Observability',
    icon: Eye,
    color: 'from-blue-500 to-blue-600',
    features: [
      'Workflow Orchestration',
      'Operational Optimization',
      'Event Correlation',
    ],
  },
  {
    domain: 'Orchestration',
    icon: Workflow,
    color: 'from-purple-500 to-purple-600',
    features: [
      'Workflow Automation',
      'Process Orchestration',
      'Task Scheduling',
    ],
  },
  {
    domain: 'Protection',
    icon: Lock,
    color: 'from-teal-500 to-teal-600',
    features: [
      'Workflow Automation',
      'Incident Control',
      'Request Handling',
    ],
  },
]

const infrastructureLayers = [
  {
    name: 'Infrastructure',
    icon: Server,
    description: 'Hardware và network components',
  },
  {
    name: 'Operational Layers',
    icon: BarChart3,
    description: 'Software và processes',
  },
  {
    name: 'Endpoints',
    icon: Network,
    description: 'Device management và monitoring',
  },
  {
    name: 'Compliance',
    icon: CheckCircle2,
    description: 'Compliance và security standards',
  },
]

export default function ArchitecturePage() {
  return (
    <div className="min-h-screen py-8 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50/50 via-white/30 to-gray-50/50 dark:from-gray-900/50 dark:via-gray-900/30 dark:to-gray-800/50" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Breadcrumbs items={[{ label: 'Architecture' }]} />

        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Kiến trúc Hệ thống
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Tổng quan về kiến trúc và các thành phần của Managed Service Platform
          </p>
        </div>

        {/* Architecture Diagram */}
        <div className="card p-8 mb-8 animate-fade-in">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 text-center">
            Architecture Overview
          </h2>
          <div className="relative w-full aspect-video bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden">
            <Image
              src="/images/architecture-diagram.png"
              alt="Managed Service Platform Architecture Diagram"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>

        {/* Infrastructure Layers */}
        <div className="mb-8 animate-fade-in">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            Infrastructure Layers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {infrastructureLayers.map((layer) => {
              const Icon = layer.icon
              return (
                <div
                  key={`layer-${layer.name}`}
                  className="card p-6 animate-slide-up"
                >
                  <div className="bg-primary-100 dark:bg-primary-900/30 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary-600 dark:text-primary-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {layer.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{layer.description}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Service Domains */}
        <div className="mb-8 animate-fade-in">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            Service Domains
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((capability) => {
              const Icon = capability.icon
              return (
                <div
                  key={`capability-${capability.domain}`}
                  className="card p-6 hover:shadow-lg transition-all animate-slide-up"
                >
                  <div className={`bg-gradient-to-br ${capability.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                    {capability.domain}
                  </h3>
                  <ul className="space-y-2">
                    {capability.features.map((feature, featureIndex) => (
                      <li
                        key={`${capability.domain}-feature-${featureIndex}`}
                        className="flex items-start text-sm text-gray-600 dark:text-gray-400"
                      >
                        <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>

        {/* Key Features Highlight */}
        <div className="card p-8 animate-fade-in">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 text-center">
            Tính năng nổi bật
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                <Zap className="h-5 w-5 text-primary-600 dark:text-primary-400 mr-2" />
                Core Capabilities
              </h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li>• Unified platform cho tất cả IT operations</li>
                <li>• Real-time monitoring và alerting</li>
                <li>• Automated compliance management</li>
                <li>• Workflow orchestration và automation</li>
                <li>• Comprehensive security protection</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                <Shield className="h-5 w-5 text-primary-600 dark:text-primary-400 mr-2" />
                Enterprise Ready
              </h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li>• Scalable architecture</li>
                <li>• Multi-tenant support</li>
                <li>• High availability và reliability</li>
                <li>• API-first design</li>
                <li>• Compliance với industry standards</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
