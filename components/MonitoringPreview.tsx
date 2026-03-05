import Link from 'next/link'
import { BarChart3, ArrowRight, Activity, Server, AlertCircle } from 'lucide-react'

export default function MonitoringPreview() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50/80 via-blue-50/30 to-gray-50/80 dark:from-gray-800/80 dark:via-blue-900/20 dark:to-gray-800/80" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(59,130,246,0.1),transparent_50%)]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <BarChart3 className="h-8 w-8 text-primary-600 dark:text-primary-400" />
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Monitoring</h2>
            </div>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
              Giám sát toàn diện hệ thống với real-time metrics, alerts thông minh và 
              insights chi tiết. Theo dõi hiệu suất, uptime và phát hiện sự cố sớm.
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-start">
                <Activity className="h-5 w-5 text-primary-600 dark:text-primary-400 mr-3 mt-0.5" />
                <span className="text-gray-700 dark:text-gray-300">Real-time performance monitoring</span>
              </li>
              <li className="flex items-start">
                <Server className="h-5 w-5 text-primary-600 dark:text-primary-400 mr-3 mt-0.5" />
                <span className="text-gray-700 dark:text-gray-300">Infrastructure health tracking</span>
              </li>
              <li className="flex items-start">
                <AlertCircle className="h-5 w-5 text-primary-600 dark:text-primary-400 mr-3 mt-0.5" />
                <span className="text-gray-700 dark:text-gray-300">Smart alerting & notifications</span>
              </li>
            </ul>
            <Link
              href="/monitoring"
              className="inline-flex items-center text-primary-600 dark:text-primary-400 font-semibold hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
            >
              Xem chi tiết Monitoring
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
          <div className="card p-8">
            <div className="space-y-6">
              {/* Mock metrics */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-primary-50 dark:bg-primary-900/30 p-4 rounded-lg">
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Uptime</div>
                  <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">99.9%</div>
                </div>
                <div className="bg-green-50 dark:bg-green-900/30 p-4 rounded-lg">
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Active Services</div>
                  <div className="text-2xl font-bold text-green-600 dark:text-green-400">247</div>
                </div>
                <div className="bg-yellow-50 dark:bg-yellow-900/30 p-4 rounded-lg">
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Alerts</div>
                  <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">3</div>
                </div>
                <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded-lg">
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Response Time</div>
                  <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">45ms</div>
                </div>
              </div>
              {/* Mock chart area */}
              <div className="bg-gray-100 dark:bg-gray-700 h-48 rounded-lg flex items-center justify-center">
                <BarChart3 className="h-16 w-16 text-gray-400 dark:text-gray-500" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
