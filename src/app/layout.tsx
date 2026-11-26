import type { Metadata, Viewport } from 'next'
import '@/index.css'
import '@/App.css'
import './ThankYouPage.css'
import ReduxProvider from '@/components/ReduxProvider'
import GclidCapture from '@/components/GclidCapture'
import { assetPath } from '@/utils/assetPath'

export const viewport: Viewport = {
  themeColor: '#0c1a35',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export const metadata: Metadata = {
  title:
    'B.Tech Admission 2027-28 | Civil, Mechanical, Electrical, ECE & Semiconductor Engineering at SRMU Lucknow',
  description:
    'Engineering admissions 2027-28 at SRMU Lucknow: B.Tech. with L&T in Civil, Mechanical, Electrical, Electronics & Communication and ECE (Semiconductor Design), lateral entry and M.Tech. Scholarships up to 100%*. Call 1800-102-6004.',
  icons: {
    icon: assetPath('/images/favicon.png'),
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en-IN">
      <body>
        <ReduxProvider>
          <GclidCapture />
          {children}
        </ReduxProvider>
      </body>
    </html>
  )
}
