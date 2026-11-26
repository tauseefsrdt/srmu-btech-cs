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
}

export const metadata: Metadata = {
  title: 'B.Tech CSE Admission 2027-28 | Computer Science at SRMU Lucknow',
  description:
    'B.Tech CSE admissions 2027-28 at SRMU Lucknow. Explore Computer Science programs and scholarships.',
  icons: {
    icon: assetPath('/logo/favicon.png'),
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
