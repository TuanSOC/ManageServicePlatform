import Link from 'next/link'
import { Workflow, ArrowRight, Zap, GitBranch, Settings } from 'lucide-react'

export default function OrchestrationPreview() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50/80 via-purple-50/30 to-gray-50/80 dark:from-gray-800/80 dark:via-purple-900/20 dark:to-gray-800/80" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.1),transparent_50%)]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Workflow className="h-8 w-8 text-primary-600 dark:text-primary-400" />
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Orchestration</h2>
            </div>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
              Tự động hóa và điều phối các workflow phức tạp. Quản lý dependencies, 
              tối ưu hóa operations và tự động phản ứng với các sự kiện hệ thống.
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-start">
                <Zap className="h-5 w-5 text-primary-600 dark:text-primary-400 mr-3 mt-0.5" />
                <span className="text-gray-700 dark:text-gray-300">Workflow automation & scheduling</span>
              </li>
              <li className="flex items-start">
                <GitBranch className="h-5 w-5 text-primary-600 dark:text-primary-400 mr-3 mt-0.5" />
                <span className="text-gray-700 dark:text-gray-300">Event correlation & analysis</span>
              </li>
              <li className="flex items-start">
                <Settings className="h-5 w-5 text-primary-600 dark:text-primary-400 mr-3 mt-0.5" />
                <span className="text-gray-700 dark:text-gray-300">Operational optimization</span>
              </li>
            </ul>
            <Link
              href="/orchestration"
              className="inline-flex items-center text-primary-600 dark:text-primary-400 font-semibold hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
            >
              Xem chi tiết Orchestration
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
          <div className="card p-8">
            <div className="space-y-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Active Workflows</h3>
                <Workflow className="h-8 w-8 text-primary-600 dark:text-primary-400" />
              </div>
              {/* Mock workflow visualization */}
              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-3 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
                  <div className="w-3 h-3 bg-primary-600 dark:bg-primary-400 rounded-full"></div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-gray-900 dark:text-white">Deployment Pipeline</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Running • 45% complete</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="w-3 h-3 bg-green-600 dark:bg-green-400 rounded-full"></div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-gray-900 dark:text-white">Backup Automation</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Completed • 2 min ago</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <div className="w-3 h-3 bg-blue-600 dark:bg-blue-400 rounded-full"></div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-gray-900 dark:text-white">Security Scan</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Scheduled • Starts in 1h</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <div className="w-3 h-3 bg-yellow-600 dark:bg-yellow-400 rounded-full"></div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-gray-900 dark:text-white">Compliance Check</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Pending • Waiting for trigger</div>
                  </div>
                </div>
              </div>
              {/* Mock workflow diagram */}
              <div className="bg-gray-100 dark:bg-gray-700 h-32 rounded-lg flex items-center justify-center mt-4">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-primary-600 dark:bg-primary-500 rounded"></div>
                  <div className="w-12 h-0.5 bg-gray-400 dark:bg-gray-500"></div>
                  <div className="w-8 h-8 bg-primary-400 dark:bg-primary-600 rounded"></div>
                  <div className="w-12 h-0.5 bg-gray-400 dark:bg-gray-500"></div>
                  <div className="w-8 h-8 bg-primary-300 dark:bg-primary-700 rounded"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
