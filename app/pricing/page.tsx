import { Check, Shield, Zap, Building2 } from 'lucide-react'
import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'

const plans = [
  {
    name: 'Starter',
    icon: Shield,
    price: '5,000,000',
    period: 'tháng',
    description: 'Phù hợp cho doanh nghiệp nhỏ',
    features: [
      'Monitoring cơ bản (10 services)',
      'Compliance tracking (3 frameworks)',
      'Workflow automation cơ bản',
      'Email support',
      'Báo cáo hàng tháng',
      'Uptime monitoring',
    ],
    popular: false,
  },
  {
    name: 'Professional',
    icon: Zap,
    price: '15,000,000',
    period: 'tháng',
    description: 'Phù hợp cho doanh nghiệp vừa',
    features: [
      'Monitoring nâng cao (50 services)',
      'Compliance tracking (10 frameworks)',
      'Workflow orchestration đầy đủ',
      'Priority support',
      'Báo cáo real-time',
      'Advanced analytics',
      'Custom integrations',
      'SLA guarantee 99.9%',
    ],
    popular: true,
  },
  {
    name: 'Enterprise',
    icon: Building2,
    price: 'Liên hệ',
    period: '',
    description: 'Giải pháp tùy chỉnh cho doanh nghiệp lớn',
    features: [
      'Unlimited monitoring',
      'Tất cả compliance frameworks',
      'Custom workflow development',
      '24/7 dedicated support',
      'Custom reporting & dashboards',
      'On-premise deployment option',
      'Dedicated account manager',
      'SLA guarantee 99.99%',
      'Security audit & consulting',
    ],
    popular: false,
  },
]

export default function PricingPage() {
  return (
    <div className="min-h-screen py-12 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50/50 via-white/30 to-gray-50/50 dark:from-gray-900/50 dark:via-gray-900/30 dark:to-gray-800/50" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Breadcrumbs */}
        <Breadcrumbs items={[{ label: 'Báo giá' }]} />

        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Báo giá</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Chọn gói dịch vụ phù hợp với nhu cầu của bạn. Tất cả các gói đều bao gồm 
            tính năng Monitoring, Compliance và Orchestration.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {plans.map((plan) => {
            const Icon = plan.icon
            return (
              <div
                key={`plan-${plan.name}`}
                className={`card card-hover p-8 relative animate-slide-up ${
                  plan.popular ? 'ring-2 ring-primary-600 dark:ring-primary-400 scale-105' : ''
                }`}
              >
                {plan.popular && (
                  <span className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-primary-600 dark:bg-primary-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Phổ biến nhất
                  </span>
                )}
                <div className="text-center mb-6">
                  <div className="bg-primary-100 dark:bg-primary-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-8 w-8 text-primary-600 dark:text-primary-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{plan.name}</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">{plan.description}</p>
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-gray-900 dark:text-white">{plan.price}</span>
                    {plan.period && (
                      <span className="text-gray-600 dark:text-gray-400 ml-2">VND/{plan.period}</span>
                    )}
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={`${plan.name}-feature-${featureIndex}`} className="flex items-start">
                      <Check className="h-5 w-5 text-green-600 dark:text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={`mailto:contact@msp.com?subject=Báo giá - Gói ${plan.name}`}
                  className={`block w-full text-center py-3 rounded-lg font-semibold transition-colors ${
                    plan.popular
                      ? 'bg-primary-600 dark:bg-primary-500 text-white hover:bg-primary-700 dark:hover:bg-primary-600'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {plan.name === 'Enterprise' ? 'Liên hệ' : 'Chọn gói này'}
                </a>
              </div>
            )
          })}
        </div>

        {/* Additional Info */}
        <div className="card p-8 animate-fade-in">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Câu hỏi thường gặp
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                Có thể nâng cấp hoặc hạ cấp gói không?
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Có, bạn có thể thay đổi gói dịch vụ bất cứ lúc nào. Việc nâng cấp sẽ có hiệu lực ngay lập tức, 
                còn hạ cấp sẽ có hiệu lực vào đầu chu kỳ thanh toán tiếp theo.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                Có hỗ trợ triển khai không?
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Có, chúng tôi cung cấp hỗ trợ triển khai miễn phí cho tất cả các gói. 
                Gói Enterprise bao gồm hỗ trợ triển khai chuyên sâu và tùy chỉnh.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                Dữ liệu được lưu trữ ở đâu?
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Dữ liệu được lưu trữ trên các máy chủ tại Việt Nam với bảo mật cao. 
                Gói Enterprise có tùy chọn triển khai on-premise.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                Có bản dùng thử không?
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Có, chúng tôi cung cấp bản dùng thử miễn phí 14 ngày cho tất cả các gói. 
                Không cần thẻ tín dụng để bắt đầu.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center animate-fade-in">
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
            Cần giải pháp tùy chỉnh? Liên hệ với chúng tôi để được tư vấn.
          </p>
          <Link
            href="mailto:contact@msp.com"
            className="inline-block bg-primary-600 dark:bg-primary-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 dark:hover:bg-primary-600 transition-colors"
          >
            Liên hệ ngay
          </Link>
        </div>
      </div>
    </div>
  )
}
