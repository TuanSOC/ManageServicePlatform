# Managed Service Platform

Nền tảng dịch vụ được quản lý chuyên nghiệp với các tính năng Monitoring, Compliance và Orchestration. Giải pháp enterprise-ready để bán cho khách hàng.

## 🚀 Tính năng chính

### 📊 Dashboard Overview
- Tổng quan hệ thống với analytics tổng hợp
- Key metrics và performance indicators
- System health monitoring
- Service distribution visualization
- Compliance trends và quick actions
- Recent activity feed

### 🔍 Monitoring
- Real-time monitoring với metrics chi tiết (24h data points)
- Performance analytics và insights
- Smart alerting và notifications
- Infrastructure health tracking
- Advanced search và filter alerts
- Multiple chart types (Area, Bar, Line)
- Export functionality (CSV/JSON)
- Response time trend analysis

### 🛡️ Compliance
- Multi-framework compliance tracking (ISO 27001, GDPR, SOC 2, HIPAA, PCI DSS, NIST)
- Automated compliance reports
- Policy enforcement và auditing
- Continuous compliance monitoring
- Compliance status visualization với Pie và Bar charts
- Framework detail modal
- Export compliance reports

### ⚙️ Orchestration
- Workflow automation và scheduling
- Event correlation và analysis
- Operational optimization
- Dependency management
- Real-time workflow status
- Workflow progress tracking
- Event timeline

### ⚙️ Settings & Configuration
- Notification preferences (Email, SMS, Push, Alerts)
- Security settings (2FA, Session timeout, Password policy)
- General settings (Language, Timezone, Theme)
- Integration settings (Slack, Teams, Webhooks)

### 📚 Help & Documentation
- Comprehensive help center
- Searchable documentation
- Category-based articles
- Popular articles section
- Support contact integration

### 📡 API Documentation
- Complete API reference
- Interactive endpoint explorer
- Request/Response examples
- Code snippets với copy functionality
- Authentication guide

### 📋 Activity & Audit Logs
- Complete activity history
- Advanced filtering (Type, Status)
- Search functionality
- Export activity logs
- User activity tracking
- System event logging

### 📈 Reports & Analytics
- Report templates
- Performance reports
- Compliance trend reports
- Customizable date ranges
- Export reports (CSV/JSON)
- Summary statistics

## 🎨 Tính năng UI/UX

- ✅ **Dark Mode** - Hỗ trợ dark/light theme với theme switcher
- ✅ **Responsive Design** - Tối ưu cho mobile và desktop
- ✅ **Animations** - Smooth transitions và animations
- ✅ **Search & Filter** - Tìm kiếm và lọc dữ liệu
- ✅ **Real-time Updates** - Cập nhật metrics theo thời gian thực

## 📁 Cấu trúc dự án

```
├── app/
│   ├── page.tsx              # Home (redirects to dashboard)
│   ├── layout.tsx            # Root layout với ThemeProvider & ToastProvider
│   ├── globals.css           # Global styles với dark mode
│   ├── not-found.tsx         # 404 page
│   ├── error.tsx             # Error boundary
│   ├── dashboard/            # Dashboard Overview
│   ├── monitoring/           # Monitoring Dashboard
│   ├── compliance/           # Compliance Dashboard
│   ├── orchestration/        # Orchestration Dashboard
│   ├── settings/             # Settings & Configuration
│   ├── help/                 # Help & Documentation Center
│   ├── api-docs/             # API Documentation
│   ├── activity/             # Activity & Audit Logs
│   ├── reports/              # Reports & Analytics
│   ├── pricing/              # Pricing Page
│   ├── sitemap.ts            # Sitemap
│   └── robots.ts             # Robots.txt
├── components/               # Các component tái sử dụng
│   ├── Navbar.tsx            # Navigation bar
│   ├── Footer.tsx            # Footer
│   ├── HeroSection.tsx       # Homepage hero
│   ├── FeaturesSection.tsx   # Features showcase
│   ├── MonitoringPreview.tsx
│   ├── CompliancePreview.tsx
│   ├── OrchestrationPreview.tsx
│   ├── CTASection.tsx
│   ├── ThemeToggle.tsx        # Dark mode toggle
│   ├── SearchBar.tsx          # Search component
│   ├── FilterDropdown.tsx    # Filter dropdown
│   ├── LoadingSpinner.tsx    # Loading spinner
│   ├── Breadcrumbs.tsx       # Navigation breadcrumbs
│   ├── DataTable.tsx         # Reusable data table
│   ├── ExportButton.tsx      # Export functionality
│   ├── Toast.tsx             # Toast notification
│   ├── ToastContainer.tsx    # Toast provider
│   ├── Modal.tsx             # Modal component
│   ├── StatsCard.tsx         # Stats card component
│   ├── MetricCard.tsx        # Metric card component
│   └── LoadingSkeleton.tsx    # Loading skeletons
├── contexts/                 # React contexts
│   └── ThemeContext.tsx      # Theme management
└── lib/                      # Utilities
    └── utils.ts              # Helper functions
```

