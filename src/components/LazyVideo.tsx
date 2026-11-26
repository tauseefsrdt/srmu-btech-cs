'use client'

import { useEffect, useRef } from 'react'

interface LazyVideoProps {
  src: string
  poster: string
  ariaLabel: string
  width: number
  height: number
}

export default function LazyVideo({ src, poster, ariaLabel, width, height }: LazyVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const handleError = () => {
      video.removeAttribute('src')
      video.load()
    }
    video.addEventListener('error', handleError)

    let posterObserver: IntersectionObserver | null = null
    if ('IntersectionObserver' in window) {
      posterObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              video.poster = poster
              posterObserver?.unobserve(video)
            }
          })
        },
        { rootMargin: '400px' }
      )
      posterObserver.observe(video)
    } else {
      video.poster = poster
    }

    const playObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!video.getAttribute('src')) {
              video.src = src
            }
            const p = video.play()
            if (p && typeof p.catch === 'function') {
              p.catch(() => {})
            }
          } else {
            video.pause()
          }
        })
      },
      { threshold: 0.5 }
    )
    playObserver.observe(video)

    return () => {
      video.removeEventListener('error', handleError)
      posterObserver?.disconnect()
      playObserver.disconnect()
    }
  }, [poster, src])

  return (
    <video
      ref={videoRef}
      muted
      loop
      playsInline
      preload="none"
      aria-label={ariaLabel}
      width={width}
      height={height}
    />
  )
}
