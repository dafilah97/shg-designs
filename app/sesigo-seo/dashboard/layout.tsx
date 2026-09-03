import type { Metadata } from 'next'
import DashboardHeader from '@/components/sesigo-seo/DashboardHeader'

export const metadata: Metadata = {
  title: 'Dashboard | Sesigo SEO',
  robots: { index: false, follow: false },
}

export default function SesigoSeoDashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-charcoal-950">
      <DashboardHeader />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">{children}</main>
    </div>
  )
}