## 🛠️ Cài đặt và chạy

```bash
# Cài đặt dependencies
npm install

# Chạy development server
npm run dev

# Build cho production
npm run build

# Chạy production server
npm start
```

Mở trình duyệt tại `http://localhost:3000` (hoặc port khác nếu 3000 đã được sử dụng)

## 📄 Routes

Tất cả các routes đã được thiết lập và hoạt động:

- `/` - Home (redirects to dashboard)
- `/dashboard` - Dashboard Overview với analytics tổng hợp
- `/monitoring` - Monitoring Dashboard với advanced metrics
- `/compliance` - Compliance Dashboard với framework tracking
- `/orchestration` - Orchestration Dashboard với workflow management
- `/settings` - Settings & Configuration page
- `/help` - Help & Documentation Center
- `/api-docs` - API Documentation với interactive explorer
- `/activity` - Activity & Audit Logs
- `/reports` - Reports & Analytics
- `/pricing` - Pricing Page

## ✨ Tính năng nổi bật

### UI/UX
1. **Dark Mode** - Tự động detect system preference và lưu user preference
2. **Responsive Design** - Hoạt động tốt trên mọi thiết bị
3. **Loading States** - Loading skeletons và spinners
4. **Toast Notifications** - User feedback system
5. **Breadcrumbs** - Navigation breadcrumbs trên tất cả pages
6. **Modal System** - Reusable modal component
7. **Animations** - Smooth transitions và animations

### Data & Analytics
1. **Real-time Metrics** - Cập nhật metrics mỗi 3-5 giây
2. **Interactive Charts** - Multiple chart types với Recharts (Area, Bar, Line, Pie)
3. **Advanced Filtering** - Search và filter với multiple criteria
4. **Export Functionality** - Export data as CSV/JSON
5. **24h Data Points** - Realistic time series data
6. **Trend Indicators** - Visual trend indicators cho metrics

### Enterprise Features
1. **Dashboard Overview** - Comprehensive system overview
2. **Activity Logs** - Complete audit trail
3. **Reports System** - Customizable reports với templates
4. **Settings Management** - Comprehensive settings page
5. **API Documentation** - Complete API reference
6. **Help Center** - Searchable documentation
7. **Error Handling** - Error boundary và 404 page
8. **SEO** - Sitemap và robots.txt

## 🎯 Sử dụng cho chào hàng

Dự án này được thiết kế để demo và chào hàng cho khách hàng như một giải pháp enterprise-ready:

### Demo Flow cho Sales:
1. **Dashboard** (`/dashboard`) - Bắt đầu với tổng quan hệ thống, show key metrics và analytics
2. **Monitoring** (`/monitoring`) - Demo real-time monitoring với advanced charts và alerts
3. **Compliance** (`/compliance`) - Show compliance tracking với multiple frameworks
4. **Orchestration** (`/orchestration`) - Demo workflow automation và management
5. **Reports** (`/reports`) - Show reporting capabilities và analytics
6. **Settings** (`/settings`) - Demo configuration options
7. **API Docs** (`/api-docs`) - Show API integration capabilities
8. **Help** (`/help`) - Show documentation và support
9. **Activity Logs** (`/activity`) - Show audit trail và compliance
10. **Pricing** (`/pricing`) - Present pricing plans

### Key Selling Points:
- ✅ Enterprise-ready solution
- ✅ Comprehensive monitoring và compliance
- ✅ Professional UI/UX
- ✅ Complete API documentation
- ✅ Export và reporting capabilities
- ✅ Activity tracking và audit logs
- ✅ Customizable settings
- ✅ Help và documentation center

## 📝 Tùy chỉnh

- Thay đổi thông tin liên hệ trong `components/Footer.tsx`
- Cập nhật pricing trong `app/pricing/page.tsx`
- Tùy chỉnh màu sắc trong `tailwind.config.js`
- Thay đổi domain trong `app/sitemap.ts` và `app/robots.ts`

## 📦 Công nghệ sử dụng

- **Next.js 14** - React framework với App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Recharts** - Data visualization
- **Lucide React** - Icon library

## ✅ Trạng thái

- ✅ **12 Routes** hoạt động đầy đủ
- ✅ Dark mode hoạt động hoàn hảo
- ✅ Responsive design trên mọi thiết bị
- ✅ Error handling với error boundary
- ✅ SEO ready với sitemap và robots.txt
- ✅ Export functionality (CSV/JSON)
- ✅ Toast notification system
- ✅ Loading states và skeletons
- ✅ Advanced filtering và search
- ✅ Multiple chart types
- ✅ Activity logs và audit trail
- ✅ Reports system
- ✅ API documentation
- ✅ Help center
- ✅ Settings management
- ✅ **Sẵn sàng để demo và bán cho khách hàng như một giải pháp enterprise**

## 📞 Liên hệ

- Email: contact@msp.com
- Phone: +84 123 456 789
- Location: Hà Nội, Việt Nam

---

© 2024 Managed Service Platform. All rights reserved.
