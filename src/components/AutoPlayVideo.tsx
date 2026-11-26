'use client'

import { useEffect, useRef } from 'react'
import { assetPath } from '@/utils/assetPath'

interface AutoPlayVideoProps {
  src: string
  poster?: string
  className?: string
  ariaLabel?: string
}

export default function AutoPlayVideo({ src, poster, className, ariaLabel }: AutoPlayVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    video.muted = true
    video.defaultMuted = true

    const tryPlay = () => {
      const playPromise = video.play()
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Fallback or retry when user interacts
          const handleFirstInteraction = () => {
            video.play().catch(() => {})
            window.removeEventListener('scroll', handleFirstInteraction)
            window.removeEventListener('click', handleFirstInteraction)
            window.removeEventListener('touchstart', handleFirstInteraction)
          }
          window.addEventListener('scroll', handleFirstInteraction, { passive: true })
          window.addEventListener('click', handleFirstInteraction, { passive: true })
          window.addEventListener('touchstart', handleFirstInteraction, { passive: true })
        })
      }
    }

    tryPlay()
  }, [src])

  return (
    <video
      ref={videoRef}
      aria-label={ariaLabel}
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      poster={poster}
      className={className}
      src={src}
    />
  )
}
