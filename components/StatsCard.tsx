'use client'

import { LucideIcon } from 'lucide-react'
import { ReactNode } from 'react'

interface StatsCardProps {
  title: string
  value: string | number
  icon: LucideIcon
  color?: 'primary' | 'green' | 'blue' | 'yellow' | 'red'
  trend?: {
    value: number
    isPositive: boolean
  }
  className?: string
}

const colorClasses = {
  primary: {
    text: 'text-primary-600 dark:text-primary-400',
    icon: 'text-primary-600 dark:text-primary-400',
    bg: 'bg-primary-50 dark:bg-primary-900/20',
  },
  green: {
    text: 'text-green-600 dark:text-green-400',
    icon: 'text-green-600 dark:text-green-400',
    bg: 'bg-green-50 dark:bg-green-900/20',
  },
  blue: {
    text: 'text-blue-600 dark:text-blue-400',
    icon: 'text-blue-600 dark:text-blue-400',
    bg: 'bg-blue-50 dark:bg-blue-900/20',
  },
  yellow: {
    text: 'text-yellow-600 dark:text-yellow-400',
    icon: 'text-yellow-600 dark:text-yellow-400',
    bg: 'bg-yellow-50 dark:bg-yellow-900/20',
  },
  red: {
    text: 'text-red-600 dark:text-red-400',
    icon: 'text-red-600 dark:text-red-400',
    bg: 'bg-red-50 dark:bg-red-900/20',
  },
}

export default function StatsCard({
  title,
  value,
  icon: Icon,
  color = 'primary',
  trend,
  className = '',
  style,
}: StatsCardProps) {
  const colors = colorClasses[color]

  return (
    <div className={`card card-hover p-6 group relative overflow-hidden ${className} animate-fade-in-up`} style={style}>
      {/* Shimmer effect on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      </div>
      
      {/* Glow effect */}
      <div className={`absolute -inset-0.5 bg-gradient-to-r ${colors.icon} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 rounded-xl`} />
      
      <div className="flex items-center justify-between relative z-10">
        <div className="flex-1">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1 transition-colors duration-300 group-hover:text-gray-900 dark:group-hover:text-white">
            {title}
          </p>
          <p className={`text-3xl font-bold ${colors.text} transition-all duration-300 group-hover:scale-105 inline-block`}>
            {value}
          </p>
          {trend && (
            <p className={`text-xs mt-1 flex items-center gap-1 ${trend.isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'} animate-pulse`}>
              <span className={trend.isPositive ? 'animate-bounce' : ''}>
                {trend.isPositive ? '↑' : '↓'}
              </span>
              {Math.abs(trend.value)}%
            </p>
          )}
        </div>
        <div className={`${colors.bg} p-3 rounded-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-lg`}>
          <Icon className={`h-8 w-8 ${colors.icon} opacity-80 transition-all duration-300 group-hover:opacity-100 group-hover:animate-pulse-glow`} />
        </div>
      </div>
    </div>
  )
}
