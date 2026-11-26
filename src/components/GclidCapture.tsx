'use client'

import { useEffect } from 'react'
import { captureGclidFromUrl } from '@/utils/gclid'

export default function GclidCapture() {
  useEffect(() => {
    captureGclidFromUrl()
  }, [])

  return null
}
