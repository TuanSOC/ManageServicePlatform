import {
  Activity,
  Shield,
  Workflow,
  Zap,
  Lock,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react'

const features = [
  {
    icon: Activity,
    title: 'Real-time Monitoring',
    description: 'Giám sát hiệu suất hệ thống theo thời gian thực với metrics chi tiết',
  },
  {
    icon: Shield,
    title: 'Compliance Management',
    description: 'Quản lý và đảm bảo tuân thủ các tiêu chuẩn bảo mật và quy định',
  },
  {
    icon: Workflow,
    title: 'Workflow Orchestration',
    description: 'Tự động hóa và điều phối các quy trình nghiệp vụ phức tạp',
  },
  {
    icon: Zap,
    title: 'Automated Response',
    description: 'Tự động phản ứng với các sự kiện và mối đe dọa bảo mật',
  },
  {
    icon: Lock,
    title: 'Security Hardening',
    description: 'Củng cố cấu hình và bảo vệ khỏi các mối đe dọa',
  },
  {
    icon: TrendingUp,
    title: 'Performance Optimization',
    description: 'Tối ưu hóa hiệu suất dựa trên phân tích và insights',
  },
  {
    icon: AlertTriangle,
    title: 'Threat Detection',
    description: 'Phát hiện và cảnh báo các mối đe dọa bảo mật sớm',
  },
  {
    icon: CheckCircle2,
    title: 'Policy Enforcement',
    description: 'Thực thi chính sách và đảm bảo tuân thủ tự động',
  },
]

export default function FeaturesSection() {
  return (
    <section className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-gray-50/50 to-white dark:from-gray-900 dark:via-gray-900/50 dark:to-gray-900" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Tính năng nổi bật
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Tất cả các công cụ bạn cần để quản lý dịch vụ một cách hiệu quả
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl hover:shadow-lg transition-all border border-gray-200 dark:border-gray-700 card-hover"
              >
                <div className="bg-primary-100 dark:bg-primary-900/30 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-primary-600 dark:text-primary-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
