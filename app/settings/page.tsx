'use client'

import { useState } from 'react'
import {
  Bell,
  Shield,
  Globe,
  Database,
  Mail,
  Key,
  Users,
  BellRing,
  Save,
  CheckCircle2,
} from 'lucide-react'
import Breadcrumbs from '@/components/Breadcrumbs'
import { useToast } from '@/components/ToastContainer'

export default function SettingsPage() {
  const { showToast } = useToast()
  const [settings, setSettings] = useState({
    notifications: {
      email: true,
      sms: false,
      push: true,
      alerts: true,
    },
    security: {
      twoFactor: false,
      sessionTimeout: 30,
      passwordPolicy: 'strong',
    },
    general: {
      language: 'vi',
      timezone: 'Asia/Ho_Chi_Minh',
      theme: 'auto',
    },
    integrations: {
      slack: false,
      teams: false,
      webhook: '',
    },
  })

  const [isSaving, setIsSaving] = useState(false)

  const handleSave = async () => {
    setIsSaving(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSaving(false)
    showToast('Đã lưu cài đặt thành công', 'success')
  }

  const updateSetting = (category: string, key: string, value: string | number | boolean) => {
    setSettings((prev) => ({
      ...prev,
      [category]: {
        ...prev[category as keyof typeof prev],
        [key]: value,
      },
    }))
  }

  return (
    <div className="min-h-screen py-8 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50/50 via-white/30 to-gray-50/50 dark:from-gray-900/50 dark:via-gray-900/30 dark:to-gray-800/50" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Breadcrumbs items={[{ label: 'Cài đặt' }]} />

        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Cài đặt hệ thống</h1>
          <p className="text-gray-600 dark:text-gray-400">Quản lý cấu hình và tùy chọn hệ thống</p>
        </div>

        {/* Notifications */}
        <div className="card p-6 mb-6 animate-fade-in">
          <div className="flex items-center space-x-3 mb-6">
            <Bell className="h-6 w-6 text-primary-600 dark:text-primary-400" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Thông báo</h2>
          </div>
          <div className="space-y-4">
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <span className="text-gray-900 dark:text-white font-medium">Email Notifications</span>
                <p className="text-sm text-gray-600 dark:text-gray-400">Nhận thông báo qua email</p>
              </div>
              <input
                type="checkbox"
                checked={settings.notifications.email}
                onChange={(e) => updateSetting('notifications', 'email', e.target.checked)}
                className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <span className="text-gray-900 dark:text-white font-medium">SMS Notifications</span>
                <p className="text-sm text-gray-600 dark:text-gray-400">Nhận thông báo qua SMS</p>
              </div>
              <input
                type="checkbox"
                checked={settings.notifications.sms}
                onChange={(e) => updateSetting('notifications', 'sms', e.target.checked)}
                className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <span className="text-gray-900 dark:text-white font-medium">Push Notifications</span>
                <p className="text-sm text-gray-600 dark:text-gray-400">Nhận thông báo đẩy trên trình duyệt</p>
              </div>
              <input
                type="checkbox"
                checked={settings.notifications.push}
                onChange={(e) => updateSetting('notifications', 'push', e.target.checked)}
                className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <span className="text-gray-900 dark:text-white font-medium">Alert Notifications</span>
                <p className="text-sm text-gray-600 dark:text-gray-400">Nhận cảnh báo hệ thống</p>
              </div>
              <input
                type="checkbox"
                checked={settings.notifications.alerts}
                onChange={(e) => updateSetting('notifications', 'alerts', e.target.checked)}
                className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
              />
            </label>
          </div>
        </div>

        {/* Security */}
        <div className="card p-6 mb-6 animate-fade-in">
          <div className="flex items-center space-x-3 mb-6">
            <Shield className="h-6 w-6 text-primary-600 dark:text-primary-400" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Bảo mật</h2>
          </div>
          <div className="space-y-4">
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <span className="text-gray-900 dark:text-white font-medium">Two-Factor Authentication</span>
                <p className="text-sm text-gray-600 dark:text-gray-400">Bảo vệ tài khoản với 2FA</p>
              </div>
              <input
                type="checkbox"
                checked={settings.security.twoFactor}
                onChange={(e) => updateSetting('security', 'twoFactor', e.target.checked)}
                className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
              />
            </label>
            <div>
              <label className="block text-gray-900 dark:text-white font-medium mb-2">
                Session Timeout (phút)
              </label>
              <input
                type="number"
                value={settings.security.sessionTimeout}
                onChange={(e) => updateSetting('security', 'sessionTimeout', parseInt(e.target.value))}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                min="5"
                max="120"
              />
            </div>
            <div>
              <label className="block text-gray-900 dark:text-white font-medium mb-2">
                Password Policy
              </label>
              <select
                value={settings.security.passwordPolicy}
                onChange={(e) => updateSetting('security', 'passwordPolicy', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                <option value="basic">Basic (8+ characters)</option>
                <option value="medium">Medium (12+ characters, mixed case)</option>
                <option value="strong">Strong (12+ characters, mixed case, numbers, symbols)</option>
              </select>
            </div>
          </div>
        </div>

        {/* General */}
        <div className="card p-6 mb-6 animate-fade-in">
          <div className="flex items-center space-x-3 mb-6">
            <Globe className="h-6 w-6 text-primary-600 dark:text-primary-400" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Chung</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-gray-900 dark:text-white font-medium mb-2">Ngôn ngữ</label>
              <select
                value={settings.general.language}
                onChange={(e) => updateSetting('general', 'language', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                <option value="vi">Tiếng Việt</option>
                <option value="en">English</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-900 dark:text-white font-medium mb-2">Múi giờ</label>
              <select
                value={settings.general.timezone}
                onChange={(e) => updateSetting('general', 'timezone', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                <option value="Asia/Ho_Chi_Minh">Asia/Ho Chi Minh (GMT+7)</option>
                <option value="UTC">UTC (GMT+0)</option>
                <option value="America/New_York">America/New York (GMT-5)</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-900 dark:text-white font-medium mb-2">Giao diện</label>
              <select
                value={settings.general.theme}
                onChange={(e) => updateSetting('general', 'theme', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              >
                <option value="light">Sáng</option>
                <option value="dark">Tối</option>
                <option value="auto">Tự động</option>
              </select>
            </div>
          </div>
        </div>

        {/* Integrations */}
        <div className="card p-6 mb-6 animate-fade-in">
          <div className="flex items-center space-x-3 mb-6">
            <Database className="h-6 w-6 text-primary-600 dark:text-primary-400" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Tích hợp</h2>
          </div>
          <div className="space-y-4">
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <span className="text-gray-900 dark:text-white font-medium">Slack Integration</span>
                <p className="text-sm text-gray-600 dark:text-gray-400">Gửi thông báo đến Slack</p>
              </div>
              <input
                type="checkbox"
                checked={settings.integrations.slack}
                onChange={(e) => updateSetting('integrations', 'slack', e.target.checked)}
                className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <span className="text-gray-900 dark:text-white font-medium">Microsoft Teams Integration</span>
                <p className="text-sm text-gray-600 dark:text-gray-400">Gửi thông báo đến Teams</p>
              </div>
              <input
                type="checkbox"
                checked={settings.integrations.teams}
                onChange={(e) => updateSetting('integrations', 'teams', e.target.checked)}
                className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
              />
            </label>
            <div>
              <label className="block text-gray-900 dark:text-white font-medium mb-2">Webhook URL</label>
              <input
                type="text"
                value={settings.integrations.webhook}
                onChange={(e) => updateSetting('integrations', 'webhook', e.target.value)}
                placeholder="https://example.com/webhook"
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              />
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center px-6 py-3 bg-primary-600 dark:bg-primary-500 text-white rounded-lg hover:bg-primary-700 dark:hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isSaving ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Đang lưu...
              </>
            ) : (
              <>
                <Save className="h-5 w-5 mr-2" />
                Lưu cài đặt
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
