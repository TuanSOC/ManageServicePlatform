import Link from 'next/link'
import { ArrowRight, Shield, BarChart3, Workflow } from 'lucide-react'

export default function HeroSection() {
  return (
    <section className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6 animate-fade-in">
            Nền tảng Dịch vụ Được Quản lý
            <br />
            <span className="bg-gradient-to-r from-primary-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
              Chuyên nghiệp
            </span>
          </h1>
          <p className="text-xl text-gray-700 dark:text-gray-300 mb-8 max-w-3xl mx-auto animate-slide-up">
            Giải pháp toàn diện cho Monitoring, Compliance và Orchestration.
            Tự động hóa quy trình, đảm bảo tuân thủ và tối ưu hóa hiệu suất hệ thống.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/pricing"
              className="group relative bg-gradient-to-r from-primary-600 to-purple-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:from-primary-700 hover:to-purple-700 transition-all duration-300 inline-flex items-center justify-center hover:scale-105 hover:shadow-xl"
            >
              <span className="relative z-10 flex items-center">
                Xem báo giá
                <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
              <span className="absolute inset-0 bg-gradient-to-r from-primary-600 to-purple-600 rounded-lg blur opacity-50 group-hover:opacity-75 transition-opacity duration-300" />
            </Link>
            <Link
              href="/monitoring"
              className="group bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm text-primary-600 dark:text-primary-400 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-white dark:hover:bg-gray-800 transition-all duration-300 border-2 border-primary-600 dark:border-primary-400 hover:scale-105 hover:shadow-lg inline-flex items-center justify-center"
            >
              Xem demo
              <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Feature highlights */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card card-hover p-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <BarChart3 className="h-12 w-12 text-primary-600 dark:text-primary-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">Monitoring</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Giám sát real-time với metrics, alerts và insights chi tiết
              </p>
            </div>
            <div className="card card-hover p-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <Shield className="h-12 w-12 text-primary-600 dark:text-primary-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">Compliance</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Đảm bảo tuân thủ các tiêu chuẩn và quy định bảo mật
              </p>
            </div>
            <div className="card card-hover p-6 animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <Workflow className="h-12 w-12 text-primary-600 dark:text-primary-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">Orchestration</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Tự động hóa workflow và điều phối các dịch vụ
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
