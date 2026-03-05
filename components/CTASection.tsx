import Link from 'next/link'
import { ArrowRight, Phone, Mail } from 'lucide-react'

export default function CTASection() {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary-600 via-purple-600 to-pink-600 dark:from-primary-700 dark:via-purple-700 dark:to-pink-700" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_70%)]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 text-white">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Sẵn sàng bắt đầu?
        </h2>
        <p className="text-xl mb-8 text-primary-100 max-w-2xl mx-auto">
          Liên hệ với chúng tôi để được tư vấn và báo giá chi tiết cho dự án của bạn.
          Chúng tôi sẽ giúp bạn triển khai giải pháp Managed Service phù hợp nhất.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/pricing"
            className="group relative bg-white/95 backdrop-blur-sm text-primary-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-white transition-all duration-300 inline-flex items-center justify-center hover:scale-105 hover:shadow-xl"
          >
            <span className="relative z-10 flex items-center">
              Xem báo giá
              <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </Link>
          <a
            href="mailto:contact@msp.com"
            className="group relative bg-white/20 backdrop-blur-sm text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-white/30 transition-all duration-300 inline-flex items-center justify-center border-2 border-white/50 hover:border-white hover:scale-105 hover:shadow-xl"
          >
            <Mail className="mr-2 h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
            Liên hệ ngay
          </a>
        </div>
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 text-primary-100">
          <div className="flex items-center">
            <Phone className="h-5 w-5 mr-2" />
            <span>+84 123 456 789</span>
          </div>
          <div className="flex items-center">
            <Mail className="h-5 w-5 mr-2" />
            <span>contact@msp.com</span>
          </div>
        </div>
      </div>
    </section>
  )
}
