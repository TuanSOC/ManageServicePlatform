import Link from 'next/link'
import { Shield, ArrowRight, CheckCircle2, FileCheck, Lock } from 'lucide-react'

export default function CompliancePreview() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-white/80 via-green-50/30 to-white/80 dark:from-gray-900/80 dark:via-green-900/20 dark:to-gray-900/80" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(16,185,129,0.1),transparent_50%)]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <div className="card p-8">
              <div className="space-y-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Compliance Status</h3>
                  <Shield className="h-8 w-8 text-primary-600 dark:text-primary-400" />
                </div>
                {/* Mock compliance items */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="flex items-center">
                      <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400 mr-3" />
                      <span className="text-gray-700 dark:text-gray-300">ISO 27001</span>
                    </div>
                    <span className="text-green-600 dark:text-green-400 font-semibold">100%</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="flex items-center">
                      <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400 mr-3" />
                      <span className="text-gray-700 dark:text-gray-300">GDPR</span>
                    </div>
                    <span className="text-green-600 dark:text-green-400 font-semibold">98%</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                    <div className="flex items-center">
                      <FileCheck className="h-5 w-5 text-yellow-600 dark:text-yellow-400 mr-3" />
                      <span className="text-gray-700 dark:text-gray-300">SOC 2</span>
                    </div>
                    <span className="text-yellow-600 dark:text-yellow-400 font-semibold">85%</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="flex items-center">
                      <Lock className="h-5 w-5 text-green-600 dark:text-green-400 mr-3" />
                      <span className="text-gray-700 dark:text-gray-300">Patch Compliance</span>
                    </div>
                    <span className="text-green-600 dark:text-green-400 font-semibold">95%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <div className="flex items-center space-x-2 mb-4">
              <Shield className="h-8 w-8 text-primary-600 dark:text-primary-400" />
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Compliance</h2>
            </div>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
              Đảm bảo tuân thủ các tiêu chuẩn bảo mật và quy định. Tự động kiểm tra, 
              báo cáo và quản lý compliance status cho tất cả các framework quan trọng.
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-start">
                <CheckCircle2 className="h-5 w-5 text-primary-600 dark:text-primary-400 mr-3 mt-0.5" />
                <span className="text-gray-700 dark:text-gray-300">Multi-framework compliance tracking</span>
              </li>
              <li className="flex items-start">
                <FileCheck className="h-5 w-5 text-primary-600 dark:text-primary-400 mr-3 mt-0.5" />
                <span className="text-gray-700 dark:text-gray-300">Automated compliance reports</span>
              </li>
              <li className="flex items-start">
                <Lock className="h-5 w-5 text-primary-600 dark:text-primary-400 mr-3 mt-0.5" />
                <span className="text-gray-700 dark:text-gray-300">Policy enforcement & auditing</span>
              </li>
            </ul>
            <Link
              href="/compliance"
              className="inline-flex items-center text-primary-600 dark:text-primary-400 font-semibold hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
            >
              Xem chi tiết Compliance
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
