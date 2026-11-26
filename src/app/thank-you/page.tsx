import type { Metadata } from 'next'
import ThankYouContent from '@/components/ThankYouContent'

export const metadata: Metadata = {
  title: 'Thank You | SRMU Admissions 2027-28',
  description: 'Thank you for your interest in SRMU B.Tech CSE Admissions 2027-28.',
}

export default function ThankYouPage() {
  return <ThankYouContent />
}
