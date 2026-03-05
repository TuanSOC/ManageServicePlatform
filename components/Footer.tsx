import Link from 'next/link'
import { Shield, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-gray-900 to-gray-950 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 text-white border-t border-gray-800/50 dark:border-gray-800/50 backdrop-blur-sm">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Shield className="h-6 w-6" />
              <span className="text-lg font-bold">Managed Service Platform</span>
            </div>
            <p className="text-gray-400 text-sm">
              Nền tảng dịch vụ được quản lý chuyên nghiệp với giám sát, tuân thủ và điều phối tự động.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Sản phẩm</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/monitoring" className="hover:text-white transition">
                  Monitoring
                </Link>
              </li>
              <li>
                <Link href="/compliance" className="hover:text-white transition">
                  Compliance
                </Link>
              </li>
              <li>
                <Link href="/orchestration" className="hover:text-white transition">
                  Orchestration
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Tài nguyên</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/pricing" className="hover:text-white transition">
                  Báo giá
                </Link>
              </li>
              <li>
                <Link href="/monitoring" className="hover:text-white transition">
                  Tài liệu
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-white transition">
                  Hỗ trợ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Liên hệ</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>contact@msp.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>+84 123 456 789</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>Hà Nội, Việt Nam</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2024 Managed Service Platform. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
