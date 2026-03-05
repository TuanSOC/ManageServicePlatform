import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { ThemeProvider } from '@/contexts/ThemeContext'
import { ToastProvider } from '@/components/ToastContainer'
import BackgroundEffects from '@/components/BackgroundEffects'

const inter = Inter({ subsets: ['latin', 'vietnamese'] })

export const metadata: Metadata = {
  title: 'Managed Service Platform - Monitoring, Compliance & Orchestration',
  description: 'Nền tảng dịch vụ được quản lý chuyên nghiệp với giám sát, tuân thủ và điều phối tự động',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body className={`${inter.className} relative`}>
        <ThemeProvider>
          <ToastProvider>
            <BackgroundEffects />
            <Navbar />
            <main className="min-h-screen relative z-10">
              {children}
            </main>
            <Footer />
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
